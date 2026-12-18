# Capítulo 8 — A Pequena Parcela Que Gera Lucro de Verdade

**O que a pequena parcela faz diferente?**

**OBJETIVO:** ver o método de quem realmente extrai retorno financeiro com agentes — e entender por que o método, não a ferramenta, separa lucro de propaganda.

---

O estudo que melhor descreve a pequena parcela não foi feito por consultoria, nem por fornecedor: foi feito por pesquisadores de Berkeley, IBM e Stanford, que ouviram 306 praticantes e entrevistaram 20 casos de agentes em produção. O número que saiu dali deveria estar na parede de quem compra agente — e está na próxima seção. Os especialistas não constroem agentes maiores: constroem agentes menores e mais verificáveis. A autonomia, para eles, é uma régua com número, não um discurso.

A parcela é pequena — e o Capítulo 7 já mediu o deserto em outras moedas: previsão que não se cumpre, fornecedor que não audita, custo que ninguém somou. Mas o deserto não está vazio. Há uma faixa de empresas, times e pessoas que faz agente gerar retorno medido — e o que elas têm em comum não é o modelo que usam, é o método. O Capítulo 7 desmontou as mentiras e já mostrou casos que funcionam — quase todos de fornecedor falando do próprio produto; este capítulo descreve o que faz, em silêncio, quem não precisa deles: os casos com grupo de controle e gente com nome.

A tese deste capítulo é simples e verificável em cada caso: o lucro de verdade vem de cinco requisitos — autonomia limitada, métrica com grupo de controle, dados curados por quem entende do processo, integração real e simplicidade técnica. Nenhum dos cinco é sobre modelo. Todos os cinco são sobre trabalho.

---

## O tamanho da parcela

### Que fatia do mercado gera valor de verdade?

A primeira coisa a dizer sobre a parcela é o tamanho, e a segunda é a fonte. A pesquisa da BCG com mil executivos, divulgada em outubro de 2024, mostrou que só 26% das empresas tinham as capacidades para escalar valor com IA, sendo 4% na dianteira — e a mesma consultoria, um ano depois, com 1.250 executivos, registrou 5% na dianteira gerando valor em escala (com a categoria seguinte agora em 35%), e 60% sem valor material algum. A Gartner, pela mesma época, projetou o cancelamento de 40% dos projetos agênticos até 2027 e estimou que apenas cerca de 130 dos milhares de fornecedores "agênticos" são reais. A RAND, por fim, registrou o fracasso de mais de 80% dos projetos de IA — número que a própria organização atribui a "algumas estimativas". A régua, portanto, precisa de cuidado: são números de consultoria e estimativas citadas, não censo.

Vale dizer de onde vem cada número, porque a régua muda de tamanho conforme quem a segura: a BCG é consultoria e vende transformação; a Gartner é analista e vende previsão; a RAND fez o trabalho mais modesto — 65 entrevistas, sem amostra probabilística — e é a única que atribui a famosa estatística de 80% a "algumas estimativas", não a si mesma. Nenhuma das três é censo. O que as três têm em comum é a direção: um funil largo na entrada, um gargalo estreito na saída. A proporção honesta é a de um funil largo e um gargalo estreito: quase todo mundo experimenta, uma minoria integra, uma fração diminuta mede. E a fração que mede é a única que sabe dizer, em número, o que o agente trouxe. A pequena parcela vive nessa fração — e o que a separa não é o orçamento, é o método. Quem mede, passa; quem não mede, cancela — é a diferença entre estratégia e hype. O Capítulo 5 mostrou o outro lado do funil, a grande massa confundindo movimento com produtividade; este capítulo mostra a minoria que não confunde.

---

## O método: agentes menores, gente no meio

### O que os especialistas fazem diferente?

A primeira surpresa do método é o tamanho. O estudo de Berkeley, IBM e Stanford — com 306 questionários de praticantes, 86 deles com agentes em produção ou piloto, e 20 casos entrevistados — mostra um retrato quase oposto ao anúncio: 68% dos agentes em produção executam no máximo 10 passos antes de exigir intervenção humana; 70% usam modelos de prateleira sem ajuste de pesos (sem fine-tuning, no jargão); 79% dependem de construção manual de instruções (prompt); 85% dos 20 casos entrevistados (17 de 20) optaram por implementação própria em vez de frameworks de terceiros — na pesquisa, 61% declararam usar algum framework; e 92,5% dos agentes implantados servem a usuários humanos — 52% internos, 40% externos. A motivação número um, declarada por 73%, é produtividade, não autonomia.

A segunda surpresa é a simplicidade. O guia prático de construção de agentes da OpenAI, publicado em abril de 2025, recomenda começar com um agente único e evoluir para multiagentes apenas quando a complexidade exigir; a Microsoft, no mesmo sentido, manda usar "o nível mais baixo de complexidade que atenda aos requisitos de forma confiável". Dex Horthy, da HumanLayer, convergiu a prática numa frase que virou referência do setor: os bons agentes não seguem o padrão do "aqui está seu prompt, aqui está um saco de ferramentas, itere até acertar" — são, na maior parte, software comum. A Universidade de Berkeley, por sua vez, mostrou por que a simplicidade vence: ao analisar mais de 1.600 rastros de execução de sete frameworks multiagente, encontrou taxas altas de falha até nos sistemas mais modernos — o ChatDev, mesmo com verificadores, acertou apenas 33,33% das tarefas —, e concluiu que as falhas vêm de desenho e interação, não só do modelo. E Andrew Ng, cujo curso sobre IA agêntica é referência de formação, resume o diferencial: "o maior diferencial entre construtores eficazes e ineficazes é a habilidade de manter um processo disciplinado focado em avaliações e análise de erros."

O padrão que se repete é claro. Antes do modelo, software. Antes da autonomia, a trava. Antes de escalar, a avaliação — a régua que separa o erro tolerável da alucinação cara, o nome que o glossário dá para o modelo que inventa com confiança. E Hamel Husain, consultor independente, é quem dá o diagnóstico cruel: "produtos malsucedidos quase sempre têm uma causa raiz: a falta de sistemas robustos de avaliação." A pequena parcela não tem agentes melhores: tem agentes medidos.

---

## O dinheiro medido: os casos que mostram o caminho

### Como se mede o lucro de verdade?

O caso que melhor ensina o método é o do DBS, o banco de Cingapura. A CFO da instituição, Chng Sok Hui, explicou, em conferência de avaliação de negócios (IVAS–IVSC Business Valuation Conference) em agosto de 2025, que o banco criou, para cada caso de uso de IA, um grupo de controle que não usou a tecnologia e comparou os resultados — método A/B — um grupo usa a tecnologia, outro não, e se compara os dois — aplicado a IA. O número que saiu dali: 750 milhões de dólares de Cingapura de valor econômico em 2024, mais do que o dobro do ano anterior, com mais de 1,3 milhão de horas de trabalho manual eliminadas e uma checagem que vale o capítulo: a revisão de pedidos de mudança por IA passou de 5% para 100%, e os incidentes causados por mudanças caíram 81%. O Relatório Anual de 2024 indica os números e a Euromoney os reproduz — que, vale a ressalva, são da própria empresa, sem auditoria externa, mas com método público.

Os outros casos medidos seguem o mesmo formato — e começam pelo mesmo lugar: dentro. A Harvard Business Review descreveu, em novembro de 2025, uma operadora europeia de telecomunicações que usou agentes em processos internos e cortou 60% do tempo de resolução, com mais de um milhão de euros de economia recorrente por ano — e concluiu, no próprio título, que os agentes "não estão prontos para trabalho voltado ao consumidor": acertar os processos internos primeiro. O Financial Times publicou, em maio de 2025, a compilação de Pascal Bornet com 167 empresas de vários setores que têm agentes em produção: ganhos de tempo de 12 a 30% no atendimento, de 30 a 90% em operações internas e aumento de 9 a 21% na receita de vendas e marketing. Um experimento acadêmico randomizado em larga escala — milhões de usuários e produtos numa plataforma de varejo — mostrou que o efeito varia de zero a 16,3% de aumento de vendas, dependendo do encaixe com a prática da empresa. No Brasil, o Itaú informou, em 2025, 300 mil horas de trabalho economizadas com mais de 200 agentes e uma queda de 98% nos incidentes de alto impacto — com um detalhe de desenho que resume o capítulo, e que a imprensa costuma confundir. O Grupo Boticário, por sua vez, mediu um aumento de 46% na conversão de vendas no primeiro mês de uma assistente integrada às APIs do e-commerce. No caso do Itaú, vale separar duas coisas que a imprensa às vezes confunde: as 300 mil horas referem-se à readequação do CNPJ alfanumérico, um caso específico; o agente conversacional de Pix via WhatsApp tem aprovação final do cliente e limite de R$ 200, acima do qual o próprio cliente confirma por biometria no aplicativo — não um humano do banco; e o "modo protegido" é outra faca da mesma régua: só redes Wi-Fi confiáveis, com biometria fora delas.

A Oliver Wyman, analisando casos de agentes digitais em telecomunicações, registrou números na mesma faixa — 70% de redução no tempo médio de atendimento, 83% das chamadas por agente digital —, sempre com a ressalva de casos anônimos, sem amostra pública. Vale a ressalva de praxe: Itaú e Boticário falam de si mesmos — número de empresa em evento e release, sem auditoria externa, como o do DBS; a pesquisa do Google Cloud é de fornecedor; e o experimento acadêmico é trabalho ainda em revisão, com um único varejista e prazo curto. Nenhum desses vícios invalida o método — invalida a volta olímpica. O que separa esses casos dos casos anunciados não é o tamanho do número: é a existência do método. Grupo de controle, escopo declarado, integração real e humano com poder de veto. Anúncio fala de economia; caso medido fala de diferença entre dois grupos.

---

## O alicerce: dados, integração e processo

### Por que nenhum agente compensa uma base fraca?

O método da pequena parcela tem um alicerce, e ele não é técnico: é de processo. A pesquisa do Google Cloud com 3.466 líderes seniores, publicada em setembro de 2025 — de fornecedor, vale dizer —, é direta sobre onde os projetos travam: "os maiores obstáculos para a maioria das organizações estão nas fundações de segurança de dados e integração de sistemas". A Gartner, no mesmo tom, observa que integrar agentes a sistemas legados é complexo e que, em muitos casos, "repensar os fluxos de trabalho com IA agêntica desde o início é o caminho ideal". E a BCG documenta o caso que fecha o argumento: a empresa de tecnologia que reduziu o tempo de atendimento em 50% não comprou um agente — redesenhou o fluxo e montou um motor de IA sobre mais de 2.000 documentos de suporte e mais de 10.000 casos.

A revista MIT Sloan Management Review deu o nome da estrutura que separa quem escala de quem para: a "espinha de IA". Em 23 grandes organizações acompanhadas, apenas duas escalaram IA generativa como capacidade estratégica — e as duas tinham criado uma estrutura central com donos de tecnologia, donos de negócio e, peça que falta em quase toda empresa, "donos de conhecimento": pessoas responsáveis por curar a verdade do processo (ground truth), que descobriram, numa empresa de codificação médica, que os rótulos do treinamento eram inconsistentes. O detalhe que melhor resume o método: num banco, funcionários eram pagos para classificar respostas de um a cinco e registrar as edições. Alguém, com nome, respondia pelo que a máquina aprendia.

A integração, quando funciona, tem caso documentado: a Vodafone construiu o assistente TOBi, que responde perto de 45 milhões de chamadas de clientes por mês — 70% resolvidas sem humano, com as demais entregues a um atendente já munido do resumo da conversa —, e o SuperAgent, que apoia o humano em vez de substituí-lo. É o alicerce que o Capítulo 9 vai destrinchar — e a razão pela qual ele vem a seguir e não antes: sem o alicerce, o método não escala. A ressalva que a mesma revista põe do outro lado: o agente "não está realmente pronto para o horário nobre na maioria das organizações" — o que significa começar pelo processo interno, onde o erro tem conserto, e não pelo cliente, onde não tem. A pequena parcela não tem agentes melhores: tem bases que o agente pode ler.

---

## Quem lidera: o perfil da parcela

### Quem é o especialista que faz isso acontecer?

O perfil tem um fundador técnico e um tradutor de processo — a Andreessen Horowitz observa que as empresas nativas de IA são lideradas por fundadores técnicos. O estudo americano mostra que os praticantes que constroem os agentes em produção são, dominantemente, engenheiros de software e de machine learning. Mas o MIT Sloan completa o retrato com a frase que explica a parcela: quem lidera bem é quem tem "o modelo mental correto de como a IA funciona por dentro" — e, sobretudo, quem trata o papel como gerência: "você vai se tornar gerente de agentes, não de pessoas; precisa dar a eles novo treinamento, nova descrição de cargo." A gestão, portanto, é de gente que supervisiona máquina — e de máquina que precisa de escopo.

O caso que melhor ilustra o perfil é o da Liberty Mutual, contado à MIT Sloan. A primeira medida não foi comprar agente: foi criar um comitê de IA responsável e exigir que os funcionários passassem por treinamento sobre riscos e limitações antes de usar. Depois, a empresa implantou um agente interno — o Libby — acoplado à base de conhecimento de suporte, com registro do que o Libby respondia e de onde vinha cada resposta; o resultado prático foi realocar os atendentes do help desk — o suporte interno — para o trabalho que estava na fila. O agente não substituiu a fila: consumiu o backlog dela.

E há um conflito de números: a pesquisa da IBM com dois mil CEOs, em maio de 2026, registrou 76% das organizações com um Chief AI Officer — o executivo-chefe de IA — ante 26% um ano antes; o levantamento de cargos da ProfessionLens, em setembro de 2026, encontrou um executivo-chefe de IA em toda a empresa em apenas 24 das 500 maiores empresas americanas. A função se difunde mais rápido que a cadeira: na maioria das empresas, alguém responde por IA sem o título no cartão. E um estudo da Harvard Business School com 138 atendentes mostrou que a máquina assistiva deixou o humano 20% mais rápido, com o sentimento do cliente em alta — evidência de aumento, não de substituição. O alerta final vem da mesma revista, e é o oposto do elogio fácil: o especialista Thomas Davenport, no CIO Symposium de 2026, observou que as pessoas estão sendo "importunadas a aprovar coisas rapidamente, sem chance de se engajar". O humano no laço, portanto, não pode ser decoração — precisa estar nos passos certos, não em todos. A pequena parcela não tem mais gente: tem gente no lugar certo.

---

## Da Minha Trajetória

**O MESMO MÉTODO, OUTRA FERRAMENTA**

Quando eu implementei o Power BI corporativo e depois o Sales Cockpit na Stanley Black & Decker, ninguém chamou de agente, mas o método era o deste capítulo. A tarefa escolhida era chata, recorrente e mensurável — puxar os números do dia para a operação inteira. O acesso era enxuto: cada representante via o que precisava ver, e só o que precisava ver. A medição era antes e depois: horas devolvidas à análise, clientes recuperados, reuniões que passaram a decidir em vez de discutir número. E havia dono: um nome respondendo pelo resultado.

O que mudou, três ondas depois, é a velocidade do agente — que erra e acerta na velocidade da fibra. O que não mudou é a fórmula: tarefa chata, acesso enxuto, medição de grupo, dono com nome. A pequena parcela que gera lucro de verdade não descobriu nada novo: ela apenas se recusou a abandonar o básico quando o mercado passou a vender o futuro. O básico, hoje como ontem, cabe numa frase: tarefa chata, acesso enxuto, medição com grupo de controle, dono com nome.

**Conexão com o capítulo:** o método da pequena parcela é o mesmo que sempre funcionou em negócio — escopo, medição e dono — aplicado a uma ferramenta que erra mais rápido.

---
---

## Como responderia?

*Qual é o tamanho real da parcela que gera valor — e por que os números de consultoria exigem ressalva? (na seção "O tamanho da parcela")*

*O que o estudo com 306 praticantes revela sobre o desenho dos agentes que funcionam? (na seção "O método: agentes menores, gente no meio")*

*O que separa os casos com retorno medido (DBS, Itaú, Boticário) dos casos com retorno anunciado? (na seção "O dinheiro medido: os casos que mostram o caminho")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 9 desce ao alicerce que este capítulo apenas apontou: por que nenhum agente compensa uma base de dados bagunçada, e como desenhar fronteiras seguras de permissão e validação humana — a segurança e o limite que a pequena parcela trata como parte do produto, não como etapa extra. Guarde deste capítulo só uma coisa: o lucro de verdade tem método, e o começa pelo trabalho — não pelo modelo.

## Referências

[1] Pan, Arabzadeh et al. (UC Berkeley, IBM Research, Stanford). "Measuring Agents in Production" (preprint arXiv 2512.04123, 02/12/2025; campo 28/07–29/10/2025). 306 questionários de praticantes, 86 com agentes em produção ou piloto, 20 casos entrevistados; 68% dos agentes em produção executam no máximo 10 passos antes de exigir intervenção humana, 47% menos de 5; 74% dependem principalmente de avaliação humana; 70% usam modelos de prateleira sem fine-tuning; 79% dependem de construção manual de instruções; 85% dos 20 casos entrevistados (17 de 20) optaram por implementação própria em vez de frameworks de terceiros — na pesquisa, 61% declararam usar algum framework; 92,5% dos agentes implantados servem a usuários humanos (52% funcionários internos, 40% clientes externos); motivação nº 1 declarada por 73% é produtividade. arxiv.org/abs/2512.04123. Aceito como Oral na ICML 2026, PMLR v306.

[2] BCG. Press release e relatório "Where's the Value in AI?" (24/10/2024; 1.000 CxOs, 59 países). Só 26% das empresas tinham as capacidades para escalar valor com IA. bcg.com/press/24october2024-ai-adoption-in-2024-74-of-companies-struggle-to-achieve-and-scale-value. RESSALVA: consultoria.

[3] BCG. "The Widening AI Value Gap" (relatório 30/09/2025; 1.250 CxOs, 68 países). 5% na categoria "future-built" gerando valor em escala, com a categoria seguinte em 35% e 60% sem valor material algum. bcg.com/assets/2025/the-widening-ai-value-gap.pdf. RESSALVA: consultoria; as categorias dos dois relatórios são distintas — não é queda de 26% para 5%.

[4] Gartner (25/06/2025; poll de janeiro/2025 com 3.412 participantes de webinar). Mais de 40% dos projetos de IA agêntica cancelados até 2027; "apenas cerca de 130 dos milhares de fornecedores agenticos são reais"; "repensar os fluxos de trabalho com IA agêntica desde o início é o caminho ideal"; integrar agentes a sistemas legados é tecnicamente complexo. gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027. RESSALVA: previsão de analista + amostra de webinar.

[5] RAND Corporation (RR-A2680-1, 13/08/2024; 65 entrevistas semiestruturadas, ago–dez/2023). O "mais de 80% dos projetos de IA fracassam" é atribuído pela própria RAND a "algumas estimativas" — não é medida do estudo. rand.org/pubs/research_reports/RRA2680-1.html.

[6] OpenAI. "A Practical Guide to Building Agents" (07/04/2025; página atualizada em 15/01/2026). Recomenda começar com um agente único e evoluir para multiagentes apenas quando a complexidade exigir. cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf. RESSALVA: fornecedor com metodologia pública.

[7] Microsoft Learn. "AI Agent Orchestration Patterns" (Azure Architecture Center; página atualizada em 09/12/2026). "Use o nível mais baixo de complexidade que atenda aos requisitos de forma confiável"; o agente único com ferramentas é, na maioria das vezes, "o padrão certo para empresas". learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns.

[8] Horthy (HumanLayer). "12-Factor Agents" (03/04/2025; talk no AI Engineer World's Fair, uma das mais vistas do circuito de engenharia de agentes; síntese de conversas com mais de 100 construtores). Os bons agentes não seguem o padrão "aqui está seu prompt, aqui está um saco de ferramentas, itere até acertar" — são, na maior parte, software comum; agentes pequenos e focados, 3–10 passos no máximo. github.com/humanlayer/12-factor-agents. RESSALVA: praticante/fornecedor.

[9] DeepLearning.AI (Andrew Ng). The Batch, Issue 322 (08/10/2025) e Issue 323 (15/10/2025), e curso "Agentic AI" (lançado 07/10/2025). "O maior diferencial entre construtores eficazes e ineficazes é a habilidade de manter um processo disciplinado focado em avaliações e análise de erros." deeplearning.ai/the-batch/how-agents-can-improve-llm-performance; deeplearning.ai/courses/agentic-ai.

[10] Hamel Husain. "Your AI Product Needs Evals" (29/03/2024) e "A Field Guide to Rapidly Improving AI Products" (24/03/2025; técnicas de 30+ implementações). "Produtos malsucedidos quase sempre têm uma causa raiz: a falta de sistemas robustos de avaliação." hamel.dev/blog/posts/evals. (Praticante independente de fornecedor de modelo.)

[11] DBS — Relatório Anual 2024 (26/02/2025) e fala do CFO na conferência da IVSC (27/08/2025); cobertura independente Euromoney (18/07/2025). S$ 750 milhões de valor econômico em 2024, mais do que o dobro do ano anterior; método A/B com grupo de controle por caso de uso; mais de 1,3 milhão de horas de trabalho manual eliminadas; a revisão de pedidos de mudança por IA passou de 5% para 100%, e os incidentes causados por mudanças caíram 81%. dbs.com/annualreports/2024. RESSALVA: número da empresa, sem auditoria externa, mas com método público.

[12] Harvard Business Review (25/11/2025). "AI agents aren't ready for consumer-facing work, but they can excel at internal processes." Operadora europeia de telecomunicações reduziu o tempo de resolução em 60% e economizou mais de um milhão de euros por ano com agentes em processos internos. hbr.org/2025/11/ai-agents-arent-ready-for-consumer-facing-work-but-they-can-excel-at-internal-processes. RESSALVA: caso único descrito no artigo.

[13] Financial Times (07/05/2025), sobre dados de Pascal Bornet e equipe. 167 empresas de vários setores com agentes em produção; ganhos de tempo de 12 a 30% no atendimento, de 30 a 90% em operações internas e aumento de 9 a 21% na receita de vendas e marketing. ft.com/content/3e862e23-6e2c-4670-a68c-e204379fe01f. RESSALVA: compilação de pesquisador externo, não amostra probabilística.

[14] Fang, Yuan, Zhang, Donati e Sarvary (arXiv 2510.12049, preprint 14/10/2025, v6 29/06/2026; aceito e publicado online no Management Science em 06/11/2026, DOI 10.1287/mnsc.2026.00623; cobertura FT 10/11/2025). Experimentos randomizados em larga escala em plataforma de varejo transfronteiriça; efeito de zero a 16,3% de aumento de vendas, dependendo do encaixe com a prática da empresa. arxiv.org/abs/2510.12049. RESSALVA: um único varejista, prazo curto.

[15] Itaú Unibanco — apresentação do CTO Carlos Eduardo Mazzei em conferência Gartner CIO (23/09/2025; cobertura TI Inside de 24/09/2025) e cobertura de TI Inside, JC/UOL (15/10/2025) e Valor (22/10/2025). 300 mil horas de trabalho economizadas; mais de 200 agentes; queda de 98% nos incidentes de alto impacto (1º semestre de 2025 vs. 2018); agente conversacional em "modo protegido", com aprovação final do cliente e limite de R$ 200 que escala a transação para confirmação adicional. valor.globo.com/financas/noticia/2025/10/22/ita-lana-modo-protegido-e-comeca-a-testar-agente-global-conversacional.ghtml. RESSALVA: números da empresa em evento e imprensa.

[16] Grupo Boticário — release da empresa (17/09/2025) e cobertura de Meio e Mensagem (25/09/2025). Assistente de e-commerce com AWS Bedrock Agents; aumento de 46% na conversão de vendas no primeiro mês. grupoboticario.com.br/midia/ia-ecommerce-consultora-beleza. RESSALVA: número da empresa.

[17] Google Cloud + National Research Group (04/09/2025; 3.466 líderes seniores, 24 países). "Os maiores obstáculos para a maioria das organizações estão nas fundações de segurança de dados e integração de sistemas." services.google.com/fh/files/misc/google_cloud_roi_of_ai_2025.pdf. RESSALVA: pesquisa de fornecedor.

[18] BCG. "Unlocking Impact from Agentic AI in Customer Service" (23/09/2025). Empresa de tecnologia reduziu o tempo médio de atendimento em 50% depois de redesenhar fluxos e montar um motor de IA sobre mais de 2.000 documentos de suporte e mais de 10.000 casos, em 4 meses. media-publications.bcg.com. RESSALVA: casos anônimos de clientes da consultoria.

[19] MIT Sloan Management Review. "Create Generative AI Value at Scale" (Schmitt, Vial, Blohm; 02/06/2026; 87 entrevistas em 23 grandes organizações, 2022–2025). Só 2 de 23 escalaram, e ambas criaram uma "espinha de IA" (dono de tecnologia, donos de negócio e "donos de conhecimento", risco e compliance como fixos, supervisão por líder C-level); os donos de conhecimento "curam a verdade do processo"; num banco, funcionários eram pagos para classificar respostas de um a cinco e registrar as edições. sloanreview.mit.edu/article/create-generative-ai-value-at-scale.

[20] Andreessen Horowitz (a16z). "Context is King" (18/08/2025). As empresas nativas de IA são lideradas por fundadores técnicos que contratam contexto o mais cedo possível. a16z.com/context-is-king. RESSALVA: ensaio de investidor.

[21] MIT Sloan Management Review. Entrevista com Monica Caldas, CIO da Liberty Mutual (02/03/2026). Comitê de IA responsável e treinamento obrigatório sobre riscos e limitações antes do uso; agente interno "Libby" acoplado à base de conhecimento de suporte, com registro do que o Libby respondia e de onde vinha cada resposta; atendentes do help desk realocados para o trabalho que estava na fila. sloanreview.mit.edu/article/balancing-innovation-and-risk-in-the-age-of-ai. RESSALVA: caso único.

[22] HBS Working Knowledge (27/05/2025; 138 atendentes, 256.934 conversas, forthcoming em Management Science). A máquina assistiva deixou o humano 20% mais rápido, com o sentimento do cliente em alta. library.hbs.edu/working-knowledge/when-ai-chatbots-help-people-be-more-human. RESSALVA: ferramenta assistiva pré-LLM — evidência de aumento, não de agente autônomo.

[23] MIT Sloan Management Review — vídeo do CIO Symposium (11/06/2026). Thomas H. Davenport: as pessoas estão sendo "importunadas a aprovar coisas rapidamente, sem chance de se engajar"; George Westerman: agentes "não estão realmente prontos para o horário nobre na maioria das organizações". sloanreview.mit.edu/video/agentic-ai-what-leaders-wish-they-knew-sooner.

[24] Vodafone (Microsoft Customer Stories, 05/02/2025). TOBi responde perto de 45 milhões de chamadas de clientes por mês, 70% resolvidas sem humano, com as demais entregues a um atendente já munido do resumo da conversa; o SuperAgent apoia o humano em vez de substituí-lo. RESSALVA: fonte de fornecedor, autorrelato.

[25] MIT Sloan (Ideas Made to Matter, adaptado da newsletter AI at Work; 16/11/2026; professoras Katherine Kellogg e Rama Ramakrishnan). Quem lidera bem é quem tem "o modelo mental correto de como a IA funciona por baixo do capô" e quem trata o papel como gerência: "você vai se tornar gerente de agentes, não de pessoas — precisa dar a eles novo treinamento, nova descrição de cargo". RESSALVA: artigo de síntese com especialistas (não é a revista MIT Sloan Management Review).

> Nota do revisor: 25 referências antes e depois — nenhuma fusão ou remoção. Cortes de números que não aparecem no corpo: regra 10-20-70 [2]; agentes como 17%/29% do valor de IA [3]; cobertura Reuters no mesmo dia [4]; cinco causas-raiz de falha [5]; três pilares e guardrails em camadas [6]; quatro padrões de design [9]; DOI e cobertura FT [14]; ticket médio 7,4% [16]; 52% com agentes em produção [17]; financiamento atrelado a ROI [19]; citação sobre defensabilidade [20]; queda de 22% no tempo de resposta e 0,45 ponto de sentimento [22]; conselho "automatize onde faz sentido" [23]; menos 1 minuto no tempo de chamada [24].

> ATENÇÃO — há duas referências que não batem com o corpo. (a) A seção "O dinheiro medido" cita a consultoria Oliver Wyman com números de 70% de redução no tempo médio de atendimento e 83% das chamadas resolvidas por agente digital em telecomunicações, mas NÃO existe referência da Oliver Wyman na lista — ou o autor acrescenta a fonte, ou remove a atribuição. (b) O corpo descreve o experimento acadêmico de varejo como "trabalho ainda em revisão", mas a referência [14] informa que ele foi aceito e publicado online no Management Science em 06/11/2026. (c) O corpo cita "80% para a mesma pergunta" na versão v4 do estudo de Berkeley? Não — essa é a nota da própria referência antiga, que aparece no corpo apenas como 73%; a divergência 73% (v3) vs. 80% (v4) ficou registrada aqui apenas se o corpo a usar.
