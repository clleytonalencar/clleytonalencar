# Nichos paralelos B2B no Brasil para "orçamento com IA via WhatsApp" (mesmo playbook das revendas de peças agrícolas)

> Notas de pesquisa — data de referência: novembro/2026. Convenção: "Cited Findings" = evidência com fonte; "Inferences" = minha avaliação. Notas 1–5: **Dor** (5 = dor maior), **Ticket** (5 = ticket mais alto), **Facilidade de venda** (5 = mais fácil vender/implantar), **Concorrência** (5 = MENOS concorrência / mais espaço livre).
>
> Aviso sobre contagens de empresas: várias contagens vêm da Leadjet, vendedora de listas B2B que diz usar dados públicos de CNPJ (Receita Federal) filtrados para "ativas com telefone e e-mail", por CNAE principal. Não é fonte oficial (IBGE/Receita direta) e inclui MEIs; use como ordem de grandeza. Onde há dado de associação setorial (Anamaco, Abióptica, Abigraf, Anfarmag, ANTT), ele foi priorizado.

## 1. O WhatsApp é de fato o canal de pedido/orçamento no Brasil?

### Takeaway
Sim. Pesquisas recentes da Opinion Box mostram que ~3/4 dos usuários brasileiros já falam com empresas pelo WhatsApp e usam o app para pedir informação e comprar. Isso vale para o consumidor, e por extensão para o pequeno comprador B2B (produtor rural, mecânico, pedreiro, serralheiro), que é pessoa física no celular.

### Cited Findings
- Pesquisa Opinion Box "WhatsApp no Brasil" (julho/2026, 1.000 brasileiros com smartphone, 18+): 77% já se comunicam com marcas pelo app; 79% usam para tirar dúvidas ou pedir informações; 66% para suporte técnico; 58% já compraram produtos mais de uma vez pelo WhatsApp; 75% já contrataram um serviço pelo app — [Opinion Box Blog](https://blog.opinionbox.com/pesquisa-whatsapp-no-brasil/)
- Edição de junho/2025 (1.126 respondentes): 82% já falaram com empresas pelo WhatsApp (dado visto em post de rede social, fonte secundária) — [Instagram/Opinion Box](https://www.instagram.com/p/DfcIbsXiaXH/); PDF original: [WhatsApp no Brasil 2025](https://content.app-us1.com/JY8yY/2025/07/01/3389a59f-4de8-465b-b040-0cec3fbadc6f.pdf)
- Matéria patrocinada cita Panorama Mobile Time/Opinion Box sobre alta adoção do WhatsApp por empresas brasileiras (conteúdo pago, tratar com cautela) — [Valor/Dino](https://valor.globo.com/patrocinado/dino/noticia/2025/06/18/whatsapp-lidera-vendas-no-brasil-com-uso-de-automacao.ghtml)
- Velocidade de resposta: dados anonimizados da Partsflow (autopeças, Chile e outros) mostram conversão 2,8x maior quando o orçamento sai em minutos do que após 4 h, consistente em 4 contas — [Partsflow](https://www.partsflow.ai/en)
- Conteúdo de agência cita HBR (2011): quem responde em até 1 h tem 7x mais chance de avançar a venda (fonte secundária) — [Ekoa Agency](https://www.ekoa.agency/blog/responder-rapido-no-whatsapp)

### Inferences
- O argumento de venda mais forte nos nichos é "responder primeiro" (velocidade do orçamento), mais do que "economizar horas do vendedor". O dado 2,8x da Partsflow é o único número de campo achado e vem de autopeças na América Latina hispânica. Pode servir de prova social análoga.
- O pedido chega bagunçado (foto, áudio, texto) justamente porque o comprador é um profissional de campo no celular. Esse traço é comum a todos os nichos abaixo.

### Gaps
- Não achei pesquisa com recorte B2B/PME brasileira sobre a % de orçamentos que entram via WhatsApp por setor, nem medição independente de "tempo por orçamento" ou "volume de orçamentos/dia" por vendedor. Os números de tempo por orçamento citados abaixo são estimativas minhas, não evidência.

## 2. O playbook já foi validado por alguém? Qual é a concorrência?

### Takeaway
Sim, em autopeças leves. A chilena Partsflow faz exatamente o playbook (placa/foto → número OEM → orçamento do estoque → humano aprova) em 6 países e já tem site com locale pt_BR. Ela declara que **não cobre caminhões**. Fora de autopeças, achei basicamente chatbots genéricos e agências, não produtos verticais com IA de orçamento.

### Cited Findings
- Partsflow: "AI agents that quote and sell your auto parts 24/7". Três agentes: Julia atende e pede placa/VIN, Victor acha o OEM e cota com preço/estoque, David faz o follow-up. Mais de 40 clientes, mais de 70 mil pedidos/mês, opera em Chile, Argentina, Uruguai, Colômbia, Equador e Honduras. Investidores: Platanus Ventures e Driven.vc — [Partsflow](https://www.partsflow.ai/en)
- Partsflow começa com o vendedor aprovando cada cotação e só depois automatiza ("today 2 customers already run on automatic quoting"). Contrato mínimo de 3 meses. Preço por uso ou planos fixos, não divulgado — [Partsflow](https://www.partsflow.ai/en)
- Partsflow: "The part-number finder (Victor) covers light vehicles; it does not cover trucks" — [Partsflow](https://www.partsflow.ai/en)
- O site da Partsflow tem `og:locale:alternate` pt_BR, sinal de intenção de entrar no Brasil (inferência a partir de metadado) — [Partsflow](https://www.partsflow.ai/en)
- No Brasil existem demos de "IA para autopeças no WhatsApp consultando preço e estoque" (vídeo no YouTube; autor e escala não verificados) — [YouTube](https://www.youtube.com/watch?v=Yuy2WVVUrxg)
- CoreAutoCRM (Brasil): assistente de WhatsApp com IA para **oficinas** (qualificação de lead, orçamento de serviço), não para lojas de peças — [CoreAutoCRM](https://coreautocrm.com.br/en/solutions/ai-whatsapp-assistant-auto-repair-shops)
- Âncora de preço de chatbot genérico: chatbot de WhatsApp para cooperativa "gera orçamentos automaticamente" a partir de R$ 97/mês — [WSeller](https://wseller.co/chatbot-whatsapp-cooperativa/)
- Farmácia de manipulação já tem conteúdo de fornecedores e agências sobre "orçamento pela foto da receita no WhatsApp" — [SIVA](https://siva.ia.br/guia/farmacia-de-manipulacao-whatsapp); [Otimize Marketing](https://otimizemarketing.com.br/mercado-farmacias-de-manipulacao/)

### Inferences
- A Partsflow valida três coisas: (a) o comprador desses setores paga por isso; (b) o modelo "humano aprova primeiro" funciona como estratégia de entrada; (c) o diferencial está no **catálogo/identificação da peça**, não no chatbot. Para o Brasil, isso aponta para nichos com catálogo difícil e mal servido: caminhão/diesel, linha amarela, agrícola, MRO industrial.
- Autopeças leves no Brasil deve ficar disputado em 12 a 24 meses, porque a Partsflow já mira o pt_BR e há integradores locais. A agrícola, de caminhão e de linha amarela fica como "flanco" que a Partsflow declaradamente não cobre.
- Chatbots genéricos a R$ 97/mês puxam o preço para baixo. O produto precisa ser vendido pelo resultado (orçamento correto e rápido) e não como "chatbot".

### Gaps
- Não verifiquei se existem startups brasileiras específicas de orçamento com IA para vidraçaria, marmoraria, material de construção ou MRO. Uma busca dedicada por nicho é recomendada antes de decidir.
- O preço da Partsflow não é público.

## 3. Ranking consolidado (avaliação própria a partir das evidências das seções 4–16)

### Takeaway
Os melhores paralelos ao agrícola combinam três coisas: catálogo técnico difícil (código, equivalência, medida), ticket alto e concorrência baixa. No topo: **peças de caminhão/diesel**, **linha amarela/máquinas**, **MRO industrial (rolamentos, correias, mangueiras, retentores)** e **material de construção**. Logo abaixo vêm os nichos de "medida → cálculo" (vidraçaria, marmoraria, serralheria/esquadrias).

### Cited Findings
- (Ver as fontes de cada nicho nas seções seguintes.)

### Inferences
Ranking (minha avaliação; Dor / Ticket / Facilidade de venda / Concorrência; 5 = favorável):

| # | Nicho | Tamanho (indicador) | Dor | Ticket | Facil. venda | Concorr. | Comentário-chave |
|---|---|---|---|---|---|---|---|
| 1 | Peças de caminhão/diesel/ônibus (linha pesada) | Subconjunto dos ~163 mil varejos de autopeças (sem recorte oficial) | 5 | 4 | 4 | 4 | Partsflow não cobre caminhão; catálogo por chassi/motor é complexo; frotista tem urgência |
| 2 | Peças de máquinas agrícolas e linha amarela (original + construção) | Sem contagem obtida (CNAE 4661-3/00 etc.) | 5 | 5 | 3 | 5 | Ideia original; linha amarela usa o mesmo motor de catálogo (foto + modelo/série) |
| 3 | MRO industrial: rolamentos, correias, retentores, mangueiras hidráulicas, fixadores | Sem contagem obtida | 4 | 4 | 4 | 5 | Foto da peça com código gasto e equivalência entre marcas (SKF/NSK/Gates…); cliente recorrente B2B |
| 4 | Material de construção (lista de materiais por foto/áudio/planta) | 160.627 lojas (Anamaco/RAIS 2025) | 5 | 3 | 3 | 3 | Volume enorme; listas de 20–80 itens com nomes populares, que a IA normaliza para SKU |
| 5 | Vidraçarias + esquadrias | 23.949 vidraçarias (CNAE 4743-1/00) | 4 | 4 | 3 | 4 | Medidas + foto → m², tipo de vidro, ferragens, kit box/janela |
| 6 | Serralherias (portões, grades, estruturas) | 105.640 (CNAEs 2542-0, 2512-8) | 4 | 4 | 2 | 4 | Orçamento = cálculo de material + mão de obra; dono-operário, difícil de vender |
| 7 | Marmorarias | 19.339 (CNAE 2391-5/03) | 4 | 4 | 3 | 4 | Bancada/escada: medidas + foto → chapa, recortes, acabamento; ticket de R$ milhares |
| 8 | Transportadoras/fretes (cotação de frete) | RNTRC 1,05 mi transportadores (dez/2025), majoritariamente TAC | 4 | 4 | 3 | 2 | Cotação = origem/destino/peso/cubagem; existem plataformas de frete (não verificado) |
| 9 | Autopeças leves | ~163 mil varejo + 10,9 mil atacado | 5 | 2 | 4 | 2 | Maior volume, mas concorrência vindo (Partsflow) e ticket baixo |
| 10 | Revendas agropecuárias de insumos (ração, sal mineral, vet, sementes) | 24.464 (4 CNAEs) | 3 | 3 | 3 | 4 | Defensivo exige receituário: a IA só faz o pré-orçamento condicionado |
| 11 | Óticas (receita → orçamento de lentes) | ~71 mil pontos de venda; R$ 28,1 bi | 3 | 3 | 4 | 3 | Receita (esf/cil/eixo/adição) → índice + tratamentos; padronizável |
| 12 | Gráficas e comunicação visual | 15.691 gráficas (Abigraf) | 4 | 2 | 3 | 3 | Especificação (papel, gramatura, acabamento, tiragem) → tabela de preço |
| 13 | Climatização/refrigeração (instalação e peças) | 99.997 empresas (CNAE 4322-3/02) | 3 | 3 | 3 | 3 | Foto do ambiente/etiqueta da condensadora → BTU, kit de instalação, peça compatível |
| 14 | Farmácias de manipulação | 9.320 farmácias; R$ 13,2 bi | 5 | 2 | 4 | 2 | Caso de uso nítido, mas regulado (farmacêutico avalia) e já disputado por agências e fornecedores |
| 15 | Madeireiras (lista de madeira/telhado por projeto) | 22.615 (título da Leadjet) | 4 | 3 | 2 | 5 | "Fora da caixa": romaneio/cubagem por projeto de telhado; muito tradicional |

Notas do ranking:
- Os nichos 1–3 compartilham o mesmo "motor": identificar a peça por foto + modelo/série/código, cruzar com catálogo/equivalências e cotar do estoque/ERP. O motor desenvolvido para peça agrícola se reaproveita quase inteiro.
- Os nichos 4–7 e 15 compartilham outro motor: "lista/medida → cálculo de quantidades → tabela de preço", com regras de negócio por cliente (m², perdas, kits).
- Os nichos 10, 11 e 14 têm restrição regulatória ou de dado sensível e exigem humano habilitado no loop. O "rascunho para aprovação humana" é obrigatório, não opcional.
- Peças de eletrodomésticos/celular e uniformes/confecção não entraram no top 15: o ticket é baixo e não obtive evidência de tamanho (ver seção 16).

### Gaps
- As notas são julgamento meu. Não há dados de disposição a pagar por nicho no Brasil, só a âncora de chatbot genérico (R$ 97/mês) e a existência de clientes pagantes da Partsflow.
- Falta contagem de CNAE para comércio atacadista de máquinas/peças agrícolas e de construção (4661-3/00, 4662-1/00), para rolamentos/MRO (ex.: 4669-9/99 e 4744-0/01) e para motopeças (4541-2/06). Dá para obter na ferramenta de CNAE da [Leadjet](https://leadjet.com.br/empresas-por-cnae/) ou no Mapa de Empresas/Receita.

## 4. Peças de caminhão, diesel e ônibus (linha pesada)

### Takeaway
É o melhor paralelo direto. Mesmo fluxo da peça agrícola (foto + placa/chassi/modelo do motor), ticket maior que autopeça leve e lacuna explícita no líder latino-americano do playbook.

### Cited Findings
- Partsflow, líder no playbook em autopeças, declara que seu localizador de peças "covers light vehicles; it does not cover trucks" — [Partsflow](https://www.partsflow.ai/en)
- Universo de autopeças no Brasil: 175.294 empresas ativas, sendo 144.698 de varejo de peças novas (CNAE 4530-7/03), 18.274 de varejo de usadas (4530-7/04), 10.900 de atacado (4530-7/01) e 1.422 de fabricação (2949-2/99). Edição nov/2026. Não há recorte para caminhão ou motopeças — [Leadjet – autopeças](https://leadjet.com.br/lista-de-empresas-de-autopecas/)
- Frota de transporte: 1.049.805 transportadores com RNTRC ativo, pendente ou suspenso em dez/2025, dos quais 769.253 são TACs (autônomos); 124 mil novos registros em 2025 — [ANTT – Cargas Dados Estatísticos 2025](https://www.gov.br/antt/pt-br/assuntos/cargas/dadostrc/cargas-dados-estatisticos-2025_antt.pdf)
- O Sincopeças Brasil publica o Anuário do Comércio de Autopeças 2025/2026 (dados de frota circulante e varejo), uma fonte para dimensionar a linha pesada (não acessei o conteúdo) — [Conarem](https://www.conarem.com.br/sincopecas-lanca-4a-edicao-do-anuario-do-comercio-de-autopecas-do-brasil-2025-2026/)

### Inferences
- **Comprador:** dono ou gerente de loja/distribuidor de peças diesel (pesados, implementos rodoviários, ônibus). **Usuário final:** caminhoneiro autônomo, frotista, oficina diesel.
- **Dor:** catálogo por chassi, motor e ano (MB, Scania, Volvo, VW/MAN, Iveco), muita equivalência paralelo/original, cliente com caminhão parado. Estimo 5–20 min por orçamento de peça não trivial (não medido).
- **Por que WhatsApp:** o motorista está na estrada ou na oficina e manda foto e áudio.
- **Fluxo de IA:** foto da peça/plaqueta + placa ou chassi → identificação do modelo → sugestão de código OEM e equivalentes → cruzamento com estoque/ERP → rascunho com opções (original/paralela) e prazo → vendedor aprova.
- **Disposição a pagar:** alta (perder venda por demora é caro; tickets de centenas a milhares de reais). **Notas:** Dor 5 / Ticket 4 / Facilidade 4 / Concorrência 4.
- **Regulatório:** nenhum relevante.

### Gaps
- Nº de lojas especializadas em pesados (não há CNAE próprio; seria preciso filtrar por nome fantasia ou associação). Tempo médio por orçamento não medido.

## 5. Peças de máquinas agrícolas e linha amarela (retroescavadeira, escavadeira, pá-carregadeira)

### Takeaway
A linha amarela é o "irmão gêmeo" da peça agrícola: mesmas marcas (CNH/Case, New Holland, John Deere, Caterpillar, JCB, Komatsu), mesmo fluxo por modelo/série, cliente com máquina parada (locadora, empreiteira, prefeitura, mineradora).

### Cited Findings
- Distribuição de insumos agropecuários faturou R$ 171 bilhões em 2025 (Andav). Indica a força do canal de revendas, mas não é específico de peças — [Andav](https://andav.com.br/distribuicao-de-insumos-agropecuarios-registra-faturamento-de-r-171-bilhoes-em-2025/)
- Mineradoras ativas, um cliente final da linha amarela: 14.458 — [Leadjet – mineradoras](https://leadjet.com.br/lista-de-mineradoras/)
- Construção civil soma cerca de 611 mil empresas ativas nas principais atividades (há uma lista própria de "empresas de terraplenagem" na base) — [Leadjet – quantas empresas](https://leadjet.com.br/quantas-empresas-tem-no-brasil/)

### Inferences
- **Comprador:** revenda multimarca de peças para máquinas pesadas e agrícolas, oficina de linha amarela.
- **Dor:** catálogo explodido por número de série. Clientes mandam foto de peça suja ou quebrada. Peças caras (bomba hidráulica, cilindro, dente de caçamba, rolete). Estimo 10–30 min por orçamento complexo (não medido).
- **Fluxo de IA:** igual ao agrícola, com base de vistas explodidas e equivalências aftermarket.
- **Notas:** Dor 5 / Ticket 5 / Facilidade 3 (base menor, mais técnica) / Concorrência 5.
- **Regulatório:** nenhum relevante.

### Gaps
- Nº de revendas de peças de linha amarela: não encontrado (associação a pesquisar: Sobratema). CNAE 4661-3/00 (atacado de máquinas e equipamentos agropecuários) e 4662-1/00 (máquinas para mineração e construção) sem contagem obtida.

## 6. MRO industrial: rolamentos, correias, retentores, mangueiras hidráulicas, parafusos e fixadores

### Takeaway
É um nicho "invisível" para o marketing digital, com lojas que funcionam como balcão técnico. A identificação por código (muitas vezes gasto) e a equivalência entre marcas são exatamente onde a IA agrega valor.

### Cited Findings
- Há distribuidores regionais de mangueiras hidráulicas, correias e conexões que divulgam o WhatsApp como canal principal (ex.: "Chame no WhatsApp", MANG MAIS – Mangueiras, Conexões e Correias) — [Instagram](https://www.instagram.com/p/DdRxWb9SCm7/?__d=1); [Brazil Flex](https://brazilflex.com.br/distribuidor-exclusivo-metallflex/)
- Distribuidores autorizados de marcas (ex.: distribuidora Gates em Presidente Prudente) trabalham com normas técnicas (SAE, R1, R2) que o cliente nem sempre sabe informar — [Prudenflex](https://www.prudenflex.com.br/produtos/mangueiras-hidraulicas)
- Indústrias ativas (base de clientes de MRO): cerca de 1,74 milhão de CNPJs — [Leadjet – indústrias](https://leadjet.com.br/lista-de-industrias/)

### Inferences
- **Comprador:** distribuidora/loja de rolamentos, correias, retentores e mangueiras (montagem de mangueira na hora), casa de parafusos.
- **Dor:** cliente manda foto do rolamento com código parcial, da correia com perfil gasto, da mangueira com terminal. O vendedor consulta catálogo de várias marcas e tabela de equivalência, depois monta preço. Recompra recorrente de indústria, oficina e produtor rural.
- **Fluxo de IA:** OCR do código e da foto → normalização (ex.: 6205-2RS = equivalentes) → cruzamento com estoque → rascunho com alternativas de marca/preço → aprovação.
- **Notas:** Dor 4 / Ticket 4 (por pedido B2B recorrente) / Facilidade 4 / Concorrência 5.
- **Regulatório:** nenhum.

### Gaps
- Sem contagem de distribuidores de rolamentos/MRO (CNAEs candidatos: 4669-9/99, 4744-0/01, 4672-9/00). Não achei associação nacional de distribuidores de rolamentos com dados públicos.

## 7. Material de construção / depósitos (lista de materiais por foto, áudio ou planta)

### Takeaway
É o maior mercado endereçável de "lojas tradicionais" com orçamento manual. São 160,6 mil lojas, que recebem listas escritas à mão, áudio do pedreiro e foto de planta.

### Cited Findings
- 160.627 lojas varejistas de material de construção em 2025 (+1,04% vs 2024), segundo a RAIS. O setor movimentou R$ 238,9 bilhões — [Anamaco](https://anamaco.com.br/post/estudo-cenario-varejo-material-construcao-brasil/); [Construnews](https://construnews.com.br/noticias/varejo-de-material-de-construcao-movimenta-economia-em-5-570-municipios)
- Em 2022 eram 152.960 lojas (RAIS) — [Anamaco](https://anamaco.com.br/post/brasil-tem-152-mil-lojas-de-materiais-de-construcao-aponta-levantamento-do-instituto-anamaco/)
- O setor emprega mais de 808 mil trabalhadores formais e é sustentado por pequenas lojas, ainda "avançando em digitalização" — [DINO/iG](https://dino.ig.com.br/2026-06-18/pequenas-lojas-sustentam-setor-de-material-de-construcao.html)
- Há lojas de material de construção em 5.570 municípios (título da reportagem) — [Construnews](https://construnews.com.br/noticias/varejo-de-material-de-construcao-movimenta-economia-em-5-570-municipios)

### Inferences
- **Comprador:** dono de depósito/home center regional (médio porte, 3–20 vendedores). **Usuário final:** pedreiro, mestre de obras, consumidor.
- **Dor:** lista de 20–80 itens com nomes populares ("cano de 50", "massa corrida", "ferro 3/8"). O vendedor converte para SKU, confere estoque e monta o orçamento. Estimo 15–40 min por lista longa (não medido). O cliente faz cotação em 3 lojas, e quem responde primeiro leva.
- **Fluxo de IA:** transcrição do áudio, OCR da lista manuscrita → normalização para SKU do ERP → sugestão de substitutos quando falta estoque → rascunho em PDF/WhatsApp → vendedor revisa margem e frete.
- **Notas:** Dor 5 / Ticket 3 (R$ 500–20 mil por obra) / Facilidade 3 (ERPs variados, dono conservador) / Concorrência 3.
- **Regulatório:** nenhum.

### Gaps
- Atenção: a RAIS conta estabelecimentos com vínculo empregatício. As 160.627 lojas podem não incluir MEIs sem empregados. Não achei % de pedidos via WhatsApp no setor (a Anamaco pode ter isso no estudo completo, que não li).

## 8. Vidraçarias e esquadrias

### Takeaway
Orçamento = medidas (largura × altura) + tipo de vidro/ferragem → cálculo. É altamente padronizável, com ticket médio-alto e cerca de 24 mil empresas.

### Cited Findings
- 23.949 vidraçarias ativas (CNAE principal 4743-1/00, comércio varejista de vidros). A cadeia do vidro (varejo + fabricação) soma 26.383 empresas — [Leadjet – vidraçarias](https://leadjet.com.br/lista-de-vidracarias/)
- Aberturas de vidraçarias: 11.721 em 2020 e 13.650 em 2021, o maior número dos últimos 10 anos — [Sebrae PR – Sebrae em Dados: Vidraçaria](https://sebraepr.com.br/comunidade/artigo/sebrae-em-dados-vidracaria)
- A Abravidro mantém certificação e cadastro de empresas de vidro temperado — [Abravidro](https://abravidro.org.br/certificacao/empresas-vidros-temperados-certificados)

### Inferences
- **Comprador:** vidraçaria (box, janela, guarda-corpo, espelho, fachada pequena).
- **Dor:** o cliente manda foto do vão com medida aproximada ou áudio. O vidraceiro calcula m², espessura, ferragens e kit, e depois precisa visitar para medir. A IA pode gerar um "pré-orçamento" com faixa de preço e agendar a medição.
- **Fluxo de IA:** extrair medidas e tipo (box de correr, janela 4 folhas) da foto/áudio → aplicar a tabela de preço por m² e kit da loja → rascunho com faixa e opções → humano confirma após a medição.
- **Notas:** Dor 4 / Ticket 4 (R$ 800–15 mil) / Facilidade 3 / Concorrência 4.
- **Regulatório:** normas técnicas (ex.: ABNT para guarda-corpo/temperado) influenciam a especificação, mas não bloqueiam o orçamento (não verificado em detalhe).

### Gaps
- Não verifiquei se existe software brasileiro de cálculo de vidraçaria/esquadria com IA ou WhatsApp (há softwares de cálculo de esquadria no mercado, mas não confirmei nomes nesta pesquisa).

## 9. Serralherias (portões, grades, estruturas metálicas)

### Takeaway
Mercado grande (105 mil CNPJs) e muito tradicional. A dor de orçamento é real, mas o dono costuma ser também o operário, o que torna a venda difícil.

### Cited Findings
- 105.640 serralherias e fabricantes de esquadrias de metal ativos (CNAEs 2542-0/00 e 2512-8/00, entre outros). O setor metal-mecânico leve completo soma 182.943 — [Leadjet – serralherias](https://leadjet.com.br/lista-de-serralherias/)

### Inferences
- **Fluxo de IA:** foto e medida do portão/grade → modelo de referência → cálculo de barras/perfis, chapa, motor, pintura → rascunho.
- **Notas:** Dor 4 / Ticket 4 / Facilidade 2 (microempresas, baixa disposição a pagar) / Concorrência 4. Melhor como segunda onda, ou como ferramenta vendida via distribuidor de aço/perfis.

### Gaps
- Distribuição por porte (quantos têm mais de 5 funcionários) não obtida.

## 10. Marmorarias

### Takeaway
Ticket alto (bancadas, escadas, lavatórios), orçamento por medida + escolha de pedra + recortes. Cerca de 19 mil empresas.

### Cited Findings
- 19.339 marmorarias ativas (CNAE 2391-5/03); 22.568 com a cadeia de rochas completa. Edição nov/2026 — [Leadjet – marmorarias](https://leadjet.com.br/lista-de-marmorarias/)
- A Abirochas (Associação Brasileira da Indústria de Rochas Ornamentais) publica documentos técnicos para marmorarias — [Abirochas – DT Marmorarias](https://abirochas.com.br/wp-content/uploads/2020/06/DT-Marmorarias/DTM-05/files/basic-html/page31.html)

### Inferences
- **Fluxo de IA:** foto/croqui da cozinha com medidas → cálculo de m² linear e área, recortes (cuba, cooktop), acabamento de borda, frontão → preço por tipo de pedra (granito, quartzo, mármore) → rascunho com 2–3 opções.
- **Notas:** Dor 4 / Ticket 4 (R$ 2–30 mil) / Facilidade 3 / Concorrência 4.

### Gaps
- Sem dado de volume de orçamentos ou de taxa de conversão do setor.

## 11. Transportadoras e fretes (cotação de frete via WhatsApp); mudanças

### Takeaway
O universo é enorme (mais de 1 milhão de registros RNTRC), mas a maioria é autônomo (TAC). O comprador pagante seria a ETC (empresa) de pequeno e médio porte, que cota frete fracionado ou lotação manualmente. A concorrência de plataformas de frete reduz o atrativo.

### Cited Findings
- 1.049.805 transportadores com RNTRC (ativo, pendente ou suspenso) em dez/2025, 769.253 deles TACs. As ETCs tiveram queda de 16,12% no número de registros no período — [ANTT](https://www.gov.br/antt/pt-br/assuntos/cargas/dadostrc/cargas-dados-estatisticos-2025_antt.pdf)
- Cerca de 620 mil TACs com RNTRC ativo, segundo a ANTT, citada pela CNTA — [CNTA](https://www.cnta.org.br/noticia/transportadores-autonomos-carregaram-204-6-milhoes-de-toneladas-de-cargas-em-2025)
- CNAE 4930-2/01 (carga municipal): 456.440 empresas ativas; 4930-2/02 (intermunicipal/interestadual): 375.716 — [Leadjet – empresas por CNAE](https://leadjet.com.br/empresas-por-cnae/)

### Inferences
- **Fluxo de IA:** mensagem bagunçada ("tenho 3 pallets de 400 kg de Sorocaba pra Goiânia") → extração de origem, destino, peso, cubagem e tipo de carga → aplicação da tabela (NTC, ad valorem, GRIS, pedágio) → rascunho → humano aprova.
- **Notas:** Dor 4 / Ticket 4 / Facilidade 3 / Concorrência 2 (TMS e marketplaces de frete existem, mas não verifiquei nomes ou cobertura nesta pesquisa).
- **Regulatório:** nenhum que bloqueie o orçamento (CIOT e seguros entram na execução, não na cotação).

### Gaps
- Nº absoluto de ETCs ativas não extraído do PDF da ANTT. Não pesquisei mudanças residenciais.

## 12. Autopeças leves e motopeças

### Takeaway
É o maior volume (cerca de 163 mil varejos), com dor claríssima e playbook provado (Partsflow). Por isso mesmo tende a ser o mais disputado, e o ticket é menor.

### Cited Findings
- 144.698 varejos de peças novas, 18.274 de usadas e 10.900 atacados — [Leadjet – autopeças](https://leadjet.com.br/lista-de-empresas-de-autopecas/)
- Resultado em caso de cliente da Partsflow: +34% de vendas em 3 meses (María Soto, Chile). Uma conta com 99,45% de 5.650 chats respondidos em 30 dias — [Partsflow](https://www.partsflow.ai/en)
- Existem soluções brasileiras de IA para autopeças no WhatsApp (demo em vídeo) — [YouTube](https://www.youtube.com/watch?v=Yuy2WVVUrxg)

### Inferences
- **Notas:** Dor 5 / Ticket 2 / Facilidade 4 / Concorrência 2. Motopeças: mesmo fluxo, ticket ainda menor. Só faz sentido se o produto agrícola/pesado já tiver o motor de catálogo pronto.

### Gaps
- Sem contagem de motopeças (CNAE 4541-2/06). Não verifiquei se a Partsflow já tem clientes no Brasil.

## 13. Revendas agropecuárias de insumos (ração, sal mineral, sementes, medicamentos veterinários, defensivos) e casas agropecuárias

### Takeaway
É um vizinho natural do nicho original, com o mesmo cliente (produtor). Mas defensivo agrícola exige receituário agronômico: a IA só pode montar pré-orçamento condicionado e encaminhar ao agrônomo.

### Cited Findings
- 24.464 revendas agropecuárias e distribuidoras de insumos ativas: 4771-7/04 (varejo de medicamentos veterinários) 8.899; 4683-4/00 (atacado de defensivos, adubos e fertilizantes) 8.265; 4623-1/09 (atacado de alimentos para animais) 4.445; 1066-0/00 (fabricação de ração) 2.855. Excluídos atacado de sementes (4623-1/06), de medicamentos veterinários (4644-3/02) e de máquinas agropecuárias (4661-3/00). Edição nov/2026 — [Leadjet – revendas agropecuárias](https://leadjet.com.br/lista-de-revendas-agropecuarias/)
- A Andav teria 2.792 distribuidoras associadas em mais de 800 municípios (fonte secundária) — [AgriConnection](https://agriconnection.com.br/andav-2025/)
- O faturamento da distribuição de insumos foi de R$ 171 bi em 2025 — [Andav](https://andav.com.br/distribuicao-de-insumos-agropecuarios-registra-faturamento-de-r-171-bilhoes-em-2025/) — e de R$ 167 bi em 2024 (+10,6%) — [AgFeed](https://agfeed.com.br/grande-slam-do-agro/andav/receita-do-setor-de-distribuicao-de-insumos-agropecuarios-avanca-106-aponta-andav/)
- **Regulatório:** a venda de qualquer agrotóxico só pode ocorrer com receituário agronômico prescrito por profissional habilitado. Engenheiros agrônomos/florestais emitem com registro e ART (Resolução Confea nº 1.149/2025). Técnicos agrícolas emitem conforme regras estaduais e do CFTA (Lei 13.639/2018; PR e RS autorizam com TRT). Base legal: Lei 7.802/1989, Decreto 4.074/2002, Lei 14.785/2023 — [Agroadvance](https://agroadvance.com.br/blog-receituario-agronomico-art/)

### Inferences
- **Fluxo de IA seguro:** para ração, sal mineral, arame, ferramentas e sementes, orçamento direto. Para defensivos, a IA identifica o problema (foto da praga/lavoura) apenas para **triagem**, sem recomendar produto ou dose. Ela encaminha ao agrônomo da revenda, que emite o receituário, e só então o orçamento sai. Medicamentos veterinários: alguns exigem receita veterinária (não verificado), então convém o mesmo cuidado.
- **Notas:** Dor 3 / Ticket 3 (defensivo e fertilizante têm ticket 5, mas o fluxo é regulado) / Facilidade 3 / Concorrência 4.

### Gaps
- Não confirmei a lista de medicamentos veterinários sujeitos a receita (MAPA) nem a interpretação jurídica de "orçamento" versus "venda" de agrotóxico sem receituário. É preciso consultar advogado ou o MAPA antes de oferecer algo nessa linha.

## 14. Óticas (receita → orçamento de lentes)

### Takeaway
O fluxo é padronizável (receita com grau → combinações de lente) e o mercado tem cerca de 71 mil pontos de venda, 94% micro e pequenas empresas. O ticket é médio, e o setor já é alvo de marketing digital.

### Cited Findings
- O mercado óptico faturou cerca de R$ 28,1 bi em 2025, contra R$ 27 bi em 2024 (Abióptica) — [Abióptica](https://www.abioptica.com.br/abioptica-produz-resumo-executivo-do-mercado-optico-brasileiro-em-2025/)
- Crescimento de 4,15% em 2025; 106,5 milhões de óculos comercializados por ano — [Sebrae PR](https://sebraepr.com.br/comunidade/artigo/mercado-optico-cresce-4,15-em-2025)
- Cerca de 71.226 pontos de venda ópticos, em 100% dos municípios, 94% micro e pequenas empresas (fonte secundária, citando a Abióptica) — [SocialZap](https://socialzap.com.br/mercado-optico-brasileiro-numeros-oportunidades/)

### Inferences
- **Fluxo de IA:** foto da receita → extração de esférico/cilíndrico/eixo/adição/DNP → filtro de lentes viáveis (índice, multifocal) → 3 opções (econômica/intermediária/premium) com tratamentos → atendente aprova.
- **Notas:** Dor 3 / Ticket 3 / Facilidade 4 / Concorrência 3.
- **Regulatório:** a receita tem dado de saúde (LGPD, dado sensível). A exigência de prescrição para lente de grau no Brasil não foi verificada nesta pesquisa.

### Gaps
- Regras do CFM e dos conselhos sobre optometria e prescrição não verificadas.

## 15. Farmácias de manipulação (receita → orçamento)

### Takeaway
É o caso de uso mais "limpo" (foto da receita → orçamento) e de rápido crescimento. Porém o farmacêutico precisa avaliar a prescrição, há restrições de publicidade da ANVISA, e agências e fornecedores já disputam o nicho.

### Cited Findings
- 9.320 farmácias de manipulação em 2025, com faturamento de R$ 13,2 bi e crescimento real de 29,3% em cinco anos (Panorama Setorial Anfarmag 2026, via fonte secundária) — [Otimize Marketing](https://otimizemarketing.com.br/mercado-farmacias-de-manipulacao/)
- "Boa parte das vendas começa com uma foto da prescrição enviada pelo WhatsApp" — [Otimize Marketing](https://otimizemarketing.com.br/mercado-farmacias-de-manipulacao/)
- No fluxo descrito, a cliente manda a foto da receita, o farmacêutico avalia e a farmácia envia o orçamento — [SIVA](https://siva.ia.br/guia/farmacia-de-manipulacao-whatsapp)
- O item 5.14 do anexo da RDC ANVISA 67/2007 proíbe a exposição ao público de produtos manipulados para fins de propaganda. É permitido divulgar a farmácia e o orçamento a partir de receita, mas não fórmulas, nomes fantasia ou promoções de manipulados — [Otimize Marketing](https://otimizemarketing.com.br/mercado-farmacias-de-manipulacao/)

### Inferences
- **Fluxo de IA permitido:** OCR da receita → estruturação (ativos, doses, forma farmacêutica, quantidade) → cálculo de preço pela tabela da farmácia → **farmacêutico valida obrigatoriamente** → envio. A IA não deve sugerir fórmula nem alterar dose.
- **Notas:** Dor 5 / Ticket 2 / Facilidade 4 / Concorrência 2. É bom como produto, mas fica longe do "B2B tradicional esquecido" e tem risco regulatório e de dado sensível (LGPD).

### Gaps
- Ticket médio por fórmula não obtido. O texto da RDC 67/2007 não foi lido na fonte primária.

## 16. Outros nichos avaliados (gráficas, climatização, madeireiras, eletrodomésticos/celular, uniformes, irrigação)

### Takeaway
Gráficas e climatização são viáveis, mas medianos. Madeireiras são uma aposta "fora da caixa" interessante. Peças de eletrodomésticos/celular e uniformes têm ticket baixo ou faltam dados. Irrigação (pivô) tem ticket altíssimo, mas uma base pequena e concentrada.

### Cited Findings
- **Gráficas:** 15.691 empresas gráficas e 175.509 empregos diretos (Abigraf) — [Terra](https://www.terra.com.br/noticias/mercado-grafico-cresce-e-impulsiona-negocios,4c77a285501248de8e4c03f8264775bam0ly9nd9.html); [Graphprint](https://www.graphprint.com.br/noticias/view/8019/industria-grafica-brasileira-cresce-45). A Abigraf publica boletim trimestral e anuário — [Abigraf](https://abigraf.org.br/produtos-e-servicos/anuario-brasileiro-da-industria-grafica/)
- **Climatização:** 99.997 empresas de ar-condicionado e climatização ativas (CNAE 4322-3/02, instalação e manutenção) — [Leadjet – ar-condicionado](https://leadjet.com.br/lista-de-empresas-de-ar-condicionado/)
- **Madeireiras:** 22.615 CNPJs ativos (dado do título da página, não aberta) — [Leadjet – madeireiras](https://leadjet.com.br/lista-de-madeireiras/)
- **Cooperativas agrícolas:** 21.742 "ativas" segundo a Leadjet. O número parece inflado frente ao conceito usual de cooperativa agro (a base provavelmente inclui associações ou CNAEs amplos), então tratar com ceticismo — [Leadjet – cooperativas](https://leadjet.com.br/lista-de-cooperativas-agricolas/)

### Inferences
- **Gráficas / comunicação visual:** briefing bagunçado (arte, tamanho, material, acabamento, quantidade) → especificação → tabela. Dor 4 / Ticket 2 / Facilidade 3 / Concorrência 3 (web-to-print e calculadoras online já existem).
- **Climatização/refrigeração:** foto do ambiente ou da etiqueta do equipamento → BTU, kit de instalação, peça compatível (compressor, placa). Para câmaras frias, o ticket é alto, mas o projeto é de engenharia. Dor 3 / Ticket 3 / Facilidade 3 / Concorrência 3.
- **Madeireiras:** projeto ou foto de telhado/estrutura → romaneio (vigas, caibros, ripas, cubagem) → orçamento. É muito tradicional e ignorada pelo marketing digital. Dor 4 / Ticket 3 / Facilidade 2 / Concorrência 5. A madeira nativa exige DOF/Ibama, um ponto de atenção na venda, não no orçamento (não verificado nesta pesquisa).
- **Peças de eletrodomésticos/celular:** ticket baixo, comprador pulverizado. Não recomendo.
- **Uniformes/confecção sob medida:** briefing + grade de tamanhos → orçamento. Não obtive dados de tamanho. Prioridade baixa.
- **Irrigação/pivô central e implementos:** ticket altíssimo, mas poucos revendedores (concessionárias de marca). Melhor tratar como extensão do produto agrícola original do que como nicho separado.

### Gaps
- Sem contagem confiável para irrigação, uniformes, peças de eletrodoméstico/celular e comunicação visual (separada de gráficas). Sem dados de WTP específicos. Associações a consultar para validar: Abrava (climatização), Sobratema (linha amarela), Abimaq/CSMIA (máquinas agrícolas), Abrafati (tintas), Sindipeças/Sincopeças (anuário de autopeças com frota de pesados).
