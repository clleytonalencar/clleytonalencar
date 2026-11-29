// Servidor da demo: recebe solicitações (como se viessem do WhatsApp), roda a IA,
// busca no catálogo e deixa o rascunho de orçamento na fila do vendedor.
import express from "express";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { carregarCatalogo, buscar, publico } from "./src/catalogo.js";
import { analisarSolicitacao, montarOrcamento, modoSimulado } from "./src/ia.js";
import { montarMensagem, linkWhatsApp, totalItens } from "./public/mensagem.js";

const raiz = path.dirname(fileURLToPath(import.meta.url));
const DADOS = path.join(raiz, "data");
const IMAGENS = path.join(DADOS, "imagens");
const ARQ_SOLICITACOES = path.join(DADOS, "solicitacoes.json");
const LOJA = process.env.NOME_LOJA || "Revenda Demo Peças Agrícolas";
fs.mkdirSync(IMAGENS, { recursive: true });

const catalogo = carregarCatalogo(process.env.CATALOGO_CSV || path.join(DADOS, "catalogo.csv"));
const porSku = new Map(catalogo.map((i) => [i.sku, i]));

/** @type {Map<string, any>} */
const solicitacoes = new Map(
  fs.existsSync(ARQ_SOLICITACOES) ? JSON.parse(fs.readFileSync(ARQ_SOLICITACOES, "utf8")).map((s) => [s.id, s]) : [],
);
const salvar = () => fs.writeFileSync(ARQ_SOLICITACOES, JSON.stringify([...solicitacoes.values()], null, 2));

const TIPOS_IMAGEM = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };

// Itens do orçamento com preço/estoque sempre vindos do catálogo.
function resolverItens(itens) {
  return itens
    .filter((i) => porSku.has(i.sku))
    .map((i) => {
      const c = porSku.get(i.sku);
      return {
        sku: c.sku,
        descricao: c.descricao,
        codigo_original: c.codigo_original,
        preco: c.preco,
        estoque: c.estoque,
        quantidade: Math.max(1, Math.floor(Number(i.quantidade) || 1)),
        motivo: i.motivo ?? "",
      };
    });
}

async function processar(s) {
  const inicio = Date.now();
  s.status = "processando";
  s.erro = null;
  salvar();
  try {
    const imagem = s.imagemArquivo
      ? { base64: fs.readFileSync(path.join(IMAGENS, s.imagemArquivo)).toString("base64"), mediaType: s.imagemTipo }
      : null;

    const analise = await analisarSolicitacao({ texto: s.texto, imagem });
    const a = analise.dados;
    const candidatos = buscar(catalogo, {
      termos: [a.tipo_peca, ...a.termos_busca],
      marca: a.marca_maquina,
      modelo: a.modelo_maquina,
      codigo: a.codigo_lido_na_peca,
    });
    const orc = await montarOrcamento({ texto: s.texto, analise: a, candidatos });
    const itens = resolverItens(orc.dados.itens);

    s.analise = a;
    s.candidatos = candidatos;
    s.orcamento = { ...orc.dados, itens };
    s.mensagem = montarMensagem({
      cliente: s.cliente,
      abertura: orc.dados.abertura_mensagem,
      itens,
      perguntas: a.perguntas_ao_cliente,
      fechamento: orc.dados.fechamento_mensagem,
      loja: LOJA,
    });
    s.modelo = analise.modelo;
    s.tempoIaMs = Date.now() - inicio;
    s.status = "aguardando_aprovacao";
  } catch (e) {
    console.error(`[${s.id}]`, e);
    s.status = "erro";
    s.erro = e?.message || String(e);
  }
  salvar();
}

const app = express();
app.use(express.json({ limit: "12mb" }));
app.use(express.static(path.join(raiz, "public")));

app.get("/api/status", (_req, res) => {
  res.json({ loja: LOJA, modoSimulado, modelo: modoSimulado ? "simulado" : process.env.CLAUDE_MODEL || "claude-opus-5-5", itensCatalogo: catalogo.length });
});

app.get("/api/catalogo", (req, res) => {
  const q = String(req.query.q || "");
  res.json(q ? buscar(catalogo, { termos: [q], codigo: q }, 10) : catalogo.slice(0, 50).map(publico));
});

app.post("/api/solicitacoes", (req, res) => {
  const { cliente = "", telefone = "", texto = "", imagem = null } = req.body ?? {};
  if (!texto.trim() && !imagem) return res.status(400).json({ erro: "Envie uma mensagem ou uma foto." });

  const s = {
    id: crypto.randomUUID().slice(0, 8),
    criadoEm: new Date().toISOString(),
    cliente: String(cliente).slice(0, 80) || "Cliente",
    telefone: String(telefone).replace(/\D/g, "").slice(0, 15),
    texto: String(texto).slice(0, 2000),
    imagemArquivo: null,
    imagemTipo: null,
    status: "recebido",
  };

  if (imagem) {
    if (!TIPOS_IMAGEM.has(imagem.mediaType) || typeof imagem.base64 !== "string")
      return res.status(400).json({ erro: "Imagem inválida (use JPG, PNG, WEBP ou GIF)." });
    const buf = Buffer.from(imagem.base64, "base64");
    if (buf.length > 5 * 1024 * 1024) return res.status(400).json({ erro: "Imagem acima de 5 MB." });
    s.imagemArquivo = `${s.id}.${EXT[imagem.mediaType]}`;
    s.imagemTipo = imagem.mediaType;
    fs.writeFileSync(path.join(IMAGENS, s.imagemArquivo), buf);
  }

  solicitacoes.set(s.id, s);
  salvar();
  processar(s); // segue em segundo plano; o painel acompanha pelo status
  res.status(201).json({ id: s.id });
});

app.get("/api/solicitacoes", (_req, res) => {
  const lista = [...solicitacoes.values()]
    .sort((a, b) => b.criadoEm.localeCompare(a.criadoEm))
    .map(({ id, criadoEm, cliente, texto, status, imagemArquivo, orcamento, aprovadoEm }) => ({
      id,
      criadoEm,
      cliente,
      texto,
      status,
      temFoto: Boolean(imagemArquivo),
      total: orcamento ? totalItens(orcamento.itens) : null,
      aprovadoEm,
    }));
  res.json(lista);
});

app.get("/api/solicitacoes/:id", (req, res) => {
  const s = solicitacoes.get(req.params.id);
  if (!s) return res.status(404).json({ erro: "Não encontrada" });
  res.json({ ...s, imagemUrl: s.imagemArquivo ? `/api/solicitacoes/${s.id}/imagem` : null });
});

app.get("/api/solicitacoes/:id/imagem", (req, res) => {
  const s = solicitacoes.get(req.params.id);
  if (!s?.imagemArquivo) return res.status(404).end();
  res.type(s.imagemTipo).sendFile(path.join(IMAGENS, s.imagemArquivo));
});

app.post("/api/solicitacoes/:id/reprocessar", (req, res) => {
  const s = solicitacoes.get(req.params.id);
  if (!s) return res.status(404).json({ erro: "Não encontrada" });
  if (s.status === "processando") return res.status(409).json({ erro: "Já está processando" });
  processar(s);
  res.json({ ok: true });
});

app.post("/api/solicitacoes/:id/aprovar", (req, res) => {
  const s = solicitacoes.get(req.params.id);
  if (!s) return res.status(404).json({ erro: "Não encontrada" });
  if (s.status !== "aguardando_aprovacao" && s.status !== "enviado")
    return res.status(409).json({ erro: `Status atual não permite aprovar: ${s.status}` });
  const { itens = [], mensagem = "" } = req.body ?? {};
  if (!String(mensagem).trim()) return res.status(400).json({ erro: "Mensagem vazia." });

  s.itensAprovados = resolverItens(itens);
  s.mensagemFinal = String(mensagem).slice(0, 4000);
  s.aprovadoEm = new Date().toISOString();
  s.status = "enviado";
  salvar();
  res.json({ ok: true, waLink: linkWhatsApp(s.telefone, s.mensagemFinal) });
});

const PORTA = Number(process.env.PORT) || 3000;
app.listen(PORTA, () => {
  console.log(`\n  ${LOJA} — demo de orçamento com IA`);
  console.log(`  Cliente (simula WhatsApp): http://localhost:${PORTA}/cliente.html`);
  console.log(`  Painel do vendedor:        http://localhost:${PORTA}/painel.html`);
  console.log(`  IA: ${modoSimulado ? "MODO SIMULADO (defina ANTHROPIC_API_KEY para usar o Claude)" : process.env.CLAUDE_MODEL || "claude-opus-5-5"}\n`);
});
