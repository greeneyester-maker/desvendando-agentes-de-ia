# Capítulo 10 — Como Liberar o Poder Máximo na Prática

**Qual caso você deveria entregar a um agente — e como saber se valeu a pena?**

**OBJETIVO:** transformar o que o livro mostrou em um método de quatro passos — escolher, contextualizar, dar a chave e medir — que qualquer leitor possa aplicar num caso real, com um plano de 30 dias e um portão de decisão no fim.

---

Chega um ponto em que a conversa precisa virar procedimento. Este livro já desmontou o hype, já separou os casos medidos dos casos anunciados e já colocado o alicerce no lugar: o dado que o agente lê, o limite do que ele pode tocar e a validação de quem confere. Falta a parte que você vai usar na segunda-feira: qual caso escolher, como montar o contexto, que permissão dar e como medir se valeu a pena. São quatro passos — e cabem numa página.

O método não muda de dono, mas muda de figurino. O analista de dados começa pelo caso que já é rotina sua, porque o terreno é conhecido e o erro tem conserto. O gestor de área começa pelo fluxo que vive travado em aprovação, porque o ganho visível compra a paciência do time. O dono de pequeno negócio começa pelo atendimento ou pelo orçamento, porque é onde falta gente e sobra repetição. As três trilhas são a mesma trilha: um caso, um trabalho, um dono, uma medição — o resto é variação de cenário.

A tese deste capítulo é que os quatro passos não são sobre tecnologia: são o velho ofício de escolher bem o problema, explicar bem a tarefa, dar a chave do tamanho certo e conferir o resultado — feitos antes de ligar a máquina, não depois. E envolve uma palavra que o mercado evita: às vezes, a resposta dos quatro passos é "não" — e dizer não costuma separar quem lucra de quem cancela.

---

## Escolher o caso: o que merece um agente

### Como escolher um caso que sobrevive ao contato com a realidade?

*Pergunta para você: pela seção, quais são os três sinais de um fluxo que merece agente — e o que fazer quando nenhum dos três aparece?*

A OpenAI, no guia que publicou em 7 de abril de 2025, dá o critério mais seco do mercado: priorize fluxos que antes resistiram à automação. Três sinais marcam essa resistência — a decisão complexa (aprovar um reembolso, abrir uma exceção), a regra difícil de manter (uma revisão de segurança de fornecedores que muda toda semana) e a dependência de dados não estruturados (ler um sinistro de seguro e decidir). E arremata com a frase que deveria estar estampada em todo comitê: se o caso não atende claramente a esses critérios, "uma solução determinística pode ser suficiente" — aquela que segue regra fixa e não adivinha. A regra de negócio que já funciona no Excel não fica melhor com agente; fica pior, porque ganha risco sem ganhar velocidade.

O segundo critério é a tolerância a erro, e a AWS transformou o critério em tabela. A empresa separa quatro níveis pela taxa de erro que o negócio aceita: totalmente autônomo, quando 1% a 2% de erro é suportável; humano no laço, abaixo de 0,5%; copiloto, perto de zero; e humano liderando com apoio do agente, tolerância zero. Custo e velocidade caem nessa ordem: quanto menor a tolerância, mais caro e mais lento. E a AWS avisa que volume, sozinho, não decide — caso raro e caro pode justificar assistência agêntica; caso frequente e bobo pode continuar no workflow de sempre.

O terceiro critério é o mais cruel, e vem da academia. O experimento de campo publicado na Organization Science em 2026, conduzido por pesquisadores da Harvard Business School com Wharton, Warwick, MIT Sloan e a Boston Consulting Group, mediu o efeito da IA em tarefas de trabalho do conhecimento: ganho médio de 32% de qualidade nas tarefas que serviam à ferramenta — mais de 40% no levantamento original de 2023 — e 19 pontos percentuais menos chance de acerto nas tarefas que não serviam. Caso errado, portanto, não tem retorno zero: tem retorno negativo. Quem escolhe mal não perde o investimento; perde o investimento e a confiança do time. A mesma lógica está na pergunta que a AWS recomenda fazer antes de qualquer coisa: quem vê o problema quando o agente erra? Se a resposta for "o cliente", volte uma casa.

---

## Um caso, um trabalho

### Por que o agente faz-tudo erra mais que o agente com um cargo?

*Pergunta para você: pela seção, o que o manual da xAI manda fazer na primeira mensagem de um agente — e por que isso é método, não frescura?*

A instrução mais valiosa dos manuais não está numa norma de segurança: está no guia de início da xAI. "Dê a cada Bot um trabalho na primeira mensagem e peça a ele que lembre como você quer que o trabalho seja feito" — porque "um Bot com um trabalho constrói contexto mais útil do que um assistente faz-tudo". O documento descreve uma escada de três degraus: primeiro um assistente que encontra e rascunha; depois um Bot com um trabalho, assumindo uma tarefa que você repete; e só no topo, um time de Bots com um objetivo maior. A escada tem uma régua: os exemplos de redação do manual pedem aprovação antes de agir.

A Microsoft ensina o mesmo: a documentação do Copilot Studio manda começar com um agente e dividir em vários apenas quando a necessidade de modularidade — ou um limite que um agente só não deveria cruzar — ficar clara. A regra existe porque multiagente resolve um problema que a maioria dos casos não tem e cobra um preço que ela não quer pagar: contexto dividido, responsabilidade diluída, depuração difícil. O HumanLayer, no ensaio que o Capítulo 8 citou, fecha o argumento pelo outro lado: os agentes que funcionam em produção são pequenos e focados, com três a dez passos, vinte no máximo.

Um caso, um trabalho, um dono. O cargo vem antes da ferramenta: a AWS, no seu framework Well-Architected, pede que cada agente tenha uma descrição de cargo documentada — propósito, dono, nível de autonomia, critérios de sucesso mensuráveis, tópicos fora de escopo e escalada. E avisa do anti-padrão: definir sucesso só com métricas técnicas (latência, disponibilidade) e esquecer o resultado de negócio. Agente sem cargo não é colega de trabalho: é terceirizado sem crachá, fazendo o que bem entende com a sua assinatura.

---

## O contexto enxuto

### Quanto contexto um agente precisa — e por que menos costuma ser mais?

*Pergunta para você: pela seção, qual é o princípio da Anthropic para montar contexto, e o que a academia mede sobre janela de contexto cheia?*

A Anthropic publicou, em setembro de 2025, o texto que resume a disciplina: boa engenharia de contexto é "encontrar o menor conjunto possível de tokens de alto sinal" que maximize a chance do resultado desejado. Três consequências caem dessa frase. A primeira é a altitude: a instrução precisa ficar na zona Goldilocks — nem regra dura demais, que engessa o caso, nem vaga demais, que deixa o agente adivinhar. A segunda é a ferramenta: o conjunto inchado e sobreposto é a falha mais comum, porque "se um engenheiro humano não consegue dizer com segurança qual ferramenta se aplica, não se pode esperar mais de um agente". A terceira é o exemplo: exemplos canônicos e diversos — a Anthropic recomenda de três a cinco —, em vez de uma lista de exceções que ninguém lê.

O manual de prompting da Anthropic dá a imagem que faz o conceito colar: pense no Claude como um funcionário brilhante, mas novo, que não tem contexto sobre as suas normas e os seus fluxos. O teste é o mesmo que você aplica a um colega: mostre o prompt a alguém com o contexto mínimo — se ele ficaria confuso, o modelo também fica. Há até um detalhe de mesa: documentos longos no topo do prompt, acima da consulta e das instruções — e a consulta no fim, o que a empresa diz melhorar a resposta em até 30% "em testes" (número do fornecedor, sem protocolo público — mas a orientação é de graça).

A honestidade obriga o contrapeso: mais contexto não é melhor contexto. O estudo "Context Rot" — citado na documentação oficial da Anthropic — mostra que, conforme o número de tokens na janela de contexto cresce, a capacidade do modelo de recordar com precisão o que leu diminui: a degradação é gradativa, antes mesmo do limite duro. O benchmark acadêmico "Too Long, Didn't Model", apresentado em 2026, foi mais longe e mediu: nenhum dos sete modelos de fronteira testados retém compreensão estável além de 64 mil tokens. Duas ressalvas honestas: um estudo de reprodutibilidade do mesmo ano mostra que os efeitos de posição e tamanho variam com a amostragem e com a qualidade da recuperação — e que conclusões de laboratório nem sempre se transferem para o mundo real. Ou seja: encher o prompt não é estratégia, é esperança.

Quem desenha o contexto precisa de uma verdade para conferir. A AWS pede, no início de qualquer implementação, "um conjunto de dados ground truth de interações esperadas, cobrindo tanto consultas comuns quanto casos extremos" — a régua contra a qual o agente é medido. A Microsoft, no framework de desenho de agentes, registra que a prontidão de dados é uma das fontes mais comuns de bloqueio tardio se não for tratada cedo, e exige que as instruções digam o que não fazer — não modificar dados sensíveis, não compartilhar identificadores internos, não dar aconselhamento jurídico ou de RH sem fonte verificada. E a documentação da Meta dá o exemplo mais humano do capítulo: uma frase de limite, escrita por gente, em inglês de pessoa — "só procure no meu e-mail, não nas minhas mensagens de texto".

---

## A permissão antes da ação

### Como dar a chave do tamanho certo sem travar o trabalho?

*Pergunta para você: pela seção, o que o NCSC exige antes de considerar um agente pronto para implantação?*

A regra mais seca da segurança vem do NCSC, o centro de segurança cibernética do Reino Unido: se você não pode entender, monitorar ou conter as ações de um agente, ele não está pronto para implantação. A frase inverte a pergunta que todo comitê faz — não "o que ele consegue fazer?", mas "o que eu consigo conter?". E a ordem das operações é objetiva: privilégio mínimo, escopo limitado, dono nomeado e quem pode pará-lo — definidos antes de conectar dados reais, com implantação incremental a partir de pilotos delimitados.

No dia a dia, a escada de permissão é a dos manuais. A documentação da Muse — cuja escada de aprovações o Capítulo 9 já detalhou — manda começar por tarefas de baixo risco "enquanto você aprende" e revisar as permissões periodicamente, como quem revisa fechadura depois de mudar de inquilino. A xAI manda colocar limites permanentes na descrição de cada Bot e regras estreitas de "perguntar primeiro" para ações como enviar, publicar, excluir, comprar ou tocar produção. A ISACA — a associação de profissionais de auditoria e controle de TI — transforma a escada em arquitetura: todas as ações de ferramenta passam por um ponto único de aplicação de política — o porteiro que aprova ou bloqueia cada ação antes de ela acontecer —, aprovação humana para ações destrutivas, financeiras, legais, reguladas ou irreversíveis, registro com redação, e modos de fallback seguros — somente leitura, apenas recomendação, aprovação manual.

O detalhe que separa a permissão que funciona da que enfeita é onde ela acontece. Na Muse, o diálogo de aprovação é uma decisão sua, tomada fora da conversa com o agente — a máquina não pode convencer você a clicar. Some isso ao Capítulo 9 — a fadiga de aprovação, que os 93% do Capítulo 5 já mediram — e a conclusão é uma só: a permissão não pode depender da sua atenção. Ela precisa estar no desenho, não na sua força de vontade. Duas semanas em somente-leitura, com grupo de controle, antes de qualquer permissão de escrever no mundo: é o teste seco do Capítulo 9, agora como porta de entrada do método.

---

## Medir para decidir

### Como saber, no fim de 30 dias, se o caso escala ou morre?

*Pergunta para você: pela seção, quais indicadores mostram que um agente está de fato sendo usado — e o que fazer quando eles dizem que não?*

A medição começa antes do prompt, não depois. A Anthropic trata como pré-requisito do próprio trabalho de instrução uma definição clara dos critérios de sucesso do caso e formas de testar empiricamente contra eles — porque, como avisa o guia, nem toda falha se resolve com engenharia de prompt. A Google Cloud completa com a métrica que mais importa e menos aparece nos relatórios: taxa de retenção do que o agente produz. Se a pessoa mantém 80% do rascunho gerado, o agente funcionou; se apaga e começa de novo, ele falhou. O sinal real, diz o mesmo texto, é a rejeição implícita — o desfazer, o reverter, a correção silenciosa —, não o joinha que quase ninguém clica.

O contraponto de campo é humilhante e por isso vale ouro. A Upwork Research Institute ouviu 750 líderes americanos — 195 deles de pequenas empresas — e concluiu, em junho de 2026: "a convicção está à frente da prova". Sessenta e dois por cento dos líderes de PMEs diziam estar muito confiantes em entregar tarefas de alto risco a agentes — enquanto, no Brasil, uma pesquisa da Nautis com 60 executivos de PMEs — amostra pequena, divulgada pela Exame — encontrou payback médio de 3,2 meses nos projetos considerados bem estruturados e apenas 9% das empresas com o ROI de fato medido. A confiança é abundante; a medição, rara — e quem não mede decide pela fé, o combustível do cancelamento, como o Capítulo 8 mostrou.

Há ainda a régua de investimento, que a McKinsey resume numa proporção: para cada real em tecnologia agêntica, três em redesenho de processo e cinco em capacidade e adoção. Agente é a ponta pequena do iceberg — e a medição precisa enxergar o iceberg: tempo de ciclo, qualidade, experiência do cliente, velocidade de decisão e valor capturado por fluxo, em vez de logins e invocações. A mesma consultoria insiste em jornadas diferentes para cada perfil, porque "o gerente de categoria, o controlador financeiro e o engenheiro de software encaram ansiedades, restrições e definições diferentes de bom resultado" — programa genérico de mudança é abstrato demais para mudar comportamento real.

Onde isso tudo chega, em número? A pesquisa da SAP com a Oxford Economics, no recorte brasileiro de 2026, mostra 77% das empresas atribuindo aos agentes potencial moderado a alto de transformar suas organizações e 55% já com pilotos — mas apenas 3% se declarando totalmente preparadas, e todas as que experimentavam relatando ao menos um desafio: 61% com esforço de integração maior que o previsto, 54% com problemas de confiabilidade ao escalar, 40% com agentes tomando ações incorretas. Na América Latina, a pesquisa da Google Cloud com a IDC encontrou 2% das empresas com retorno positivo sobre o investimento em agentes e 10% perto disso. A distância entre o potencial e a preparação não se fecha com mais potencial: se fecha com método — os quatro passos, um caso por vez, com portão de decisão no fim.

O plano de 30 dias abaixo é a formulação deste livro, montada sobre métodos públicos que estão nas Referências — incluindo o playbook que começa observando o trabalho antes de configurar a ferramenta e os cinco requisitos da pequena parcela do Capítulo 8, que o portão verifica. A régua de quatro semanas não é norma de ninguém: é o tamanho mínimo para uma pergunta honesta.

---

## Da Minha Trajetória

**UM TEMA, UMA PERGUNTA, UM DONO**

Quando eu analisava sell-in e sell-out em vendas B2B, na Bristol-Myers Squibb e na Kimberly-Clark, aprendi que relatório não nasce de planilha: nasce de uma pergunta que alguém precisa responder para decidir. O valor não estava no volume de gráfico — estava no tema certo, com dado confiável, na mão de quem ia usá-lo. Painel que respondia a dez perguntas pela metade valia menos que o que respondia a uma pergunta inteira.

Com agentes, a engenharia é a mesma, com uma diferença de velocidade: o analista errado mostrava a cara; o agente errado erra em escala, com a sua assinatura e sem pedir licença. Por isso o método começa no tema, não na ferramenta: escolha o caso que você sabe medir, dê a ele um trabalho só e ponha um nome — o seu ou o de alguém — como dono do resultado.

**Conexão com o capítulo:** escolher bem é a única parte do método que não se conserta depois.

---

## IA em Ação — como a máquina acelera esta etapa

- **Testador de caso:** descreva três tarefas suas ao modelo e peça a ele quais se encaixam nos três sinais — decisão complexa, regra difícil de manter, dados não estruturados — e qual deve ficar no workflow de sempre.
- **Redator de cargo:** peça ao modelo para escrever, no formato da AWS, o cargo do seu primeiro agente — propósito, dono, nível de autonomia, critérios de sucesso, tópicos fora de escopo e como escalar quando travar.
- **Enxugador de contexto:** cole o seu prompt atual e peça ao modelo para cortar o que não é sinal de alta — ferramentas sobrepostas, exceções acumuladas, instruções vagas — mantendo três a cinco exemplos canônicos.
- **Limite crítico:** o modelo desenha o método no vazio — ele não conhece seus fluxos, seus dados nem sua tolerância a erro. Os quatro passos e o plano de 30 dias estão ancorados em fontes com data, nas Referências; a escolha final é sua.

---

## Na prática — o plano de 30 dias

**Checklist de ação:**

Semana 1: escolha um caso pelos três sinais (analista: a rotina que você já mede; gestor: o fluxo travado em aprovação; dono: atendimento ou orçamento), escreva o cargo do agente e os critérios de sucesso — e decida o que ele não pode fazer

Semana 2: monte o contexto enxuto (três a cinco exemplos, sem ferramenta sobrando), escreva as três listas de permissão e ligue o modo somente-leitura

Semana 3: monte o conjunto de ground truth com dez a vinte interações esperadas e meça retenção, desfazer e tempo — não logins

Semana 4: o portão — reúna o dono, os números e a decisão: escalar para escrita, manter em leitura ou arquivar o caso

Antes de tudo: confirme que você consegue entender, monitorar e conter o agente — se não consegue, ele não está pronto

---

## Como responderia?

*Pergunta para você: Quais são os três sinais de um fluxo que merece agente — e o que fazer quando nenhum aparece? (na seção "Escolher o caso: o que merece um agente")*

*Pergunta para você: O que o manual da xAI manda fazer na primeira mensagem — e por que isso é método, não frescura? (na seção "Um caso, um trabalho")*

*Pergunta para você: Quais indicadores mostram que um agente está de fato sendo usado, e qual é o portão de decisão no fim dos 30 dias? (na seção "Medir para decidir")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 11 fecha o volume: o que vem depois dessa onda, o debate sobre a AGI e a ponte direta para os Livros 2 e 3 — o filtro de permanência, o que estudar para sobreviver à próxima mudança. Guarde uma coisa: o poder máximo não está no agente mais capaz, está no caso bem escolhido — e às vezes, na coragem de dizer que este caso, não.

## Referências

[1] OpenAI. "A Practical Guide to Building Agents" (PDF de 07/04/2025; página oficial consultada em 17/12/2026): três sinais de fluxo agêntico (decisão complexa, regras difíceis de manter, dados não estruturados) e a advertência de que, sem eles, "a deterministic solution may suffice"; agente único primeiro; instruções a partir de documentos existentes; guardrails por limite de falhas e ações de alto risco. cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf; openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents. RESSALVA: fornecedor, sem amostra.

[2] AWS Prescriptive Guidance. "Understanding agentic AI economics" (consultado 17/12/2026): quatro abordagens por tolerância a erro — totalmente autônomo 1–2%; humano no laço abaixo de 0,5%; copiloto próximo de zero; humano-liderado tolerância zero — e a regra de que volume, sozinho, não determina a abordagem. docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-economics/understanding.html. RESSALVA: fornecedor; documento de método, não pesquisa.

[3] AWS Builder Center. "Agentic AI for the Enterprise: finding the use cases" (19/09/2026): casos ordenados por "quem vê o problema quando o agente erra"; três perguntas pontuadas de 1 a 5; dois sinais de pareamento que travam o candidato (dados nunca registrados; ninguém concordar qual é a regra). builder.aws.com/content/3JWXFJLR6HCW8uzgIPqxyzmjUFj/agentic-ai-for-the-enterprise-finding-the-use-cases. RESSALVA: blog de fornecedor, com fontes primárias rastreáveis.

[4] Dell'Acqua et al. "Navigating the Jagged Technological Frontier" (Organization Science, 2026, 37(2): 403–423; DOI 10.1287/orsc.2025.21838; resumo HBS): em experimento de campo com 758 consultores, a IA elevou a qualidade em média 32% nas tarefas adequadas (o resumo do HBS, baseado no working paper de 2023, reporta mais de 40%) e reduziu em 19 pontos percentuais a chance de solução correta nas tarefas inadequadas. aiinstitute.hbs.edu/navigating-the-jagged-technical-frontier/.

[5] xAI. Documentação do Grok Bot, "Get started" (consultada e verificada em 17/12/2026): "Give each Bot one job in its first message... A Bot with one job builds more useful context than a catch-all helper"; "Ask the way you'd ask a coworker. Say what you want back, which sources to use, any limits, and when to check with you"; escada assistente → Bot com um trabalho → time de Bots; os exemplos de redação param para revisão ("don't send it"). docs.x.ai/grok-bot/get-started.

[6] Microsoft Learn. Copilot Studio — "Multi-agent orchestration patterns and best practices" (consultado em 17/12/2026): "comece com um agente. Depois divida em vários agentes apenas quando vir claramente necessidade de modularidade ou um limite que um único agente não deveria cruzar". learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/multi-agent-patterns.

[7] HumanLayer. "12-Factor Agents" (03/04/2025): agentes pequenos e focados, 3–10 passos; síntese de conversas com mais de 100 construtores. github.com/humanlayer/12-factor-agents. RESSALVA: praticante/fornecedor.

[8] AWS. Well-Architected — Agentic AI Lens (10/06/2026): cada agente com descrição de cargo documentada (propósito, dono, nível de autonomia, critérios de sucesso mensuráveis, tópicos fora de escopo, escalada); anti-padrão de critérios de sucesso só técnicos. docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html. RESSALVA: fornecedor; arquitetura de boas práticas.

[9] NCSC (Reino Unido). "Thinking carefully before adopting agentic AI" (15/05/2026): se você não pode entender, monitorar ou conter as ações de um agente, ele não está pronto para implantação; privilégio mínimo, escopo limitado, dono nomeado e quem pode pará-lo antes de conectar dados reais; implantação incremental a partir de pilotos delimitados. ncsc.gov.uk/blogs/thinking-carefully-before-adopting-agentic-ai.

[10] Anthropic. "Effective context engineering for AI agents" (29/09/2025): "encontrar o menor conjunto possível de tokens de alto sinal"; altitude certa do system prompt; conjunto de ferramentas inchado como falha mais comum — "se um engenheiro humano não consegue dizer com segurança qual ferramenta se aplica, não se pode esperar mais de um agente"; exemplos canônicos e diversos; recuperação just-in-time. anthropic.com/engineering/effective-context-engineering-for-ai-agents.

[11] Anthropic. Prompting best practices (documentação viva, consultada 17/12/2026): "pense no Claude como um funcionário brilhante, mas novo, que não tem contexto sobre suas normas e fluxos"; regra do colega com contexto mínimo; 3–5 exemplos para melhores resultados; consultas no final podem melhorar a resposta em até 30% "em testes" — número do fornecedor, sem protocolo público. platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices.

[12] Chroma. "Context Rot" (pesquisa de laboratório, citada na documentação oficial da Anthropic — cookbook de 20/03/2026): conforme cresce o número de tokens na janela de contexto, cai a capacidade de o modelo recordar com precisão; degradação gradativa, não cliff. research.trychroma.com/context-rot. RESSALVA: pesquisa de indústria, fora do circuito acadêmico revisado.

[13] Cornell/SIGHUM 2026 (ACL Anthology). "Too Long, Didn't Model" (março de 2026; ACL Anthology 2026.latechclfl-1.28, DOI 10.18653/v1/2026.latechclfl-1.28): "nenhum de sete modelos de fronteira testados retém compreensão estável além de 64k tokens". aclanthology.org/2026.latechclfl-1.28.pdf.

[14] SIGIR 2026 (ACM). "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG" (19/07/2026): os efeitos de posição e tamanho variam com amostragem de tópicos, recuperação imperfeita e escolha de modelo — conclusões de setups idealizados nem sempre se transferem para pipelines do mundo real. dl.acm.org/doi/10.1145/3805712.3808569.

[15] AWS Machine Learning Blog. "AI agents in enterprises: best practices with Amazon Bedrock AgentCore" (03/02/2026): a primeira pergunta é "que problema estamos resolvendo?"; "um conjunto de dados ground truth de interações esperadas cobrindo tanto consultas comuns quanto casos extremos". aws.amazon.com/blogs/machine-learning/ai-agents-in-enterprises-best-practices-with-amazon-bedrock-agentcore/. RESSALVA: fornecedor.

[16] Microsoft Learn. Copilot Studio — "Use the agent design framework" (consultado em 17/12/2026): prontidão de dados como uma das fontes mais comuns de bloqueio tardio; instruções devem dizer explicitamente o que não fazer (modificar dados sensíveis, compartilhar identificadores internos, dar aconselhamento jurídico ou de RH sem fontes verificadas); formulação Jobs-To-Be-Done. learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/agent-design-canvas-framework.

[17] Meta. Help Center — "How to get started with Muse" (consultado 17/12/2026): dê contexto, peça mudanças, diga o formato, defina limites — o exemplo oficial de limite é "Only search my email, not my text messages". meta.com/help/artificial-intelligence/1331373868832401.

[18] Meta. Help Center — "How Muse works with your guidance and approval" (consultado 17/12/2026): "As you're learning, start with low risk tasks"; distinção entre ação de leitura e de escrita; "revise suas permissões periodicamente"; aprovações uma vez / para esta tarefa / para este site / sempre / negar. meta.com/help/artificial-intelligence/1385290430137537.

[19] ISACA. "Cybersecurity Recommendations for Securing AI Agents" (15/09/2026): ponto de aplicação de política determinístico entre saídas do agente e sistemas que executam; aprovação humana para ações destrutivas, financeiras, legais, reguladas ou irreversíveis; log com redação; kill switches e modos de fallback seguros (somente leitura, apenas recomendação, aprovação manual). isaca.org/resources/white-papers/2026/cybersecurity-recommendations-for-securing-ai-agents.

[20] Google Cloud. "The KPIs that actually matter for production AI agents" (26/02/2026): taxa de retenção do texto gerado ("se alguém mantém 80% do rascunho, o agente teve sucesso; se apaga e começa de novo, falhou"); rejeição implícita (desfazer ou reverter) como sinal real de atrito; latência ponta a ponta. cloud.google.com/transform/the-kpis-that-actually-matter-for-production-ai-agents. RESSALVA: fornecedor.

[21] Anthropic. "Prompt engineering overview" (documentação viva, consultada 17/12/2026): como pré-requisito do trabalho de prompt, definição clara dos critérios de sucesso do caso e formas de testar empiricamente contra eles; nem toda falha de avaliação se resolve com engenharia de prompt. platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview.

[22] Upwork Research Institute. Q1 2026 Business Leader Landscape (10/06/2026; n=750 líderes americanos, dos quais 195 de PMEs de 10–99 funcionários): "Conviction is ahead of proof"; 62% dos líderes de PMEs muito confiantes em entregar tarefas de alto risco a agentes; ganhos de produtividade ainda incrementais, não transformadores. upwork.com/resources/state-of-ai-in-smbs. RESSALVA: pesquisa de fornecedor com amostra e método documentados.

[23] Nautis, via Exame (05/09/2026; 60 executivos de PMEs brasileiras e mais de 20 projetos): payback médio de 3,2 meses nos projetos considerados bem estruturados; apenas 9% das empresas consultadas tinham o ROI medido. exame.com/inteligencia-artificial/pequenas-empresas-adotam-agentes-de-ia-mais-rapido-que-as-grandes-entenda-por-que/. RESSALVA: amostra pequena, via imprensa.

[24] McKinsey. "How to close the agentic adoption gap" (07/08/2026): proporção 1:3:5 (para cada real em tecnologia, três em redesenho de processo e cinco em capacidade e adoção); jornadas de mudança por persona — gerente de categoria, controlador financeiro, engenheiro de software encaram ansiedades e definições diferentes de bom resultado; medir tempo de ciclo, qualidade, experiência do cliente, velocidade de decisão e valor capturado por fluxo em vez de logins e invocações. mckinsey.com/capabilities/people-and-organization/our-insights/how-to-close-the-agentic-adoption-gap. RESSALVA: consultoria.

[25] SAP Brasil + Oxford Economics. "The Value of AI: Brazil 2026" (10/09/2026; pesquisa global com 2.600 líderes em 13 países, recorte Brasil com 200 respondentes): 77% das empresas brasileiras atribuem aos agentes potencial moderado a alto de transformar suas organizações; 55% já pilotaram; apenas 3% se declaram totalmente preparadas; entre as que experimentam ou usam, todas relataram ao menos um desafio — 61% esforço de integração maior que o esperado, 54% problemas de confiabilidade ao escalar, 40% agentes tomando ações incorretas. news.sap.com/brazil/2026/09/roi-em-ia-agentica-deve-quadruplicar-no-brasil-aponta-estudo-da-sap. RESSALVA: pesquisa encomendada por fornecedor, auto-reportada, recorte Brasil pequeno.

[26] Google Cloud + IDC. "Horizonte em Foco 2026" (26/11/2026; 808 profissionais de tecnologia e negócios em Brasil, Chile, Colômbia e México): apenas 2% das empresas da região alcançaram retorno positivo sobre o investimento em agentes e 10% disseram estar próximas; mais de 42% relatam dificuldade para estabelecer métricas claras de eficiência. revistapegn.globo.com/tecnologia/noticia/2026/11/pmes-latinas-aceleram-adocao-de-ia-e-uso-estrategico-salta-de-34percent-para-77percent-diz-pesquisa.ghtml. RESSALVA: fornecedor + IDC; amostra agrega portes.

[27] Vantage Point. "Salesforce Coworker Pilot: a 30-day adoption playbook" (05/08/2026, atualizado em 11/11/2026): dias 1–5 observar o trabalho antes de configurar a ferramenta (entrevistar e acompanhar usuários, documentar a decisão de negócio, quem pode ver o quê, o que uma resposta completa contém); dias 6–10 validar dados, busca e permissões; dias 11–15 testar biblioteca pequena de prompts aprovados; escalar de somente-leitura para ações aprovadas só após teste; critérios de bons primeiros casos (frequentes, resposta correta reconhecível, dados já em fonte aprovada, erro seria inconveniente, não prejudicial). vantagepoint.io/blog/sf/salesforce-coworker-30-day-pilot. RESSALVA: consultoria/parceiro, sem amostra.