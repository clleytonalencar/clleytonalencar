// Usado no servidor e no navegador: monta o texto do orçamento para o WhatsApp.

export const brl = (v) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const totalItens = (itens = []) => itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0);

export function montarMensagem({ cliente, abertura, itens = [], perguntas = [], fechamento, loja }) {
  const primeiroNome = String(cliente || "").trim().split(/\s+/)[0];
  const linhas = [];
  linhas.push(abertura || `Olá${primeiroNome ? `, ${primeiroNome}` : ""}! Segue o orçamento:`);
  linhas.push("");
  if (itens.length) {
    for (const i of itens) {
      const disp = i.estoque >= i.quantidade ? "pronta entrega" : i.estoque > 0 ? `só ${i.estoque} em estoque` : "sob encomenda";
      linhas.push(`• ${i.quantidade}x ${i.descricao} (cód. ${i.codigo_original}) — ${brl(i.preco)} un. — ${disp}`);
    }
    linhas.push("");
    linhas.push(`*Total: ${brl(totalItens(itens))}*`);
  } else {
    linhas.push("Ainda não localizei a peça exata no estoque.");
  }
  if (perguntas.length) {
    linhas.push("");
    linhas.push("Para confirmar a peça certa, me ajuda com:");
    for (const p of perguntas) linhas.push(`- ${p}`);
  }
  linhas.push("");
  linhas.push(fechamento || "Posso separar para você?");
  if (loja) linhas.push(`— ${loja}`);
  return linhas.join("\n");
}

export function linkWhatsApp(telefone, texto) {
  const numero = String(telefone || "").replace(/\D/g, "");
  const destino = numero ? (numero.length <= 11 ? `55${numero}` : numero) : "";
  return `https://wa.me/${destino}?text=${encodeURIComponent(texto)}`;
}
