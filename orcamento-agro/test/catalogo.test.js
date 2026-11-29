import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { carregarCatalogo, buscar } from "../src/catalogo.js";
import { montarMensagem, linkWhatsApp, totalItens } from "../public/mensagem.js";

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const catalogo = carregarCatalogo(path.join(raiz, "data", "catalogo.csv"));

test("carrega o catálogo com preço e estoque numéricos", () => {
  assert.ok(catalogo.length >= 40);
  for (const i of catalogo) {
    assert.ok(Number.isFinite(i.preco) && i.preco > 0, `preço inválido em ${i.sku}`);
    assert.ok(Number.isInteger(i.estoque), `estoque inválido em ${i.sku}`);
  }
});

const primeiro = (consulta) => buscar(catalogo, consulta)[0]?.sku;

test("filtro de óleo do MF 275 → filtro de óleo Massey", () => {
  assert.equal(primeiro({ termos: ["filtro", "oleo"], marca: "Massey Ferguson", modelo: "MF 275" }), "P-0001");
});

test("filtro de óleo do 6110J → filtro de óleo John Deere", () => {
  assert.equal(primeiro({ termos: ["filtro de óleo do motor"], marca: "John Deere", modelo: "6110J" }), "P-0004");
});

test("navalha da plataforma 625F → navalha John Deere, mesmo com o modelo da colheitadeira no campo modelo", () => {
  assert.equal(primeiro({ termos: ["navalha", "plataforma", "625F", "colheitadeira"], modelo: "S540" }), "P-0021");
});

test("busca pelo código original encontra o item", () => {
  assert.equal(primeiro({ termos: ["peça"], codigo: "DEMO-VT-4201" }), "P-0015");
});

test("sem palavra-chave em comum não sugere peça aleatória", () => {
  assert.deepEqual(buscar(catalogo, { termos: ["xyzabc"], marca: "John Deere", modelo: "6110J" }), []);
});

test("mensagem traz itens, total e disponibilidade", () => {
  const itens = [
    { descricao: "Filtro", codigo_original: "X1", preco: 10, estoque: 5, quantidade: 2 },
    { descricao: "Correia", codigo_original: "X2", preco: 7.5, estoque: 0, quantidade: 1 },
  ];
  assert.equal(totalItens(itens), 27.5);
  const msg = montarMensagem({ cliente: "João Silva", itens, perguntas: ["Qual o ano?"], loja: "Loja X" });
  assert.match(msg, /Olá, João!/);
  assert.match(msg, /2x Filtro/);
  assert.match(msg, /pronta entrega/);
  assert.match(msg, /sob encomenda/);
  assert.match(msg, /Total: R\$\s?27,50/);
  assert.match(msg, /Qual o ano\?/);
});

test("link do WhatsApp adiciona DDI 55 e codifica o texto", () => {
  assert.equal(linkWhatsApp("(77) 99999-0000", "a b"), "https://wa.me/5577999990000?text=a%20b");
});
