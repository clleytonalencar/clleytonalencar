// Camada de IA: (1) lê foto + mensagem do cliente e extrai o que é a peça;
// (2) escolhe, entre os itens que a busca no catálogo encontrou, o que deve ir no orçamento.
// Preço e estoque NUNCA vêm da IA: o código usa sempre os valores do catálogo.
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { normalizar, tokens } from "./catalogo.js";

const MODELO = process.env.CLAUDE_MODEL || "claude-opus-5-5";
const ESFORCO = process.env.CLAUDE_EFFORT || "medium";

// Sem credencial, a demo roda em "modo simulado" (heurística simples, sem ler a foto).
export const modoSimulado =
  process.env.MODO_SIMULADO === "1" || !(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);

const client = modoSimulado ? null : new Anthropic();

// ---------- Esquemas de saída ----------

const AnaliseSchema = z.object({
  tipo_peca: z.string().describe("Nome comum da peça em português, ex.: 'filtro de óleo do motor'"),
  descricao_visual: z.string().describe("O que se vê na foto: formato, estado, desgaste, quebra. Vazio se não houver foto."),
  marca_maquina: z.string().nullable().describe("Fabricante da máquina, ex.: 'Massey Ferguson', 'John Deere'. null se não informado"),
  modelo_maquina: z.string().nullable().describe("Modelo da máquina como o cliente escreveu, ex.: 'MF 275', '6110J', 'S540'"),
  codigo_lido_na_peca: z.string().nullable().describe("Código/part number legível na peça ou etiqueta. null se ilegível"),
  termos_busca: z.array(z.string()).describe("3 a 8 palavras-chave para buscar no catálogo (sinônimos incluídos: navalha/seção/faca)"),
  confianca: z.enum(["alta", "media", "baixa"]),
  perguntas_ao_cliente: z.array(z.string()).describe("Perguntas que faltam para fechar a peça certa (ano, nº de série, medida). Vazio se nada falta"),
});

const OrcamentoSchema = z.object({
  itens: z.array(
    z.object({
      sku: z.string().describe("SKU exatamente como aparece na lista de candidatos"),
      quantidade: z.number().int().describe("Quantidade sugerida (mínimo 1)"),
      motivo: z.string().describe("Por que este item atende o pedido, em uma frase"),
    }),
  ),
  resumo_para_vendedor: z.string().describe("2-3 frases para o vendedor conferir rápido"),
  alertas: z.array(z.string()).describe("Pontos que o vendedor deve checar antes de enviar (compatibilidade, estoque baixo, dúvida)"),
  abertura_mensagem: z.string().describe("Primeira linha da mensagem de WhatsApp ao cliente, cordial e curta"),
  fechamento_mensagem: z.string().describe("Última linha: prazo/retirada/pergunta de fechamento. Sem inventar prazos de entrega"),
});

const SISTEMA_ANALISE = `Você é o assistente de balcão de uma revenda de peças agrícolas no Brasil.
Clientes (produtores, mecânicos, operadores) mandam pelo WhatsApp foto da peça quebrada e o modelo da máquina, com texto informal e erros de digitação.
Sua tarefa é identificar a peça e extrair dados para busca no catálogo da loja.
- Use vocabulário de balcão: navalha/seção, dedo, talisca, platô, colar, retentor, cubo, bico, diafragma.
- Leia códigos estampados ou em etiquetas quando legíveis; nunca invente código.
- Se a foto não bastar para ter certeza (medida, ano, linha do modelo), diga isso em perguntas_ao_cliente.
- Seja conservador na confiança: "alta" só quando tipo de peça e modelo estão claros.`;

const SISTEMA_ORCAMENTO = `Você monta o rascunho de orçamento que um vendedor de peças agrícolas vai conferir antes de enviar ao cliente.
Regras:
- Use apenas SKUs da lista de candidatos fornecida. Se nenhum servir, devolva itens vazio e explique nos alertas.
- Não escreva preços: o sistema preenche preço e estoque a partir do catálogo.
- Quantidade: siga o que o cliente pediu; se não disse, 1 (para navalhas/dedos/bicos, sugira o jogo usual só se o cliente indicar).
- Alerte compatibilidade duvidosa, estoque baixo (<=2) e dados que faltam.
- Mensagem ao cliente em português do Brasil, tom de balcão do interior, educado e direto, sem emojis em excesso.`;

// ---------- Chamadas ao Claude ----------

async function chamar(system, content, schema) {
  const resposta = await client.beta.messages.parse({
    model: MODELO,
    max_tokens: 16000,
    system,
    messages: [{ role: "user", content }],
    output_config: { effort: ESFORCO, format: betaZodOutputFormat(schema) },
    // Se o modelo recusar por política, a API tenta de novo num modelo alternativo.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
  });
  if (resposta.stop_reason === "refusal") throw new Error("A IA recusou esta solicitação.");
  if (resposta.stop_reason === "max_tokens") throw new Error("Resposta da IA cortada (max_tokens).");
  if (!resposta.parsed_output) throw new Error("Não foi possível interpretar a resposta da IA.");
  return { dados: resposta.parsed_output, uso: resposta.usage, modelo: resposta.model };
}

/** @param {{texto: string, imagem?: {base64: string, mediaType: string}|null}} p */
export async function analisarSolicitacao({ texto, imagem }) {
  if (modoSimulado) return { dados: analiseSimulada(texto, imagem), uso: null, modelo: "simulado" };

  const content = [];
  if (imagem) {
    content.push({ type: "image", source: { type: "base64", media_type: imagem.mediaType, data: imagem.base64 } });
  }
  content.push({
    type: "text",
    text: `Mensagem do cliente no WhatsApp:\n"""${texto || "(sem texto, só a foto)"}"""\n\n${imagem ? "A foto enviada está acima." : "O cliente não mandou foto."}`,
  });
  return chamar(SISTEMA_ANALISE, content, AnaliseSchema);
}

/** @param {{texto: string, analise: object, candidatos: object[]}} p */
export async function montarOrcamento({ texto, analise, candidatos }) {
  if (modoSimulado) return { dados: orcamentoSimulado(analise, candidatos, texto), uso: null, modelo: "simulado" };

  const lista = candidatos.map((c) => ({
    sku: c.sku,
    descricao: c.descricao,
    marcas: c.marcas,
    modelos: c.modelos,
    codigo_original: c.codigo_original,
    estoque: c.estoque,
  }));
  const content = [
    {
      type: "text",
      text: `Pedido original do cliente:\n"""${texto}"""\n\nAnálise da peça:\n${JSON.stringify(analise, null, 2)}\n\nCandidatos encontrados no catálogo da loja:\n${JSON.stringify(lista, null, 2)}`,
    },
  ];
  return chamar(SISTEMA_ORCAMENTO, content, OrcamentoSchema);
}

// ---------- Modo simulado (sem chave de API) ----------

const MARCAS = ["Massey Ferguson", "John Deere", "New Holland", "Valtra", "Case IH", "Jacto"];
const APELIDOS = { mf: "Massey Ferguson", massey: "Massey Ferguson", jd: "John Deere", deere: "John Deere", nh: "New Holland", case: "Case IH" };

function analiseSimulada(texto = "", imagem) {
  const n = normalizar(texto);
  let marca = MARCAS.find((m) => n.includes(normalizar(m))) ?? null;
  if (!marca) for (const [k, v] of Object.entries(APELIDOS)) if (new RegExp(`\\b${k}\\b`).test(n)) marca = v;
  const modelo =
    texto.match(/\bMF\s?\d{3,4}\b/i)?.[0] ??
    texto.match(/\b[A-Z]{1,3}\s?\d{2,4}[A-Z]?\b/)?.[0] ??
    texto.match(/\b\d{4}[A-Z]{1,2}\b/i)?.[0] ??
    null;
  if (!marca && modelo && /^mf/i.test(modelo)) marca = "Massey Ferguson";
  const termos = tokens(texto).filter((t) => !/^\d+$/.test(t)).slice(0, 8);
  return {
    tipo_peca: termos.slice(0, 3).join(" ") || "não identificado",
    descricao_visual: imagem ? "(modo simulado: a foto não é analisada sem chave da API)" : "",
    marca_maquina: marca,
    modelo_maquina: modelo,
    codigo_lido_na_peca: null,
    termos_busca: termos,
    confianca: "baixa",
    perguntas_ao_cliente: modelo ? [] : ["Qual o modelo e o ano da máquina?"],
  };
}

function orcamentoSimulado(analise, candidatos, texto = "") {
  const top = candidatos[0];
  const qtd = Number(texto.match(/preciso de (\d+)|(\d+)\s*(?:un|unid|unidades|p[çc]s?|pe[çc]as)\b/i)?.slice(1).find(Boolean)) || 1;
  return {
    itens: top ? [{ sku: top.sku, quantidade: qtd, motivo: `Melhor pontuação na busca (${top.motivos.join(", ")})` }] : [],
    resumo_para_vendedor: top
      ? `Modo simulado: sugerido ${top.descricao} pela busca por palavras-chave. Confira a compatibilidade.`
      : "Modo simulado: nada encontrado no catálogo com essas palavras.",
    alertas: ["Modo simulado: a IA real não foi usada; configure ANTHROPIC_API_KEY para ler fotos."],
    abertura_mensagem: "Olá! Aqui é da loja, separei a peça que você pediu:",
    fechamento_mensagem: "Posso separar para você? Fica disponível para retirada hoje.",
  };
}
