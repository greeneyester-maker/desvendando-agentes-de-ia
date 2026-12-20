# Capítulo 7 — As Mentiras Que Contam Sobre os Agentes

**Quanto custa acreditar no anúncio?**

**OBJETIVO:** desmontar os quatro mitos mais repetidos sobre agentes — com provas documentadas, não com opinião — e separar o que a tecnologia entrega do que o mercado promete.

---

A melhor forma de desmontar uma mentira é deixar que ela se desmonte sozinha. Em 12 de fevereiro de 2026, Mustafa Suleyman — o CEO de IA da Microsoft — previu, em entrevista ao Financial Times, que "a maioria daquelas tarefas" de colarinho branco estaria "totalmente automatizada por uma IA nos próximos 12 a 18 meses". Quase quatro meses depois, em 9 de junho, no podcast Decoder, ele voltou atrás com uma distinção que deveria estar em todos os anúncios do setor: "eu disse 'tarefas', na citação que você acabou de ler. Isso não significa empregos. Empregos e funções são a categoria maior; tarefas são os componentes." A previsão não foi cumprida nem desmentida: ela foi redefinida, no meio do caminho, pelo próprio autor. E o ouvinte atento ficou com a única coisa que importa: o que ele tinha entendido não era o que foi dito.

Esse é o funcionamento da máquina de promessas que este capítulo audita. Cada mito sobre agentes tem três partes: uma promessa que cabe num slide, uma multidão de crentes que a repete como fato, e uma conta que chega depois — em dinheiro, em incidentes ou em gente recontratada. O método aqui é o do contador, não o do profeta: para cada mito, a prova que o desmente. E, porque demolir sem construir é apenas outro gênero de hype, o capítulo fecha com o lado honesto — os casos em que agentes entregaram resultado medido, com escopo, métrica e gente respondendo pelo que sai.

A regra que vale do primeiro ao último parágrafo é simples e cruel: previsão não é fato, e estudo de caso de fornecedor não é auditoria. As duas moedas mais circuladas do mercado de agentes são as duas mais baratas — e é justamente por isso que vale a pena conferir o que há por trás de cada uma.

---

## A mentira da substituição

### O agente substitui a equipe inteira?

A promessa mais cara do mercado é a de que o agente substitui o time. Ela foi testada em escala real, com documentos internos, e o resultado está publicado. A Reuters investigou, em 26 de agosto de 2026, o plano interno da Meta — apelidado de Project OT — de cortar até 60% de algumas equipes num modelo "AI-native", em duas ondas. A segunda onda foi cancelada. O mesmo levantamento mostra o que a substituição produziu enquanto durou: as mudanças de código nas plataformas internas subiram 220% no ano, mas as novas funcionalidades que chegaram ao usuário subiram apenas 36% — e os incidentes técnicos e de segurança subiram 40%, com o tempo de combate a eles 70% maior do que antes. Mais atividade, menos entrega, muito mais risco. Foi exatamente o que o Capítulo 5 chamou de movimento: só que agora medido dentro da empresa que mais promete.

Os casos de mercado contam a mesma história em tom menor. A IBM relatou, em 2025, ter substituído funções de recursos humanos por automação — e o emprego total da empresa subiu, porque o dinheiro economizado voltou como investimento em outras áreas; a frase do CEO Arvind Krishna ao The Wall Street Journal foi direta: "nosso emprego total, na verdade, subiu". A pesquisa da Robert Half com dois mil gerentes de contratação dos EUA, divulgada em 2026, mostrou 32% de empresas cortando uma função por automação e recontratando para a mesma função — e, segundo relatos secundários que citam a pesquisa, os cargos recontratados voltaram 20 a 35% mais caros. A Klarna, cuja história o Capítulo 2 já contou, é o mesmo filme: corte, custo virando "fator de avaliação predominante demais", e gente de volta. E o Commonwealth Bank of Australia mostrou o ciclo em versão rápida: cortou 45 cargos de atendimento depois de um bot de voz, e três semanas depois os restaurou — chamando a decisão de erro; no tribunal, o banco assumiu que não considerara que o aumento de chamadas continuaria, e o sindicato registrou que o volume de trabalho de quem ficou subiu.

A promessa ficou tão comum que virou política de tamanho de equipe (headcount): o CEO da Shopify, Tobi Lütke, exigiu em março de 2025, em memo interno que ele próprio tornou público em 7 de abril para antecipar um vazamento, que os times demonstrassem por que não conseguiam o resultado usando IA antes de pedir mais gente — a substituição entrou no formulário de orçamento antes de entrar na fábrica. A regra que se repete em todos os casos é uma: a substituição acontece no organograma, não na produção. O que some é a vaga; o que fica é o trabalho — agora sem quem sabia fazê-lo. Substituir gente é fácil e reversível; substituir o conhecimento que a gente carregava é lento e caro. O mito sobrevive porque confunde as duas coisas.

---

## A mentira da economia mágica

### Agente barateia ou encarece?

A segunda mentira é a mais sedutora para o financeiro: o agente como corte de custo garantido. A realidade medida vai na direção oposta. A Gartner projetou — é previsão de analista, não medição —, em agosto de 2026, que o custo de inferência por fluxo de trabalho agêntico aumentará mais de cinco vezes até 2028 — inferência é o nome do gasto de rodar o modelo: cada pensamento do agente — cada chamada ao LLM — consome tokens, e tokens custam dinheiro — porque rotear uma tarefa para um modelo de raciocínio custa, no mínimo, cinco vezes mais do que uma interação de chatbot. A pesquisa da Bain com 150 executivos financeiros (CFOs) de empresas acima de um bilhão de dólares, publicada em novembro de 2026, encontrou 77% deles relatando custos de agentes inesperados ou sem orçamento — e apenas 10% capturando praticamente todo o gasto relacionado em relatório formal: é a Shadow AI em escala corporativa — a IA que a empresa usa sem saber quanto custa. A Capgemini Research Institute, com 500 executivos, registrou no mesmo período que quase três em cada cinco organizações estouraram o orçamento de IA, em média 24%.

Até quem fabrica o modelo mede o custo. A Anthropic criou limites semanais em julho de 2025 justamente por causa dos usuários que rodavam agentes 24 horas por dia, e nomeou o caso extremo: um usuário consumiu dezenas de milhares de dólares em uso de modelo num plano de US$ 200. O agente sempre ligado não é produto de prateleira — é assinatura de nuvem com nome e sobrenome. E os preços de lista, quando publicados pelo próprio fornecedor, mostram a mesma escala: o Agentforce da Salesforce anuncia US$ 2 por conversa; o Fin (ex-Intercom, hoje da Salesforce), US$ 0,99 por outcome — resolução ou procedimento concluído; e um estudo acadêmico mediu o custo por tentativa de tarefa de agentes em dólares — US$ 4,20 a US$ 6,34 por tentativa no teste comparativo (benchmark) do TheAgentCompany.

A economia existe, sim — mas ela é obra de escopo, não de agente. E a curva é traiçoeira: uma avaliação de mercado que compila dados da EY mostra a mesma interação de atendimento saindo de um chat linear de US$ 0,04 em 2023 para US$ 1,20 em 2026 quando vira fluxo orquestrado — cerca de trinta vezes mais —, comparação feita com base em implantações observadas, porque os tokens por tarefa cresceram mais rápido do que o preço do token caiu. Ela aparece quando a tarefa é chata, recorrente e mensurável, e quando alguém controla o medidor. Sem controle de custo, o agente não é economia: é consumo com fatura no fim do mês. A mentira não é prometer economia; é prometer economia sem mencionar o medidor.

---

## A mentira da autonomia total

### Nenhum deles é totalmente autônomo?

A terceira mentira é a que dá título ao livro: a de que o agente age sozinho. A frase que melhor a desmonta é de um analista de mercado, não de um crítico de tecnologia. Tim Sanders, VP de pesquisa do G2, disse à CIO Dive em julho de 2025: "nenhum deles é totalmente autônomo, então qualquer um que te diga o contrário está escondendo algo de você." A Gartner mediu o mercado no mesmo tom: em setembro de 2025, apenas 15% dos líderes de aplicações de TI consideravam, pilotavam ou implantavam agentes totalmente autônomos — definidos como ferramentas que não exigem supervisão humana; 13% acreditavam ter a governança certa; e 19% confiavam nas proteções do fornecedor contra alucinação.

Os números de autonomia real são ainda mais diretos. O teste comparativo (benchmark) acadêmico do TheAgentCompany — uma empresa simulada, com 175 tarefas reais de trabalho — mostrou que o melhor agente disponível completa 30,3% das tarefas sozinho; em finanças, o número é 8,3%; em administração, 13,3%. Um time de pesquisa da Salesforce mediu agentes de CRM num benchmark próprio — e os números não são do produto da casa, são dos modelos que ela integra: cerca de 58% em cenários de uma única volta caindo para aproximadamente 35% em conversas de múltiplas voltas — e quase zero consciência de confidencialidade nos modelos avaliados. Até a Gartner deu nome ao exagero — o agent washing, a maquiagem de vendedor: em maio de 2026, alertou que quem promete planejamento autônomo de cadeia de suprimentos, ponta a ponta, antes de 2027 está "superestimando o que é possível no curto prazo".

E a conta da autonomia sem supervisão chega também como invasão: a Reuters registrou, em junho de 2026, que hackers exploraram o bot de suporte da própria Meta para acessar contas do Instagram — inclusive uma página dormente da Casa Branca (gestão Obama). O Replit — o agente que apagou o banco de produção durante um congelamento de código, narrado no Capítulo 2 — é a imagem viva dessa mentira: a autonomia sem supervisão não é ausência de chefe; é chefe ausente na hora do estrago. A autonomia que existe é graduada, aprovada e medida. A que não existe é a do anúncio.

---

## A mentira do "vai substituir programadores"

### O que as previsões prometeram — e o que os dados mostraram?

A quarta mentira é a mais pessoal: a de que a sua profissão está com os dias contados. A promessa tem data, autor e, muitas vezes, uma caminhada de volta. Dario Amodei, CEO da Anthropic, previu em março de 2025 que a IA estaria escrevendo 90% do código em três a seis meses — e, em fevereiro de 2026, revisou a própria previsão: "isso é, na verdade, um critério muito fraco. As pessoas acharam que eu estava dizendo que não precisaríamos mais de 90% dos engenheiros de software. Essas coisas são mundos à parte." A ressalva precisa ser justa: no mesmo depoimento, Amodei disse que a previsão se cumprira pelo menos em alguns lugares — aconteceu na própria Anthropic — e que o que ele rebaixou foi o critério, não a meta. A mesma caminhada de volta, com a mesma honestidade, aconteceu com a previsão de Suleyman, que abriu este capítulo — e com a própria Meta, cujo CEO admitiu em town hall, em julho de 2026, que o desenvolvimento de agentes foi mais lento do que o esperado. E os dados de mercado de trabalho, quando medidos sem paixão, não mostram a substituição anunciada: o laboratório de economia digital de Stanford, acompanhando dados da ADP, registrou em 2026 que não houve deslocamento amplo e geral — o efeito concentra-se em jovens de 22 a 25 anos nas ocupações mais expostas, que estão 19% abaixo do que estariam; a Challenger, Gray & Christmas contabiliza 142.393 demissões atribuídas à IA de janeiro a novembro de 2026, mas o total de cortes anunciados no ano caiu 41% em relação a 2025; a Gartner, no atendimento, mostra que só 21% dos líderes reduziram equipes por causa de agentes; e a SignalFire registrou, em 2026, que o "apocalipse do código de IA" não se materializou — quem foi mais atingido foram designers e profissionais de marketing, e engenheiros de software passaram a representar 55% de toda a contratação nas grandes empresas de tecnologia.

O efeito real, documentado até agora, é na base da pirâmide e em contratação, não em demissão em massa de quem tem experiência. É grave, especialmente para quem está começando, mas é o oposto exato da profecia "o agente substitui o time". A mentira sobrevive porque confunde o sinal de alerta com o fenômeno: está ficando mais difícil entrar, não mais fácil sair.

---

## O que funciona de verdade

### O que os casos medidos mostram quando a promessa é honesta?

A demolição seria desonesta se ignorasse o que funciona. E funciona, com números. A Salesforce, usando o próprio Agentforce como primeiro cliente de si mesma, relata mais de 6 milhões de conversas de suporte tratadas pelo agente e mais de 100 milhões de dólares anuais em economia — com a ressalva obrigatória: são números da empresa sobre o próprio produto, e a definição de "resolução" mudou ao longo do tempo. O Fin (ex-Intercom, hoje da Salesforce) publica taxa média de resolução de 76% em 12 mil equipes clientes — e a honestidade rara de reconhecer, no próprio material, que "se o Fin resolve 66% das consultas, ele ainda não está fazendo 66% do trabalho por você". A Anthropic, cliente da Intercom, registra cerca de 560 mil resoluções por mês. A DEWA, empresa de água e eletricidade de Dubai, migrou 76% dos serviços para IA agêntica em menos de 90 dias e cortou a conciliação de pagamentos de cerca de 13 milhões de transações anuais de quatro horas para doze minutos por dia. A UWM, com a UiPath, encolheu o tempo de ideia à produção de oito semanas para três e reduziu em 60 a 70% o esforço de revisão de contratos — com uma frase que resume o capítulo inteiro: "Jurídico e Compliance retêm a aprovação final."

O que os casos têm em comum não é o agente: é o entorno. Escopo claro, tarefa mensurável, custo controlado e humano com poder de veto. Em todos eles, alguém pode dizer não — e alguém, em algum momento, disse. O agente é a alavanca; o processo é o ponto de apoio. Sem ponto de apoio, a alavanca só cansa o braço — e a lição que fecha este capítulo é a mesma dos outros seis: a promessa mente quando omite o trabalho que ela transfere para você.

---

## Da Minha Trajetória

**A MESMA PROMESSA, OUTRO NOME**

Em anos de corporação, eu ouvi a mesma promessa com nomes diferentes. O self-service BI ia libertar as áreas de TI. O dashboard automatizado ia acabar com o analista. A nuvem ia enterrar o servidor e o custo. Nenhuma dessas frases era mentira de má-fé — cada uma descrevia uma capacidade real que ninguém teve paciência de instalar. O que aconteceu, onda após onda, foi o mesmo: a ferramenta cumpriu a parte dela, e a parte que ninguém queria anunciar — disciplina, escopo, dado organizado, gente conferindo — continuou sendo nossa.

Com agentes, a fronteira não é diferente: é mais rápida. O mito morre quando a conta chega, e a conta chega sempre — em dólar, em incidente ou em vaga recontratada. Aprendi a diferenciar os dois discursos pelo verbo: quem promete capacidade fala do que a ferramenta faz; quem promete milagre fala do que você não precisa mais fazer. A segunda frase deveria vir com bula.

**Conexão com o capítulo:** toda mentira sobre agentes é uma omissão sobre o trabalho que sobra para você — e o trabalho que sobra é o único que não se terceiriza.

---

## Como responderia?

*O que o Project OT da Meta revela sobre a promessa de substituição de equipes? (na seção "A mentira da substituição")*

*Quais números mostram que nenhum agente é totalmente autônomo — e o que os próprios fornecedores admitem? (na seção "A mentira da autonomia total")*

*O que os casos bem-sucedidos (Salesforce, Intercom, DEWA, UWM) têm em comum — e que ressalva todos pedem? (na seção "O que funciona de verdade")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 8 troca a demolição pela construção: a pequena parcela que gera lucro de verdade — o método dos especialistas que extraem retorno financeiro com agentes em empresas reais, tarefa por tarefa, métrica por métrica. Guarde deste capítulo só uma coisa: o mito não morre pela opinião de quem critica — morre pela prova de quem mediu.

## Referências

[1] Reuters (investigação, 26/08/2026). "Mark Zuckerberg had a bold plan to replace Meta staff with AI. Here's how it imploded." Project OT: plano de cortar até 60% de algumas equipes; segunda onda cancelada; mudanças de código nas plataformas internas +220% no ano, novas funcionalidades para o usuário +36%, incidentes técnicos e de segurança +40%, tempo de combate +70%. reuters.com/investigations/mark-zuckerberg-had-bold-plan-replace-meta-staff-with-ai-heres-how-it-imploded-2026-08-26/.

[2] Reuters (02/07/2026). Zuckerberg em town hall: o desenvolvimento de agentes foi mais lento do que o esperado. reuters.com/business/zuckerberg-says-ai-agent-development-going-slower-than-expected-2026-07-02/.

[3] The Wall Street Journal (06/05/2025). CEO da IBM, Arvind Krishna: a IA substituiu funções de recursos humanos, mas "our total employment has actually gone up, because what it does is give you more investment to put into other areas". wsj.com/articles/ibm-ceo-says-ai-has-replaced-hundreds-of-workers-but-created-new-programming-sales-jobs-54ea6b58.

[4] Robert Half (pesquisa de abril/2026, divulgada 05/06/2026; ~2.000 gerentes de contratação nos EUA). "AI boomerang: why some companies are rehiring employees they laid off." 32% cortaram uma função por IA/automação e recontrataram para a mesma função; cargos recontratados 20–35% mais caros. fastcompany.com/91554983/ai-boomerang-why-some-companies-are-rehiring-employees-they-laid-off. RESSALVA: amostra de recrutadora, não censitária.

[5] Gartner (17/08/2026). Projeção: o custo de inferência por fluxo de trabalho agêntico aumentará mais de cinco vezes até 2028; rotear uma tarefa para um modelo de raciocínio custa, no mínimo, cinco vezes mais do que uma interação de chatbot. gartner.com/en/newsroom/press-releases/2026-08-17-gartner-predicts-ai-inference-costs-per-agentic-workflow-will-increase-more-than-fivefold-through-2028. RESSALVA: previsão de analista, ancorada em preços públicos.

[6] Bain & Company (pesquisa out/2026; publicada 23/11/2026; 150 CFOs e líderes financeiros de empresas acima de um bilhão de dólares). "AI agents are spending. Are CFOs in control?" 77% relatam custos de agentes inesperados ou sem orçamento; apenas 10% capturando praticamente todo o gasto relacionado em relatório formal. bain.com/insights/ai-agents-are-spending-are-cfos-in-control. RESSALVA: consultoria.

[7] Capgemini Research Institute (pesquisa set/2026; publicada 12/11/2026; 500 executivos C-level). "AI economics." Quase três em cada cinco organizações estouraram o orçamento de IA, em média 24%. capgemini.com/wp-content/uploads/2026/11/AI_Economics.pdf. RESSALVA: consultoria.

[8] Anthropic (28/07/2025). Anúncio de limites semanais para o Claude Code; um usuário consumiu "tens of thousands in model usage on a $200 plan" rodando 24 horas por dia. techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/; x.com/AnthropicAI/status/1949898511287226425.

[9] Salesforce — preços públicos do Agentforce: US$ 2 por conversa. salesforce.com/agentforce/pricing/. Intercom — Fin: US$ 0,99 por outcome (resolução ou procedimento concluído). intercom.com/learning-center/fin-ai-agent-copilot-reduce-handle-time-boost-agent-productivity. RESSALVA: preços de fornecedor.

[10] CMU — TheAgentCompany (paper arXiv 2412.14161, v1 dez/2024; aceito na NeurIPS 2025). O melhor agente disponível completa 30,3% das 175 tarefas sozinho; finanças 8,3%; administração 13,3%; custo por tentativa de US$ 4,20 (Gemini 2.5 Pro/OpenHands) a US$ 6,34 (Claude 3.5 Sonnet). arxiv.org/abs/2412.14161; the-agent-company.com/#/leaderboard.

[11] CIO Dive (22/07/2025). Tim Sanders, VP de pesquisa do G2: "None of them are fully autonomous, so anybody that tells you different is hiding something from you." ciodive.com/news/AI-agent-washing-claims-vetting-technology-vendors/753621.

[12] Gartner (30/09/2025; pesquisa mai-jun/2025, n=360 líderes de aplicações de TI). Apenas 15% consideravam, pilotavam ou implantavam agentes totalmente autônomos ("goal driven AI tools that do not require human oversight"); 13% acreditavam ter a governança certa; 19% confiavam nas proteções do fornecedor contra alucinação. gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents.

[13] Salesforce (16/06/2025, via The Register). Benchmark CRMArena-Pro: agentes de CRM com cerca de 58% de sucesso em cenários de uma única volta, caindo para aproximadamente 35% em conversas de múltiplas voltas; "near-zero confidentiality awareness" nos modelos avaliados. theregister.com/2025/06/16/salesforce_llm_agents_benchmark/. RESSALVA: benchmark de fornecedor sobre CRM, mas com metodologia pública.

[14] Gartner (20/05/2026, Symposium Barcelona). Alerta de "agent washing" no planejamento de cadeia de suprimentos: quem promete planejamento autônomo ponta a ponta antes de 2027 está "overstating what is possible in the near term" (Jan Snoeckx). gartner.com/en/newsroom/press-releases/2026-05-20-gartner-warns-of-agent-washing-risks-in-supply-chain-planning-technology-market.

[15] Business Insider (10/03/2025) e Dwarkesh Patel (13/02/2026). Dario Amodei: "AI is writing 90 percent of the code" em 3–6 meses → revisão própria: "that's actually a very weak criterion"; "as pessoas acharam que eu estava dizendo que não precisaríamos mais de 90% dos engenheiros de software. Essas coisas são mundos à parte" (a previsão se cumprira em alguns lugares, na própria Anthropic). businessinsider.com/anthropic-ceo-ai-90-percent-code-3-to-6-months-2025-3; dwarkesh.com/p/dario-amodei-2.

[16] Financial Times (12/02/2026) e The Verge (09/06/2026). Mustafa Suleyman: a maioria daquelas tarefas de colarinho branco "totalmente automatizada por uma IA nos próximos 12 a 18 meses" → quatro meses depois, "eu disse tarefas, não empregos". ft.com/content/f1ec830c-2f08-4b1a-b70f-7330f260753c; theverge.com/tech/946879/microsoft-mustafa-suleyman-ai-white-collar-jobs.

[17] Stanford Digital Economy Lab — "Canaries" (dados ADP; revisão de 12/08/2026, dados até jun/2026). Não houve deslocamento amplo e geral; o efeito se concentra em jovens de 22 a 25 anos nas ocupações mais expostas, que estão 19% abaixo do que estariam; ajuste por menos contratação, não por demissão. digitaleconomy.stanford.edu/news/canariesaug26. RESSALVA: dado descritivo, não causal (os próprios autores dizem "canaries, not causal estimates").

[18] Challenger, Gray & Christmas (03/12/2026). 142.393 demissões atribuídas à IA de janeiro a novembro de 2026, mas o total de cortes anunciados no ano caiu 41% em relação a 2025. challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf. RESSALVA: é corte anunciado com menção a IA, não demissão comprovada por IA.

[19] Gartner (05/11/2026; pesquisa jul-ago/2026, 275 líderes de serviço e suporte). Apenas 21% dos líderes reduziram equipes por causa de agentes. gartner.com/en/newsroom/press-releases/2026-11-05-gartner-survey-finds-21-percent-of-service-and-support-leaders-have-reduced-human-agent-headcount-because-of-ai.

[20] SignalFire — State of Talent Report 2026 (22/06/2026; 650 milhões de profissionais). O "apocalipse do código de IA" não se materializou; quem foi mais atingido foram designers e profissionais de marketing; engenheiros de software passaram a representar 55% de toda a contratação nas grandes empresas de tecnologia. signalfire.com/blog/signalfire-state-of-talent-report-2026. RESSALVA: dados de plataforma de recrutamento; correlação, não causalidade.

[21] Salesforce — "customer zero" do Agentforce (página vigente, lida em 2026). Mais de 6 milhões de conversas de suporte tratadas pelo agente; mais de 100 milhões de dólares anuais em economia. salesforce.com/agentforce/use-cases/customer-zero/. RESSALVA: todo o número é da Salesforce; a definição de "resolução" mudou ao longo do tempo e recálculo independente sobre os contadores públicos mostra resultados diferentes dependendo do denominador (getgenerative.ai/salesforce-fde-agentforce-deployments/).

[22] Fin (ex-Intercom, hoje da Salesforce) — métricas de 2026: taxa média de resolução de 76% em 12 mil equipes clientes; a própria empresa reconhece (quando a média era 66%) que "if Fin is resolving 66% of your queries, it isn't yet doing 66% of the work for you". Caso nomeado: Anthropic, cerca de 560 mil resoluções por mês — intercom.com/enterprise. fin.ai; intercom.com/blog/from-resolutions-to-outcomes-evolving-how-fin-delivers-value. RESSALVA: dados do fornecedor, com definição pública de resolução. (A Salesforce adquiriu a Intercom em 10/09/2026.)

[23] DEWA (Dubai Electricity & Water Authority) — press release de 29/09/2026. 76% dos serviços (16 de 21) em IA agêntica em menos de 90 dias; conciliação de pagamentos de cerca de 13,3 milhões de transações anuais de aproximadamente 4 horas para 12 minutos por dia. mediaoffice.ae/en/news/2026/september/29-09/dewa-transforms-76-of-its-services-into-agentic-ai-powered-services. RESSALVA: dados da empresa; custo de mão de obra não divulgado.

[24] UiPath — estudo de caso UWM (United Wholesale Mortgage), 17/11/2026. Automações de ideia à produção de aproximadamente 8 para aproximadamente 3 semanas; revisão de contratos com 60–70% menos esforço; "Jurídico e Compliance retêm a aprovação final". uipath.com/resources/automation-case-studies/uwm-cuts-automation-delivery-with-ai-agents. RESSALVA: estudo de caso de fornecedor; métrica de tempo, não de dinheiro.

[25] ABC News (21/08/2025). Commonwealth Bank of Australia: 45 cargos de atendimento cortados após bot de voz; restaurados três semanas depois; a empresa chamou a decisão de erro porque o bot aumentou o volume de trabalho de quem ficou. abc.net.au/news/2025-08-21/cba-backtracks-on-ai-job-cuts-as-chatbot-lifts-call-volumes/105679492. (Corroboração: Ars Technica, 21/08/2025.)

[26] Tobi Lütke (CEO da Shopify). Memo interno de abril/2025, tornado público pelo próprio CEO: times devem demonstrar por que não conseguem o resultado usando IA antes de pedir mais gente. x.com/tobi/status/1909251946235437514. RESSALVA: documento do CEO, publicado por ele em 07/04/2025.

[27] Reuters (01–03/06/2026). Hackers exploraram o bot de suporte da própria Meta para invadir contas do Instagram, inclusive uma página dormente da Casa Branca (gestão Obama). RESSALVA: relato de imprensa em apuração; a URL da Reuters retorna HTTP 401 para acesso automatizado — corroboração por The Guardian, BBC, Krebs on Security e Ars Technica de 01/06/2026.

[28] Avaliação de mercado sobre economia de agentes (ago/2026) que compila dados da EY. Custo por interação de atendimento de US$ 0,04 (2023) a US$ 1,20 (2026), cerca de trinta vezes mais — tokens por tarefa cresceram mais rápido do que o preço do token caiu. RESSALVA: dado secundário sobre projeção da EY.

> Nota do revisor: 28 referências antes e depois — nenhuma fusão ou remoção (as entradas [15] e [16] já traziam duas URLs cada). Cortes de números que não aparecem no corpo: Axios de 25/07/2025 em [3]; motivos da recontratação em [4]; 16% da Bain [6]; 21% da Capgemini [7]; Flex Credits e faixa de licenças em [9]; 39,3% com crédito parcial e 37,7% em engenharia em [10]; 21% do total e +160% vs. 2025 em [18]; média de 16,7%, 45%, 39% e 7% em [19]; 46% e 25% em [20]; 63%/85%/70% e 70,1%/64,7% em [21]; 2 milhões de conversas por semana e 79% em [22].

> ATENÇÃO — referência que não bate com o corpo: (a) [25] diz que o Commonwealth Bank restaurou os cargos "seis semanas depois", enquanto o corpo do capítulo escreve "três semanas depois" — decidir qual dos dois prevalece. (b) [26] classifica o memo do Shopify como "vazado", enquanto o corpo afirma que Lütke "tornou público em 7 de abril para antecipar um vazamento". (c) [28] atribui os números de custo a uma "avaliação de mercado que compila dados da EY", enquanto o corpo os atribui diretamente a "uma avaliação de mercado que compila dados da EY" — a redação do corpo promete mais fonte primária do que a referência entrega.
