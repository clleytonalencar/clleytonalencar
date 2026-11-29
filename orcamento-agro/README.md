# Orçamento de peças agrícolas com IA (demo)

O cliente manda a **foto da peça e o modelo do trator**, a IA identifica a peça, busca no **catálogo da loja** e monta o rascunho do orçamento. O **vendedor só confere, ajusta e aprova**, e a mensagem sai pronta para o WhatsApp.

```
Cliente (WhatsApp)  →  IA lê foto + texto  →  busca no catálogo  →  IA monta rascunho  →  vendedor aprova  →  resposta no WhatsApp
```

Esta é a demo para mostrar às revendas e gravar o vídeo de 60 segundos. Ela ainda não está ligada ao WhatsApp de verdade (veja "Próximos passos").

## Como rodar

Requisitos: Node.js 20+.

```bash
cd orcamento-agro
npm install
npm start
```

Abra:

- **Tela do cliente** (simula o WhatsApp): http://localhost:3000/cliente.html
- **Painel do vendedor**: http://localhost:3000/painel.html

Para gravar o vídeo, deixe as duas telas lado a lado: o pedido entra de um lado, o orçamento aparece no painel e, ao aprovar, a resposta chega na tela do cliente.

### Modo simulado x IA real

Sem chave de API, a demo roda em **modo simulado**: busca por palavras-chave e **não lê a foto**. Para usar o Claude de verdade (leitura de foto, código estampado na peça, perguntas ao cliente):

```bash
export ANTHROPIC_API_KEY="sua-chave"   # crie em https://platform.claude.com
npm start
```

| Variável | Padrão | Para que serve |
|---|---|---|
| `ANTHROPIC_API_KEY` | — | Liga a IA real |
| `CLAUDE_MODEL` | `claude-opus-5-5` | Modelo usado. `claude-sonnet-5-5` ou `claude-haiku-5-5` custam menos por orçamento: teste a qualidade com fotos reais antes de trocar |
| `CLAUDE_EFFORT` | `medium` | Profundidade do raciocínio (`low`, `medium`, `high`) |
| `NOME_LOJA` | Revenda Demo Peças Agrícolas | Nome que aparece nas telas e na assinatura da mensagem |
| `CATALOGO_CSV` | `data/catalogo.csv` | Catálogo da loja |
| `PORT` | 3000 | Porta do servidor |
| `MODO_SIMULADO` | — | `1` força o modo simulado mesmo com chave |

## Usar o catálogo real da loja

Exporte do ERP ou da planilha um CSV separado por `;` com estas colunas:

```
sku;descricao;categoria;marcas;modelos;codigo_original;preco;estoque;palavras_chave
```

- `modelos`: modelos compatíveis separados por vírgula (ex.: `MF 265, MF 275, MF 290`).
- `palavras_chave`: sinônimos de balcão (ex.: `navalha secao faca barra corte`). Quanto melhor essa coluna, melhor a busca.

O catálogo que vem na demo é **fictício**: os códigos `DEMO-...` e os preços não são reais. Para a demonstração na loja, troque pelo catálogo dela. É isso que convence.

## Regras de segurança do orçamento

- **Preço e estoque nunca vêm da IA.** A IA só escolhe SKUs entre os candidatos que a busca encontrou; o sistema preenche preço e estoque a partir do catálogo.
- **Nada sai sem aprovação humana.** O vendedor edita quantidades, troca itens e reescreve a mensagem antes de enviar.
- Quando faltam dados (ano, nº de série, medida), a IA coloca perguntas para o cliente no próprio orçamento.

## Estrutura

```
server.js            API (Express): recebe pedidos, roda IA + busca, fila de aprovação
src/ia.js            Chamadas ao Claude (saída estruturada) e modo simulado
src/catalogo.js      Leitura do CSV e busca (palavras-chave, marca, modelo, código)
public/cliente.html  Simulador do chat do cliente
public/painel.html   Painel do vendedor
public/mensagem.js   Texto do orçamento + link wa.me (usado no servidor e no navegador)
data/catalogo.csv    Catálogo de exemplo
test/                Testes (npm test)
```

## Próximos passos para produção

1. **WhatsApp oficial (Cloud API da Meta)**: webhook recebendo texto, foto e áudio no número da loja; resposta enviada pela API em vez do link `wa.me`. Evite APIs não oficiais no número principal da loja: há risco de banimento.
2. **Áudio**: transcrever as mensagens de voz (custo de centavos por minuto) antes de mandar para a IA.
3. **Catálogo em banco**: Postgres/Supabase com busca por texto + `pgvector`, importação da planilha/ERP e tabela de aplicação peça → modelo.
4. **Várias lojas** (multi-tenant), login do vendedor e histórico do cliente.
5. **Métricas** para o dono da loja: tempo de resposta, orçamentos/dia, taxa de fechamento.
6. **LGPD**: a loja é a controladora dos dados e você o operador. Defina contrato, retenção (ex.: apagar áudio depois de transcrito) e informe a transferência para provedores fora do Brasil.
