# Arquitetura e custos: orçamento com IA via WhatsApp para revendas de peças agrícolas (blueprint técnico, nov/2026)

> Pesquisa feita em 29/11/2026. Câmbio implícito usado nas contas: **US$ 1 ≈ R$ 5,15**. Ele vem da tabela de preços em BRL da Meta reproduzida pela Blueticks (marketing US$ 0,0625 = R$ 0,3217). É só uma aproximação: confira o câmbio do dia.
> Fluxo-alvo: o cliente manda foto e modelo do trator (texto ou áudio) → webhook → transcrição → visão/LLM identifica a peça → busca no catálogo da loja → rascunho do orçamento → vendedor revisa e aprova no painel → orçamento volta pelo WhatsApp.

---

## 1. Integração com WhatsApp no Brasil: oficial (Cloud API), BSPs e APIs não oficiais

### Takeaway
Desde 1/10/2026 a Meta voltou a cobrar mensagens de serviço. Cada número tem **1.000 mensagens de serviço grátis por mês**. A partir da 1.001ª, paga-se a tarifa de utility do país, que no Brasil é de **US$ 0,0068 por mensagem (~R$ 0,035)**. Para um MVP com uma ou duas lojas piloto, a **Cloud API direta da Meta, sem BSP**, é a opção mais barata e segura. As APIs não oficiais (Z-API a R$ 99,99/mês, Evolution/Baileys gratuitas) são mais simples de ligar, mas o número pode ser banido. Esse risco é inaceitável no WhatsApp comercial principal de uma revenda.

### Cited Findings
**Modelo de preço oficial da Meta (2026)**
- A Meta cobra por mensagem **entregue**, não por mensagem enviada. A tarifa depende do país do destinatário e da categoria (marketing, utility, authentication e service) — [WhatsApp Business Platform Pricing](https://whatsappbusiness.com/products/platform-pricing/)
- A cobrança por mensagem substituiu a cobrança por conversa em 1/7/2025 — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- A partir de 1/10/2026, o texto oficial diz: "Each business phone number has one free tier of 1,000 delivered service messages per month. Meta charges as of the 1,001st service message per month". O serviço só continua grátis além dessa faixa para órgãos de governo e ONGs elegíveis (política válida até 31/12/2027) — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- O serviço era gratuito desde 1/11/2024, e essa regra mudou em 1/10/2026 — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- Templates de utility enviados com a janela de atendimento aberta eram grátis desde 1/7/2025. Em 1/10/2026, o `pricing_type` dessas mensagens nos webhooks passou de `free_customer_service` para `regular`, o que indica que voltaram a ser cobradas — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- Janela de Free Entry Point (anúncios click-to-WhatsApp): "may remain open for up to 7 days. While open, Meta does not charge for marketing, utility, authentication or service messages" — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- O faturamento pode ser feito em BRL pela Facebook Brasil, com tabelas de preço em BRL publicadas (CSV/PDF) — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- A página oficial já usa o Brasil como referência de custo para agentes de IA e compara o custo do "Meta Business Agent" (~4–5 ¢/mensagem) ao de um agente de terceiros (~9 ¢/mensagem). O Meta Business Agent foi lançado em 1/7/2026 — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- Tarifas do Brasil em out/2026: **marketing US$ 0,0625; utility, authentication e service após a faixa grátis US$ 0,0068** — [aissist.io](https://aissist.io/insights/whatsapp-business-api-pricing). Em BRL: marketing R$ 0,3217 e utility R$ 0,0350 — [Blueticks](https://blueticks.co/blog/whatsapp-business-api-pricing-2026)
- **Conflito:** a Ominiflow cita utility a US$ 0,0080 e authentication a US$ 0,0315 para o Brasil, possivelmente por usar uma tabela mais antiga ou a de "Rest of Latin America" — [Ominiflow](https://ominiflow.com/whatsapp-api-pricing-by-country). A Meta mexeu nas tarifas de utility em 6 mercados em 1/7/2026 — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). **Baixe o CSV oficial em BRL antes de fechar preço com cliente.**

**BSPs (o que cobram por cima da Meta, nov/2026)**
- **360dialog:** €49 (Regular), €99 (Premium) ou €500 (Scale) por número por mês. Diz não aplicar markup sobre as tarifas da Meta — [360dialog pricing](https://360dialog.com/pricing); [open.cx](https://www.open.cx/blog/whatsapp-business-api-providers)
- **Twilio:** taxa de US$ 0,005 por mensagem, recebida ou enviada, mais as tarifas da Meta, e US$ 0,001 por mensagem que falha — [Twilio WhatsApp pricing](https://www.twilio.com/en-us/whatsapp/pricing)
- Não encontrei preços públicos de Gupshup e Blip nesta pesquisa (ver Gaps).

**APIs não oficiais**
- **Z-API:** R$ 99,99/mês por instância, com mensagens ilimitadas, arquivos de até 100 MB, fila, webhooks e suporte (plano "Ultimate/Omni") — [Z-API](https://z-api.io/); [Z-API blog](https://z-api.io/blog/melhores-apis-rest-em-2026-guia-definitivo-para-a-escolha-certa/)
- **Evolution API / Baileys** (conexão por QR code, código aberto, auto-hospedado): um integrador relata que quem leva conexões por Baileys para produção costuma ter o número "baneado permanentemente em semanas" — [n8n Community](https://community.n8n.io/t/whatsapp-n8n-con-evolution-api-oficial-vs-baileys-lo-que-aprendi-a-base-de-golpes/276547?tl=en). Há relatos de banimento em grupo brasileiro de n8n — [Facebook n8nbr](https://www.facebook.com/groups/n8nbr/posts/1768932604219981/). Um artigo resume os riscos para PMEs (Evolution, Baileys, WAHA) — [Basework](https://www.basework.com.ar/blog/peligros-whatsapp-n8n-apis-no-oficiales)

### Inferences
- **MVP com 1–3 lojas piloto:** use a Cloud API direta (app no Meta for Developers, número verificado e webhook próprio em Node). Não há taxa de plataforma, e com o volume de um piloto a faixa de 1.000 mensagens de serviço tende a cobrir quase tudo. A 360dialog custa €49/número (~R$ 290). Isso só compensa se você quiser onboarding assistido ou não quiser lidar com a Meta. A Twilio encarece porque cobra até as mensagens recebidas.
- **Ponto crítico de produto:** a revenda quase sempre já atende pelo app WhatsApp Business no número principal. Para usar a Cloud API, ou se migra esse número (o que pode afetar o uso do app) ou se usa a "coexistence" da Meta (app e API no mesmo número). Não verifiquei nesta pesquisa os detalhes e limites atuais da coexistence (ver Gaps).
- **Não oficial (Z-API/Evolution)** só faz sentido como prova de conceito em número secundário ou de teste, nunca no número comercial principal. Um banimento derruba o canal de vendas do cliente, e quem leva a culpa é o seu produto.
- A cobrança vale para **todas** as mensagens de serviço do número, não só as do bot. Se os vendedores também atendem pela API (pelo seu painel), a faixa de 1.000 mensagens acaba rápido.
- Se o vendedor aprovar o orçamento **depois de 24 h**, a janela de atendimento já fechou. Aí é preciso mandar um template de utility aprovado (~US$ 0,0068), não texto livre. Inclua um SLA de aprovação no painel.

### Gaps
- Não peguei a tabela oficial em BRL (CSV) diretamente: os valores em BRL vêm da Blueticks, uma fonte secundária.
- Faltam os preços de Gupshup, Blip (Take Blip), Infobip e Zenvia no Brasil.
- Faltam o status atual e as limitações da "coexistence" (WhatsApp Business app + Cloud API).
- Não encontrei dados quantitativos sobre a taxa de banimento das APIs não oficiais, só relatos.
- A Meta tem uma política para "AI Providers", em vigor desde 16/02/2026 e atualizada em 12/05/2026 — [Meta for Developers – Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Não li o texto. É preciso confirmar se um assistente de orçamento específico do negócio (não um chatbot genérico) está dentro das regras. A minha expectativa é que sim, mas não verifiquei.

---

## 2. Recebimento de imagens e áudio (webhooks) e transcrição de áudio em português

### Takeaway
Transcrever áudio é o item mais barato do sistema: um áudio de 30 s custa entre US$ 0,002 e US$ 0,003. O Deepgram Nova-3 (pré-gravado) custa ~US$ 0,0043/min. A OpenAI recomenda agora o `gpt-transcribe` (~US$ 0,0045/min, segundo fonte secundária), porque o `whisper-1` e o `gpt-4o-transcribe` serão desligados em 26/02/2027.

### Cited Findings
- **Deepgram Nova-3, pré-gravado:** US$ 0,0043/min (US$ 0,258/h) monolíngue e ~US$ 0,0052/min multilíngue. Streaming: US$ 0,0048/min promocional (US$ 0,0077 de tabela). Dados de 17/11/2026 — [AssemblyAI blog](https://www.assemblyai.com/blog/deepgram-alternatives); [Cekura](https://www.cekura.ai/blogs/deepgram-pricing)
- Página oficial da Deepgram: Nova-3 Monolingual a US$ 0,0048/min (pay as you go) e US$ 0,0042 (Growth); Multilingual a US$ 0,0058 e US$ 0,0050 — [Deepgram pricing](https://deepgram.com/pricing)
- **OpenAI:** "OpenAI has deprecated whisper-1 and gpt-4o-transcribe, which shut down on February 26, 2027, and now recommends gpt-transcribe ($0.0045/min)". A fonte é um concorrente (AssemblyAI), então trate o dado com cautela — [AssemblyAI blog](https://www.assemblyai.com/blog/deepgram-alternatives)
- A página oficial de preços da OpenAI lista `gpt-live-transcribe` a US$ 0,017/min (tempo real) e `gpt-realtime-translate` a US$ 0,034/min — [OpenAI pricing](https://developers.openai.com/api/docs/pricing). Não consegui extrair dessa página o preço do `gpt-transcribe` em lote.
- O Claude aceita imagens (JPEG, PNG, GIF e WebP) — [Claude Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision). Áudio não aparece entre os formatos suportados nessa página.

### Inferences
- **Como a mídia chega pela Cloud API:** o webhook `messages` traz um objeto `image` ou `audio` com um `id` de mídia. O backend faz GET `/{media-id}` com o token para obter uma URL temporária e então baixa o binário, autenticado. Os áudios de voz chegam em OGG/Opus. Isso vem do meu conhecimento da API: não busquei a documentação de mídia nesta pesquisa, então confirme em developers.facebook.com, na seção "Media".
- Recomendação prática: baixe a mídia na hora, salve no Supabase Storage (bucket privado) e mande para o STT. Deepgram e OpenAI aceitam OGG/Opus diretamente, então não deve ser preciso converter com ffmpeg. Vale testar.
- Teste o STT com áudios reais de produtor rural (barulho de oficina, sotaque regional, jargão como "bomba injetora", "cruzeta", "rolamento do cubo", "MF 275", "Valtra BM 125"). Use keyterms ou vocabulário customizado, se o provedor permitir, e passe a transcrição pelo LLM para normalizar modelo e peça.
- Como o custo de STT é irrisório, a escolha deve ser pela qualidade em PT-BR medida num conjunto de ~50 áudios reais, não pelo preço.

### Gaps
- Não encontrei preços atuais de Google Cloud Speech-to-Text e AssemblyAI (Universal) para PT-BR.
- Não há benchmark independente de WER em português brasileiro com áudio agrícola ou de oficina.
- O preço oficial do `gpt-transcribe` e a data de descontinuação do `gpt-4o-transcribe` não foram confirmados numa fonte primária da OpenAI.

---

## 3. Modelos de visão (Claude) para identificar peças: o que conseguem e quanto custam

### Takeaway
Pelos preços atuais da Anthropic (tabela de 03/11/2026), analisar uma foto de peça e montar o rascunho custa **~US$ 0,03–0,05 por orçamento com Claude Sonnet 5.5**, **~US$ 0,002 com Haiku 5.5** e **~US$ 0,06–0,10 com Opus 5.5**. A visão serve para classificar o tipo de peça, ler números gravados ou etiquetas legíveis e decidir que pergunta fazer em seguida. Ela não substitui o número da peça nem a tabela de aplicação: a identificação final tem que sair do catálogo e passar pelo vendedor.

### Cited Findings
- **Preços da API da Anthropic** (por milhão de tokens, entrada/saída; tabela de 03/11/2026):
  - Claude Opus 5.5 (`claude-opus-5-5`): US$ 4 / US$ 20
  - Claude Sonnet 5.5 (`claude-sonnet-5-5`): US$ 2 / US$ 10, com cache read a US$ 0,10
  - Claude Haiku 5.5 (`claude-haiku-5-5`): US$ 0,10 / US$ 0,50 para prompts até 100K tokens (US$ 0,50 / US$ 2,50 acima disso)
  - Claude Haiku 4.5: US$ 1 / US$ 5
  - Fonte: a referência oficial de modelos e preços da Claude API (skill/documentação da Anthropic, cache de 2026-11-03). A página pública de preços é [platform.claude.com / claude.com/pricing](https://platform.claude.com/docs/en/build-with-claude/vision).
- **Fórmula de tokens de imagem:** `⌈largura/28⌉ × ⌈altura/28⌉`. Exemplos: 1000×1000 px = 1.296 tokens; 1092×1092 = 1.521 tokens; 200×200 = 64 tokens — [Claude Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)
- **Limites de resolução:** nos modelos Claude 4.7 e posteriores, a resolução alta é automática, com lado maior de até 2.576 px e no máximo 4.784 tokens visuais. Nos demais modelos, o teto é 1.568 px e 1.568 tokens — [Claude Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)
- Até 600 imagens por requisição em modelos com contexto acima de 200k — [Claude Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)
- **Limitações declaradas:** "Claude might hallucinate or make mistakes when interpreting low-quality, rotated, or very small images under 200 pixels". A localização espacial é aproximada, e a contagem é imprecisa quando há muitos objetos pequenos — [Claude Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)
- No Opus 5.5, o thinking não pode ser desligado e o effort padrão é `medium`. No Sonnet 5.5, o effort padrão é `high`, e para chat e tarefas simples recomenda-se começar em `low`. Forçar `tool_choice` com `any`/`tool` retorna erro 400 no Opus 5.5 e no Sonnet 5.5: use `auto` com `strict: true`, ou structured outputs — documentação da Claude API (skill oficial, nov/2026)

### Inferences
- **Custo estimado por orçamento** (minha conta a partir das fontes acima). Suposições: uma foto de ~1600×1200 px não é redimensionada nos modelos 4.7+, o que dá ⌈1600/28⌉×⌈1200/28⌉ = 58×43 ≈ **2.500 tokens**. Somam-se ~3.000 tokens de system prompt e instruções, ~2.000 tokens de candidatos do catálogo e ~1.500 tokens de saída, incluindo thinking. Duas chamadas por orçamento: uma de identificação e uma de montagem do orçamento.
  - Sonnet 5.5: ~7,5k de entrada × US$ 2/M ≈ US$ 0,015, mais 1,5k de saída × US$ 10/M ≈ US$ 0,015, ou ~US$ 0,03 por chamada. **~US$ 0,04–0,06 por orçamento (~R$ 0,20–0,30)**. Com prompt caching do system prompt, cai.
  - Haiku 5.5: ~20× mais barato, ≈ **US$ 0,002–0,003 por orçamento**.
  - Opus 5.5: ~2× o Sonnet, ≈ **US$ 0,08–0,12 por orçamento**.
- O tamanho real das fotos que a Cloud API entrega não foi verificado. O WhatsApp costuma comprimir para ~1600 px no lado maior. Se vier maior, o custo sobe até o teto de 4.784 tokens por imagem (~US$ 0,01 de entrada no Sonnet). Redimensionar no backend para ~1200 px reduz o custo, mas pode piorar a leitura de números gravados. Teste as duas opções.
- **Estratégia em cascata:** usar o Haiku 5.5 para triagem (tem peça na foto? é legível? que tipo de peça é?) e o Sonnet 5.5 para identificação e orçamento. A documentação da Anthropic, porém, recomenda medir antes o modelo mais capaz com effort mais baixo, porque uma cascata perde o reaproveitamento de cache entre modelos.
- **O que a visão faz bem** (expectativa a validar com fotos reais): classificar a família da peça (filtro, rolamento, retentor, cruzeta, disco de embreagem, bomba hidráulica, ponteira, faca de roçadeira, correia), ler etiquetas impressas e códigos OEM bem legíveis (por exemplo, prefixos de part number John Deere ou CNH/New Holland, Massey Ferguson/AGCO), estimar o estado da peça e pedir as informações que faltam ("mande foto do código gravado na lateral", "qual o número de série/ano do trator?").
- **O que não faz bem:** números estampados em metal sujo, oxidado ou gasto. Ela também não distingue variantes visualmente idênticas que diferem por medida (diâmetro interno, número de estrias) ou pela série do trator, nem confirma uma aplicação sem consultar a tabela. Projete o prompt para responder com uma estrutura do tipo `{tipo_peca, codigos_lidos[], confianca, perguntas_ao_cliente[]}` e nunca "inventar" part number.
- Use structured outputs ou uma ferramenta com `strict: true` para extrair JSON. O SDK oficial em Node é `@anthropic-ai/sdk`.

### Gaps
- Não encontrei benchmark público de acurácia de LLMs multimodais na identificação de peças agrícolas ou automotivas por foto, nem na leitura de números estampados.
- Não verifiquei as dimensões e a compressão exatas das imagens recebidas pela Cloud API.

---

## 4. Matching no catálogo: formato dos catálogos, ERPs brasileiros e estratégias de busca

### Takeaway
Comece por **importação de planilha (CSV/XLSX exportado do ERP)** para Postgres no Supabase e faça **busca híbrida**: correspondência exata ou normalizada de código (OEM, fabricante e referência cruzada), full-text em português (`tsvector`) e similaridade vetorial (pgvector) sobre descrição e aplicação. Depois, faça o LLM escolher entre os 5–20 melhores candidatos. Integração direta por API com o ERP fica para a fase 2: Bling, Tiny/Olist e Omie têm APIs REST públicas, enquanto Sankhya e TOTVS costumam precisar de integrador.

### Cited Findings
- Integradores brasileiros oferecem integração via API com **Bling, Omie, Sankhya e TOTVS** (pedido, estoque, nota fiscal e baixa financeira) — [Hefesto Tech](https://hefestotech.com.br/integracao-erp)
- Já há produtos que integram **Omie, Bling ou Tiny** ao WhatsApp com IA para "consultar estoque, mandar nota fiscal e boleto, e avisar status de pedido" — [Flly](https://flly.com.br/blog/integracao-erp-omie-bling-tiny-whatsapp)
- Bling e Tiny têm integração nativa via API usada por apps de força de vendas para distribuidoras pequenas e médias ("integração nativa via API em até 7 dias") — [PowerGO](https://powergo.com.br/integracoes/bling-tiny)
- Um comparativo coloca Bling, Tiny e Omie como ERPs de PME e Sankhya, TOTVS e Senior como o "próximo passo" para empresas maiores — [Cierus](https://www.cierus.com.br/news-details.php?slug=bling-vs-tiny-vs-omie-qual-erp-escolher)
- Integradores tratam Bling, Tiny/Olist e Omie como a mesma categoria de "ERPs para PME" que sincronizam estoque, pedidos e NF-e — [Decidi](https://www.decidi.com.br/integracao-bling-tiny-omie); [SitesJá](https://sitesja.com.br/loja-integrada-erp/)
- Supabase Pro: US$ 25/mês por organização, com 8 GB de disco por projeto (US$ 0,125/GB extra), 250 GB de egress (US$ 0,09/GB extra), 100 GB de armazenamento de arquivos (US$ 0,0213/GB extra), backups diários por 7 dias e US$ 10 de crédito de compute (1 projeto Micro). O plano Free tem 500 MB de banco, 1 GB de arquivos e pausa o projeto depois de 1 semana sem uso — [Supabase pricing](https://supabase.com/pricing); [Supabase Storage pricing](https://supabase.com/docs/guides/storage/pricing); [brandexponents](https://brandexponents.com/supabase-pricing/)

### Inferences
- **Como costuma ser o catálogo de uma revenda agrícola** (com base em conhecimento do setor; não verifiquei com amostras reais): código interno (SKU), descrição livre e abreviada ("ROLAM CUBO RODA DIANT MF 275/290"), código do fabricante ou marca da peça paralela, código OEM original (John Deere, CNH, AGCO/Massey, Valtra), marca, NCM, unidade, preço de venda (às vezes por tabela: balcão, oficina, atacado), estoque por filial e, quando existe, uma **tabela de aplicação** (peça → marca/modelo/série do trator) e de **referência cruzada** (OEM ↔ paralelos como Sabó, SKF, NAKATA, Fras-le e equivalentes do agro). Em muitas lojas a aplicação está só na cabeça do balconista ou em catálogos PDF dos fabricantes. **Esse é o maior risco do projeto.**
- **Modelo de dados mínimo (Postgres):** `products` (sku, descricao, descricao_normalizada, marca, preco, estoque, embedding vector), `product_codes` (sku, codigo_normalizado, tipo: oem|fabricante|cruzada), `applications` (sku, marca_trator, modelo, serie/ano, observação), `quotes`, `quote_items`, `conversations` e `messages`.
- **Pipeline de busca:**
  1. Normalizar os códigos lidos (tirar espaços, hífens e pontos, passar para maiúsculas) e fazer busca exata em `product_codes`.
  2. Full-text em português (`to_tsvector('portuguese', ...)`, com unaccent e trigram `pg_trgm` para abreviações e erros de digitação).
  3. Busca vetorial com pgvector sobre "descrição + aplicação". Embeddings custam pouco. A Anthropic não oferece endpoint próprio de embeddings, então use outro provedor (Voyage, OpenAI) ou um modelo open-source.
  4. Combinar os resultados com Reciprocal Rank Fusion e filtrar por modelo de trator.
  5. Mandar os top-N para o Claude como contexto, para que ele escolha e justifique, ou devolva "não encontrado/precisa de mais informação".
- **Começar pela planilha:** tela de upload de XLSX/CSV com mapeamento de colunas (SheetJS no front), validação e upsert por SKU. Repetir a importação a cada X dias, ou pedir ao cliente um export agendado. Estoque e preço "do dia" são críticos, então mostre a data da última sincronização no painel e no orçamento ("sujeito a confirmação").
- **Fase 2, ERP via API:** Bling (API v3, OAuth2), Tiny/Olist e Omie têm APIs públicas de produtos e estoque. Sankhya, TOTVS (Protheus/Winthor), Linx e Ciss costumam ser mais fechados ou caros e exigir parceiro. Para esses, a solução realista é ler um relatório exportado ou uma view no banco local por meio de um agente on-premise. Não confirmei os detalhes de cada API nesta pesquisa (ver Gaps).
- Um catálogo de 20–50 mil SKUs com embeddings cabe com folga nos 8 GB do Supabase Pro.

### Gaps
- Não consultei as documentações oficiais (developer.bling.com.br, API do Tiny/Olist, developer.omie.com.br, Sankhya API Gateway, TOTVS) para confirmar endpoints, limites de taxa e custo.
- Não há dados sobre a fatia de mercado dos ERPs entre revendas de peças agrícolas (Ciss, Sankhya, TOTVS Winthor, sistemas próprios etc.).
- Não obtive amostras reais de catálogos ou tabelas de aplicação de revendas agrícolas.

---

## 5. Painel de aprovação com humano no loop

### Takeaway
A stack natural para um dev JS solo é **Next.js (React) + Supabase** (Postgres, Auth, Storage, Realtime, pgvector), com um worker Node separado para webhooks e jobs de IA. O orçamento passa pelos estados `recebido → processando → aguardando_info_cliente → rascunho → aprovado/editado → enviado → aceito/perdido`. O custo base fica em ~US$ 25–50 por mês.

### Cited Findings
- O Supabase Pro (US$ 25/mês) inclui banco Postgres, 100 GB de arquivos (fotos), 250 GB de egress e backups diários, e já traz o crédito de compute para um projeto pequeno — [Supabase pricing](https://supabase.com/pricing); [catdoes](https://catdoes.com/blog/supabase-pricing)
- A alternativa mais barata é um Postgres gerenciado simples (~US$ 7/mês), mas aí não vêm Studio, REST, auth, storage e realtime — [brandexponents](https://brandexponents.com/supabase-pricing/)
- O Peça IA anuncia "Orquestração entre IA e humanos", ou seja, o modelo híbrido IA + vendedor já é o padrão vendido no setor — [Peça IA](https://www.pecaia.com.br/)

### Inferences
- **Arquitetura sugerida:**
  - `api/webhook` (Node/Express ou rota do Next): valida a assinatura da Meta (`X-Hub-Signature-256`), responde 200 rápido e grava o evento numa fila (tabela `jobs` no Postgres, pg-boss ou Supabase Queues).
  - **Worker** em Railway, Fly.io ou VPS: baixa a mídia → STT → Claude (identificação) → busca híbrida → Claude (rascunho) → grava `quote` como `rascunho`.
  - **Painel em Next.js:** fila em tempo real (Supabase Realtime), foto ampliável, transcrição, candidatos com estoque e preço, edição de itens, quantidades e desconto, botões "Aprovar e enviar", "Pedir mais info" e "Descartar", com o motivo registrado.
  - **Envio:** dentro de 24 h, texto livre ou mensagem interativa. Depois de 24 h, template de utility aprovado. Opcionalmente, gerar PDF do orçamento.
  - **Aprendizado:** gravar a diferença entre o rascunho da IA e a versão aprovada. Isso vira o conjunto de avaliação e permite criar sinônimos e aplicações a partir das correções do vendedor.
- **Pontos de atenção:** idempotência (a Meta reenvia webhooks), ordem das mensagens (o cliente manda a foto e depois o áudio em mensagens separadas, então agrupe numa "sessão de pedido" com debounce de ~30–60 s), multi-tenant (RLS por `store_id` no Supabase) e auditoria de quem aprovou o quê.

### Gaps
- Não pesquisei casos de painéis de aprovação de orçamento já publicados como open source.

---

## 6. Concorrentes e soluções no Brasil

### Takeaway
Existem soluções de IA no WhatsApp para **autopeças** (Peça IA, PartLab, DVW), mas não encontrei nenhuma focada em **peças agrícolas** com identificação por foto e aprovação humana. Nenhuma das páginas analisadas publica preço.

### Cited Findings
- **Peça IA** (hubdevendas.ai, assistente "Julia"): "Orçamentos prontos em segundos com base na placa ou no código da peça", integração nativa com WhatsApp, conexão com ERP/CRM e "orquestração entre IA e humanos". A página não menciona identificação por foto nem preços, e não nomeia os ERPs integrados — [Peça IA](https://www.pecaia.com.br/)
- **PartLab:** "assistente comercial com IA para autopeças" que lê os atendimentos do WhatsApp comercial e as ligações gravadas, encontra orçamentos parados, sugere peças correlatas e aponta faltas de estoque. Lista clientes e parceiros como Sincopeças Brasil, Rainha Autopeças, Pecita Autopeças, Bianchi Distribuidora, Tecfil e Vox Filtros. Não publica preço — [PartLab](https://www.partlab.com.br/)
- **DVW:** oferece IA para concessionárias e autopeças, citando "Orçamento de peças pelo WhatsApp", em que os pedidos dependem de "consulta manual a catálogo e estoque" — [DVW](https://dvw.com.br/ia-para-setor-automotivo)
- Plataformas genéricas de WhatsApp com versão para autopeças: Poli Digital — [Poli](https://poli.digital/whatsapp-para-lojas-de-autopecas/); Beeia (centros automotivos, API oficial) — [Beeia](https://www.beeia.com.br/automacao-whatsapp-centro-automotivo/)

### Inferences
- O diferencial possível está em quatro pontos: (1) **o agro em si**, com tratores, implementos e a aplicação por modelo e série em vez da placa usada em autopeças; (2) **foto e áudio** como entrada principal, que é como o produtor rural e o mecânico realmente pedem; (3) **aprovação humana obrigatória**, que reduz o risco de preço ou peça errada; (4) importação simples de planilha para lojas sem ERP integrável.
- Em autopeças, a placa resolve boa parte da identificação do veículo (placa → chassi → catálogo). Trator não tem equivalente, e por isso a pergunta sobre modelo, série e ano é essencial no fluxo.

### Gaps
- Não encontrei o case "Digital Pixel distribuidora de autopeças" citado no briefing.
- Não encontrei startups específicas de peças agrícolas com IA no WhatsApp nem os preços de qualquer concorrente (todos usam "fale com vendas").

---

## 7. LGPD: telefones, fotos e áudios de clientes

### Takeaway
Telefone, nome, áudio (voz) e fotos ligados a um cliente identificável são **dados pessoais** pela LGPD (Lei 13.709/2018). Pela divisão usual de papéis, a revenda é a controladora e você, como SaaS, é o operador. Você precisa de contrato de operador (DPA), base legal definida, política de retenção, segurança (criptografia e RLS) e tratamento da **transferência internacional** de dados para Meta, Anthropic, OpenAI ou Deepgram, todos nos EUA.

### Cited Findings
- A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) define dado pessoal, bases legais (art. 7º), direitos do titular (art. 18), segurança (art. 46) e transferência internacional (arts. 33–36) — [Planalto – Lei 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)

### Inferences
- **Base legal provável:** a execução de procedimentos preliminares a contrato a pedido do titular (art. 7º, V), já que o cliente pede o orçamento por iniciativa própria. O uso posterior para marketing (templates de marketing) exige consentimento ou legítimo interesse bem documentado, além de opt-out.
- **Papéis:** a revenda é a controladora e o seu SaaS é o operador. Os provedores de IA, WhatsApp e STT são suboperadores. Formalize isso num DPA com a revenda e liste os suboperadores.
- **Voz:** áudio pode ser considerado dado biométrico se for usado para identificar a pessoa, o que o tornaria dado sensível. No uso de transcrição não há identificação biométrica, mas o mais prudente é **apagar o áudio original depois de transcrever** (por exemplo, em 30 dias) e guardar só o texto.
- **Fotos:** em geral mostram a peça, mas podem pegar rostos, placas ou a propriedade. Defina uma retenção (por exemplo, 90–180 dias para o histórico do orçamento) e use bucket privado com URLs assinadas.
- **Transferência internacional:** confira a regulamentação da ANPD sobre cláusulas-padrão contratuais para transferência internacional (Resolução CD/ANPD nº 19/2024, de conhecimento prévio, não verificada nesta pesquisa) e os termos e DPAs dos provedores (Anthropic, Meta, Deepgram/OpenAI). Para reduzir exposição, desative a retenção de dados para treino onde houver opção e não mande o telefone para o LLM (use IDs internos).
- **Encarregado (DPO):** a ANPD tem regras simplificadas para agentes de pequeno porte (Resolução CD/ANPD nº 2/2022, de conhecimento prévio, não verificada aqui). Mesmo assim, publique um canal de contato para os titulares.

### Gaps
- Não consultei diretamente os textos das resoluções da ANPD (agentes de pequeno porte, transferência internacional) nem orientações específicas sobre IA e WhatsApp.
- Não verifiquei os DPAs e as políticas de retenção atuais de Anthropic, Deepgram e OpenAI.

---

## 8. Custo mensal estimado de infraestrutura por cliente (300 e 1.500 orçamentos/mês)

### Takeaway
Com a Cloud API direta e o Claude Sonnet 5.5, o **custo variável fica em ~US$ 15–20/mês (~R$ 80–100) com 300 orçamentos** e **~US$ 110–130/mês (~R$ 570–670) com 1.500**. A infraestrutura fixa, compartilhável entre clientes, custa ~US$ 30–50/mês. Com Haiku 5.5, a IA fica quase de graça e o WhatsApp vira o maior custo variável acima da faixa grátis.

### Cited Findings (insumos)
- WhatsApp no Brasil: 1.000 mensagens de serviço grátis por número por mês e US$ 0,0068 por mensagem depois disso. Templates de utility também a US$ 0,0068, desde out/2026 — [Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing); [aissist.io](https://aissist.io/insights/whatsapp-business-api-pricing)
- 360dialog: €49 por número por mês. Twilio: US$ 0,005 por mensagem recebida ou enviada — [360dialog](https://360dialog.com/pricing); [Twilio](https://www.twilio.com/en-us/whatsapp/pricing)
- Z-API: R$ 99,99 por instância por mês — [Z-API](https://z-api.io/)
- Deepgram Nova-3: US$ 0,0043/min — [AssemblyAI blog](https://www.assemblyai.com/blog/deepgram-alternatives)
- Claude Sonnet 5.5: US$ 2/US$ 10 por milhão de tokens. Haiku 5.5: US$ 0,10/US$ 0,50. Tokens de imagem: ⌈w/28⌉×⌈h/28⌉ — [Claude Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision) e a tabela oficial de modelos (nov/2026)
- Supabase Pro: US$ 25/mês — [Supabase pricing](https://supabase.com/pricing)

### Inferences: planilha de custo (estimativa própria)
Suposições: ~4 mensagens enviadas pela loja por orçamento (confirmação, 1 pergunta de esclarecimento, o orçamento e 1 follow-up). Metade dos pedidos chega com áudio de ~30 s. Cerca de 1,5 foto por pedido. Claude Sonnet 5.5 a ~US$ 0,05 por orçamento, com 2 chamadas e já contando as fotos extras e os retrabalhos. 10% dos envios precisam de template porque saem fora da janela de 24 h. **Não está incluído** o tráfego humano não relacionado a orçamentos que passe pelo mesmo número na API, e esse tráfego consome a faixa grátis.

| Item | 300 orçamentos/mês | 1.500 orçamentos/mês |
|---|---|---|
| Mensagens enviadas (≈4/orçamento) | 1.200 → 200 acima da faixa grátis × US$ 0,0068 ≈ **US$ 1,40** | 6.000 → 5.000 acima × US$ 0,0068 ≈ **US$ 34** |
| Templates fora da janela (10%) | 30 × 0,0068 ≈ US$ 0,20 | 150 × 0,0068 ≈ US$ 1 |
| STT (150 ou 750 áudios × 0,5 min) | 75 min × 0,0043 ≈ **US$ 0,32** | 375 min ≈ **US$ 1,60** |
| Claude Sonnet 5.5 (~US$ 0,05/orçamento) | **US$ 15** | **US$ 75** |
| (alternativa) Claude Haiku 5.5 (~US$ 0,003) | US$ 1 | US$ 4,50 |
| Embeddings para busca (consultas + reindexação) | < US$ 1 | < US$ 1 |
| Storage de fotos (~300 KB × 450 ou 2.250 fotos/mês) | ~0,15 GB/mês, dentro dos 100 GB do Supabase Pro | ~0,7 GB/mês, dentro da cota |
| **Variável com Sonnet + Cloud API direta** | **≈ US$ 17 (~R$ 90)** | **≈ US$ 112 (~R$ 575)** |
| Fixo compartilhável: Supabase Pro US$ 25 + worker (Railway/Fly/VPS) ~US$ 5–20 + front (Vercel Hobby ou Pro, US$ 0–20) | ~US$ 30–65/mês para todos os clientes | idem, talvez com compute maior no Supabase |
| Se usar 360dialog | +€49 (~US$ 57) por número | +€49 por número |
| Se usar Twilio (≈2× mensagens, recebidas + enviadas) | +2.400 × 0,005 ≈ +US$ 12 | +12.000 × 0,005 ≈ +US$ 60 |
| Se usar Z-API (não oficial) | R$ 99,99 fixo, mas sem tarifa da Meta | R$ 99,99 fixo |

- **Leitura:** com 300 orçamentos/mês e a Cloud API direta, o custo por orçamento fica em ~R$ 0,30, mais a infraestrutura rateada. Com 1.500, fica em ~R$ 0,38. A IA (Sonnet) é ~65–90% do custo variável. Trocar por Haiku 5.5 onde a qualidade se mantiver reduz o total para ~US$ 3 e ~US$ 42, respectivamente. Com mais volume, o WhatsApp acima da faixa grátis passa a pesar mais.
- A meu ver, isso permite cobrar entre R$ 300 e R$ 1.000 por mês por loja com margem alta. Não encontrei preços de concorrentes para comparar (ver seção 6).
- **Armadilhas de custo:** (1) loops de reprocessamento por webhook duplicado; (2) mandar o catálogo inteiro no prompt em vez dos top-N candidatos; (3) fotos em resolução máxima (até 4.784 tokens cada); (4) o vendedor usando o painel como chat principal, o que consome a faixa grátis de serviço; (5) effort alto sem necessidade (meça `low`/`medium` no Sonnet 5.5).

### Gaps
- As premissas (mensagens por orçamento, porcentagem de áudio, tamanho de foto, tokens por chamada) são estimativas minhas, a validar num piloto. Meça `usage` real da API em ~50 orçamentos.
- Preços de Vercel, Railway e Fly não foram verificados nesta pesquisa.
- O câmbio (US$ 1 ≈ R$ 5,15) foi deduzido da tabela BRL da Meta via fonte secundária e não confere com o câmbio do dia.
