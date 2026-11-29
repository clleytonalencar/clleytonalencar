// Catálogo da loja: carregado de um CSV (separador ;) exportado do ERP ou de uma planilha.
// A busca é propositalmente simples (palavras-chave + marca + modelo + código) para a demo
// rodar sem banco de dados. Em produção, troque por Postgres full-text / pgvector.
import fs from "node:fs";

export function normalizar(texto = "") {
  return String(texto)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOPWORDS = new Set(
  "a o e de da do das dos um uma para pra pro com sem que meu minha esse essa isso ta tá ai aí preciso quero queria tem voces vocês por favor bom dia boa tarde noite oi ola olá trator peca peça pecas peças".split(" ").map(normalizar),
);

export function tokens(texto) {
  return normalizar(texto)
    .split(" ")
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

export function carregarCatalogo(caminho) {
  const linhas = fs.readFileSync(caminho, "utf8").split(/\r?\n/).filter((l) => l.trim());
  const cabecalho = linhas.shift().split(";");
  return linhas.map((linha) => {
    const cols = linha.split(";");
    const item = Object.fromEntries(cabecalho.map((c, i) => [c, (cols[i] ?? "").trim()]));
    item.preco = Number(item.preco);
    item.estoque = Number(item.estoque);
    item.modelosLista = item.modelos.split(",").map((m) => normalizar(m)).filter(Boolean);
    item._texto = new Set(tokens(`${item.descricao} ${item.palavras_chave}`));
    item._categoria = new Set(tokens(item.categoria));
    return item;
  });
}

// Remove espaços para comparar "MF 275" com "mf275", "6110 J" com "6110j" etc.
const compacto = (s) => normalizar(s).replace(/[\s.-]/g, "");

/**
 * Busca itens do catálogo.
 * @param {object[]} catalogo
 * @param {{termos?: string[], marca?: string|null, modelo?: string|null, codigo?: string|null}} consulta
 */
export function buscar(catalogo, { termos = [], marca = null, modelo = null, codigo = null }, limite = 6) {
  const palavras = new Set(termos.flatMap(tokens));
  const marcaN = marca ? normalizar(marca) : null;
  // Modelos citados: o campo modelo + qualquer termo com dígito (ex.: "625F", "S540", "6110J").
  const modelosC = [modelo, ...termos.flatMap((t) => normalizar(t).split(" "))]
    .filter((m) => m && /\d/.test(m))
    .map(compacto)
    .filter((m) => m.length >= 3);
  const codigoC = codigo ? compacto(codigo) : null;

  const resultados = [];
  for (const item of catalogo) {
    let pontos = 0;
    const motivos = [];

    if (codigoC && codigoC.length >= 4 && compacto(item.codigo_original).includes(codigoC)) {
      pontos += 20;
      motivos.push("código original confere");
    }

    let acertos = 0;
    let soCategoria = 0;
    for (const p of palavras) {
      if (item._texto.has(p)) acertos++;
      else if (item._categoria.has(p)) soCategoria++;
    }
    if (acertos) {
      pontos += acertos * 3 + soCategoria;
      motivos.push(`${acertos} palavra(s)-chave`);
    }

    const marcaItem = normalizar(item.marcas);
    const universal = marcaItem === "universal";
    if (marcaN && (marcaItem.includes(marcaN) || marcaN.includes(marcaItem))) {
      pontos += 3;
      motivos.push("marca");
    } else if (marcaN && !universal) {
      pontos -= 3; // peça de outra marca: penaliza, mas não descarta
    }

    const modelosItem = item.modelosLista.flatMap((m) => [compacto(m), ...m.split(" ").map(compacto)]);
    if (modelosC.some((mc) => modelosItem.some((mi) => mi === mc || (mc.length >= 4 && mi.endsWith(mc))))) {
      pontos += 6;
      motivos.push("modelo compatível");
    }

    // Exige pelo menos uma palavra-chave ou o código para não sugerir peça aleatória.
    if (acertos === 0 && !motivos.includes("código original confere")) continue;
    if (pontos > 0) resultados.push({ item, pontos, motivos });
  }

  return resultados
    .sort((a, b) => b.pontos - a.pontos || b.item.estoque - a.item.estoque)
    .slice(0, limite)
    .map(({ item, pontos, motivos }) => ({ ...publico(item), pontos, motivos }));
}

export function publico(item) {
  const { _texto, _categoria, modelosLista, ...resto } = item;
  return resto;
}
