# Capítulo 9 — O Alicerce Esquecido: Dados, Segurança e Limites

**O que o agente lê quando ninguém está olhando?**

**OBJETIVO:** entender por que nenhum agente compensa uma base de dados bagunçada — e como desenhar fronteiras seguras de permissão e validação humana antes de ligar qualquer máquina.

---

O número mais honesto sobre agentes foi publicado em agosto de 2026 por uma pesquisa da Google Cloud com o MIT Technology Review Insights — de fornecedor, vale dizer —, que ouviu 300 executivos de dados e tecnologia. Duas frases dela resumem este capítulo: as organizações dão, em média, acesso a apenas 45% dos seus dados corporativos para fins de IA; e 51% confiam na precisão das decisões dos agentes — mas, entre as que expõem 30% ou menos dos dados, a confiança cai para 22%. A confiança no agente, portanto, não é uma opinião sobre o modelo: é uma função direta de quanto de dado ele enxerga. Agente com metade da empresa na cabeça entrega metade da empresa — com a segurança de quem entregaria tudo.

Quem vem da área de dados sabe disso há décadas, e este livro inteiro é a prova: os três volumes anteriores gastaram centenas de páginas para dizer que número sem régua vira discussão, e dado sem dono vira desculpa. O que muda, com agentes, é a velocidade e o alcance. Antes, a base bagunçada produzia uma tela errada, que alguém eventualmente conferia; agora, ela produz uma ação errada, em escala, com assinatura sua e sem pedir licença. O alicerce esquecido tem três peças — o dado que o agente lê, o limite do que ele pode tocar e a validação de quem confere —, as mesmas que o Capítulo 8 chamou de dados, segurança e limites, e que aqui ganham nome, desenho e teste. Este capítulo visita as três com uma pergunta só: o que a sua empresa aguenta quando a máquina começar a agir?

A tese deste capítulo é simples e verificável em cada seção: nenhuma das três peças é sobre o modelo. Todas as três são sobre trabalho — o mesmo trabalho de sempre, feito antes de ligar a máquina.

---

## O dado que o agente lê

### Por que nenhum agente compensa uma base bagunçada?

*Pergunta para você: pela seção, o que as pesquisas de 2025–2026 mostram sobre a qualidade de dados como obstáculo para agentes?*

A pesquisa da Google Cloud com o MIT é a mais completa, mas não é a única. A BARC, com 408 respondentes, mostrou que a qualidade de dados saltou de 19% das menções como obstáculo em 2024 para 44% em 2025 — passando à frente de todos os outros problemas. O índice de prontidão para IA agêntica da Fivetran, com 400 profissionais, encontrou apenas 15% das organizações plenamente preparadas, enquanto 41% já rodam agentes em produção — a produção caminhando mais rápido que a prontidão. A Informatica, com 600 líderes de dados, registrou 43% apontando qualidade, completude e prontidão entre os maiores obstáculos — e 67% que não levaram metade dos pilotos à produção; a HFS Research, com 302 líderes, achou a mesma fenda em outra moeda: 64% das empresas na dianteira avaliam seus dados como prontos, contra 9% das retardatárias. A Alteryx, com 1.400 analistas, mediu o custo no bolso de quem trabalha: 10 horas e meia por semana em coleta e preparo, com quase metade citando qualidade como o maior desafio.

Um número famoso merece correção antes de ser repetido. A tese de que cientistas de dados gastam 80% do tempo preparando dados vem de uma pesquisa CrowdFlower de 2016, com cerca de 80 pessoas — e o número é, na verdade, a soma de duas coisas diferentes (60% de limpeza e organização, 19% de coleta). Medições posteriores e maiores, da Anaconda, ficaram entre 38% e 45%, e a série foi descontinuada. A lição que sobrevive à correção é a que importa: o dado sempre foi o gargalo, e o agente apenas o tornou visível — porque agora ele lê o que está pronto e erra com o que está bagunçado, na frente de todo mundo.

Quem trabalha com dados sabe traduzir isso para o dia a dia. Um agente conectado a um CRM sujo não devolve clientes duplicados: devolve ações em duplicidade. Um agente ligado a um ERP sem dono de cadastro não devolve preços errados: devolve orçamentos errados, em minutos, para vinte clientes. O Capítulo 8 mostrou que os casos de sucesso cuidam do dado antes do modelo — o Boticário integrou a assistente às APIs do e-commerce, a BCG montou o motor sobre 2.000 documentos e 10.000 casos, o MIT Sloan registrou a empresa que descobriu, ao curar a verdade do processo, que seus próprios rótulos de treinamento eram inconsistentes. O dado é o alicerce, e agente nenhum compensa a falta dele — apenas acelera o estrago.

---

## As travas que já existem

### O que os manuais dos agentes oferecem de limite?

*Pergunta para você: pela seção, que travas os manuais dos quatro agentes já oferecem — e por que tão poucos as usam?*

A descoberta que este capítulo insiste em registrar é que as travas existem. Elas estão nos manuais, com nome, escopo e às vezes em página dedicada — e a maioria dos usuários nunca as abre. O manual do Claude Code, da Anthropic, é o mais explícito sobre a ordem de avaliação das permissões: três listas — permitir, perguntar, negar — avaliadas nesta ordem, e a primeira correspondência decide, independentemente de quão específica seja a regra; negar permanece em todos os modos, e serve justamente para arquivos com chaves de API e segredos. O Codex, da OpenAI, organiza modos nomeados — pedir aprovação, "aprove por mim", acesso total, personalizado — e três níveis de areia (protegido): somente leitura, escrita no espaço de trabalho e acesso total; e uma frase que deveria ser estampada em todo contrato: a revisão automática "é uma troca de revisor, não uma concessão de permissão" — trocar quem revisa não amplia o que a máquina pode fazer.

A Meta documentou a arquitetura mais completa dos quatro. Na Muse, as aprovações são "capacidades estritas, não sugestões conversacionais", com cinco escopos possíveis — uma vez, para esta tarefa, para este site, sempre, negar — e uma autoridade de permissão separada, o Sentinel, que é "a única autoridade de permissão" do agente. O detalhe que melhor resume o desenho: o diálogo de aprovação aparece no cliente, não na conversa com o agente — a máquina não pode convencer você a clicar em aprovar. A xAI, no Grok Bot, publicou uma lista explícita do que exige fronteira: enviar mensagens, publicar, comprar e transferir, deletar ou sobrescrever dados, mudar permissões, tocar produção, aceitar termos legais — e arremata que a revisão automática "deve complementar, não substituir, o privilégio mínimo e as fronteiras explícitas de aprovação".

O padrão entre os quatro é idêntico e vale a pena dizer em voz alta: nenhum fornecedor confia no próprio modelo o suficiente para deixá-lo solto. Todos desenharam freios, escopos, areia e autoridade separada. O que falta, do lado de cá, é alguém que abra o manual e puxe os freios antes de conectar a primeira ferramenta.

---

## Desenhando a fronteira

### Como desenhar permissões e validação de verdade?

*Pergunta para você: pela seção, o que as agências de segurança e os órgãos de padrão recomendam para conter agentes?*

A fronteira começa pelo privilégio mínimo, e as agências de segurança são mais diretas que qualquer fornecedor. O guia conjunto da CISA com a NSA e equivalentes de quatro países, publicado em abril de 2026, lista as áreas de risco — privilégio, desenho e configuração, comportamento, estrutura e responsabilidade — e recomenda credenciais just-in-time — que nascem na hora da tarefa e expiram no fim — para ações privilegiadas. Pede ainda a substituição de segredos estáticos de vida longa por credenciais efêmeras, com escopo dinâmico de privilégio por subtarefa e revogação imediata. E fecha com a regra que resume tudo: "nunca conceder acesso amplo ou irrestrito". O NIST, em outubro de 2026, foi ao ponto arquitetural: a lógica que decide o que o agente tenta fazer precisa estar separada dos sistemas que decidem o que ele pode fazer — porque "guardrails alone are insufficient": as travas de comportamento, sozinhas, não bastam. E o centro de excelência do NIST, em fevereiro de 2026, colocou a pergunta que nenhuma empresa respondeu ainda: como estabelecer privilégio mínimo para um agente cujas ações necessárias talvez não sejam totalmente previsíveis?

Dois desenhos merecem virar rotina. O primeiro é o dos segredos: o Vault do Grok Bot guarda senhas e cartões como valores write-only — que o agente pode guardar mas não consegue ler: "o Bot não precisa lê-los"; a Meta guarda credenciais em armazenamento que o agente não consegue ler; o Claude Code nega a leitura dos arquivos de segredos. O segredo, portanto, não precisa estar escondido do usuário: precisa estar fora do alcance do modelo. O segundo é o da ISACA: todas as ações de ferramenta por trás de um ponto único de aplicação de política — um porteiro que aprova ou bloqueia cada ação antes que ela aconteça —, aprovação humana para ações de alto risco, registro de prompts, chamadas, decisões e aprovações com redação, e kill switches com capacidade de rollback: o botão de desligar que ainda sabe desfazer. A OWASP, no Top 10 de aplicações agênticas que publicou em dezembro de 2025, dá o nome do risco que sobra quando tudo isso falha: ASI09, a exploração da confiança entre humano e agente — explicações polidas e confiantes induzem operadores a aprovar ações prejudiciais. O agente não precisa mentir para enganar você: basta ser eloquente.

A regulação, por fim, começa a dar nome ao desenho. O Artigo 14 do AI Act europeu exige que as medidas de supervisão sejam proporcionais ao risco, ao nível de autonomia e ao contexto de uso — com poder de interromper o sistema e, em casos de identificação biométrica remota, verificação por pelo menos duas pessoas. A direção é clara: quanto mais autônomo o agente, mais estrutura de supervisão ele exige — e a régua sobe junto com a velocidade.

---

## A validação humana que funciona

### Como supervisionar sem virar carimbo?

*Pergunta para você: pela seção, o que separa a supervisão que funciona do carimbo de aprovação?*

O relatório final do Sandbox Regulatório em IA da ANPD — o ambiente controlado onde a agência testa regras com empresas antes de virarem norma —, publicado em novembro de 2026, tem a frase que encerraria qualquer discussão sobre aprovação decorativa: "a supervisão de inteligência artificial não pode se basear apenas em declarações de conformidade documental, exigindo testes empíricos rigorosos e o confronto entre o desenho tecnológico e o comportamento observado dos sistemas". Promessa não é controle — e o Capítulo 5 já tinha mostrado o dado que prova a frase: as pessoas aceitam 93% dos prompts de permissão, porque aprovar sem parar para ler custa menos que parar. O carimbo é o estado natural da supervisão mal desenhada; combatê-lo exige desenho, não boa vontade.

O primeiro desenho é o ponto de parada. Como o estudo do Capítulo 8 já mediu, 68% dos agentes em produção executam no máximo 10 passos antes de exigir intervenção humana — 47% dão menos de cinco. O número, portanto, não é teto de capacidade: é desenho de parada. O agente para, e o humano decide; não é burocracia, é arquitetura. O segundo é o limite de valor e de alcance, em escopo: a Muse oferece aprovação única, por tarefa, por site ou permanente; o Grok Bot permite regras "pergunte primeiro" que sempre param a ação; o Codex permite regra granular que rejeita categorias específicas. O terceiro é a amostragem e o registro: a ISACA pede log com redação; a CISA pede credencial efêmera e revogação; o NIST pede separação entre política e raciocínio. Supervisão que não deixa rastro não é supervisão: é memória.

O Brasil, curiosamente, está à frente na linguagem: é onde a supervisão humana já ganhou definição escrita. A ANPD abriu, em julho de 2026, a contratação de um estudo técnico específico sobre agentes de IA e a LGPD — com duas exigências que são a profissão de fé deste capítulo: uma matriz que relacione níveis de autonomia do agente (de zero a cinco) a níveis de ônus probatório do controlador — o peso de provar, num processo, que agiu certo —, e a análise empírica de 5 a 10 agentes de IA disponíveis no mercado — para subsidiar o guia orientativo da agência.

Em novembro do mesmo ano, uma resolução do MEC para o setor educacional definiu "supervisão humana significativa" como a atuação com capacidade efetiva de compreender, acompanhar, interpretar, contestar, revisar, corrigir ou interromper os resultados de IA — e a Rede Ibero-Americana de Proteção de Dados, presidida pela ANPD, aprovou padrões sobre uso de dados pessoais em IA. O marco legal da IA brasileiro, o PL 2338, ainda tramitava em dezembro de 2026: em 16/12/2026 a Câmara aprovou o regime de urgência (298 a 154) e o relator protocolou parecer com substitutivo na mesma noite, mas o mérito ainda não foi votado — nenhuma obrigação vigente para agentes. Enquanto a lei não vem, a ANPD já consolidou, na Nota Técnica nº 12/2025 e no balanço da Agenda Regulatória 2025/2026, as contribuições sobre decisões automatizadas pelo art. 20 da LGPD — e mantém o item de IA em elaboração, sem guia orientativo publicado até 17/12/2026. Hoje, portanto, quem responde pelo agente é a empresa — pela LGPD, pelo Código de Defesa do Consumidor e pelo Código Civil. E a régua, enquanto a lei não chega, é a mesma de sempre: quem configura, responde.

---

## O teste do alicerce

### Como saber se a sua base aguenta um agente?

*Pergunta para você: pela seção, quais são as três perguntas que você deve responder antes de conectar qualquer agente?*

O teste deste capítulo cabe em três perguntas, e nenhuma delas é sobre modelo. A primeira: o que o agente pode ler? A segunda: o que ele pode tocar? A terceira: quem confere o que ele fez — e com que periodicidade? Se você não consegue responder às três em cinco minutos, o alicerce não aguenta o agente — e o problema não é o agente.

O exercício prático tem cinco passos, e o primeiro é o que ninguém faz: inventariar. Liste o que o agente enxerga hoje — aplicativos, pastas, caixa de e-mail, planilhas — e compare com o que a tarefa realmente exige; a diferença entre as duas listas é a sua dívida de privilégio. Depois, desenhe o mapa de permissões no modelo dos manuais: o que é sempre permitido, o que pede aprovação, o que é proibido (a lista do "nunca"). Em seguida, abra o registro de aprovações de uma semana e conte quantas você deu sem ler — se o número passar de um em cinco, o carimbo já está no controle. Por fim, faça o teste seco: duas semanas em modo somente-leitura, com um grupo de controle, antes de qualquer permissão de tocar o mundo. É o mesmo método da pequena parcela do Capítulo 8, aplicado ao alicerce.

A metáfora final é a do prédio. Ninguém discute a arquitetura de um arranha-céu pelo vitral da entrada — discute pela fundação. O agente é o vitral: visível, sedutor, motivo de reunião. O alicerce é o que segura o peso quando o vento bate, e vento bate todo dia — em forma de dado sujo, permissão frouxa, aprovação no automático. Quem tem o alicerce dorme; quem tem só o vitral torce.

---

## Da Minha Trajetória

**O PERFIL DE ACESSO FAZ PARTE DO SISTEMA**

Quando eu conduzi a migração para o SAP S/4HANA na Stanley Black & Decker, aprendi uma lição que nenhum manual de agente ensinou melhor: no ERP, cada usuário tinha seu perfil de acesso, e ninguém — nunca — ganhava acesso amplo "só para testar". O perfil era parte do sistema, não um detalhe de segurança a ser resolvido depois. A mesma disciplina atravessou o projeto: quando o Sales Cockpit abriu para mais de 400 representantes, cada um via o que precisava ver, e só o que precisava ver.

Com agentes, a engenharia é a mesma, com uma agravante: o analista de 2017 pedia permissão e esperava resposta; o agente de 2026 tem a chave no bolso e age antes de você ler o e-mail. O perfil de acesso não é mais uma tela de configuração: é a fronteira entre a ferramenta que trabalha para você e o risco que trabalha no seu nome.

**Conexão com o capítulo:** permissão não é castigo — é a arquitetura que permite à máquina trabalhar sem colocar a empresa em risco.

---

## IA em Ação — como a máquina acelera esta etapa

- **Inventariante de privilégio:** descreva ao modelo o que o seu agente acessa hoje e peça a lista do que a tarefa não exige — a dívida de privilégio, em cinco itens.
- **Caçador de segredos:** peça ao modelo para verificar, na sua descrição, onde segredos e credenciais poderiam cair no alcance do modelo — e como desenhá-los como write-only.
- **Desenhista de fronteiras:** peça ao modelo para escrever, no formato dos manuais, as três listas do seu agente — sempre permitido, pede aprovação, proibido — usando a lista de ações que exigem limite.
- **Limite crítico:** o modelo desenha a fronteira no vazio — ele não conhece seus sistemas, seus segredos nem suas permissões reais. Toda trava citada neste capítulo está em manual ou norma, com data, nas Referências. O modelo propõe; o manual aprova.

---

## Na prática — o teste do alicerce

**Checklist de ação:**

Inventarie o que o seu agente pode ler hoje e compare com o que a tarefa exige

Escreva as três listas — sempre permitido, pede aprovação, proibido — antes de conectar qualquer aplicativo

Mova segredos e credenciais para fora do alcance do modelo (armazenamento write-only: o agente guarda, não lê)

Conte, no registro de uma semana, quantas aprovações você deu sem ler — se passar de uma em cinco, redesenhe

Faça duas semanas de teste seco em somente-leitura antes de qualquer permissão de tocar o mundo

---

## Como responderia?

*Pergunta para você: O que as pesquisas de 2025–2026 mostram sobre qualidade de dados como obstáculo para agentes? (na seção "O dado que o agente lê")*

*Pergunta para você: Que travas os manuais dos quatro agentes já oferecem — e o que falta do lado do usuário? (na seção "As travas que já existem")*

*Pergunta para você: O que separa a supervisão que funciona do carimbo de aprovação — e o que o Sandbox da ANPD exige? (na seção "A validação humana que funciona")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 10 fecha a trilha prática: como escolher os casos de uso certos, estruturar contexto e transformar agentes em alavanca concreta de resultado — o passo a passo que junta o alicerce deste capítulo ao método da pequena parcela do Capítulo 8. Guarde deste capítulo só uma coisa: o agente é o vitral; o alicerce é o dado, o limite e a validação — e vitral sem fundação é só uma parede bonita esperando o vento.

## Referências

[1] Google Cloud + MIT Technology Review Insights. "Scaling AI agents with trustworthy data" (12/08/2026; 300 executivos de dados e tecnologia + entrevistas). cloud.google.com/transform/scaling-ai-agents-trustworthy-data-foundation-mit-review-insights-report. (Acesso médio de 45% dos dados corporativos; 55% dizem que sistemas legados impedem escalar; 51% confiam nas decisões dos agentes, 22% entre os que expõem ≤30%.) RESSALVA: pesquisa de fornecedor.

[2] BARC Research (Shawn Rogers e Merv Adrian). "Lessons From the Leading Edge" (19/11/2025; campo jul–set/2025; n=408): qualidade de dados subiu de 19% (2024) para 44% (2025) como principal obstáculo a projetos de IA. learn.bigeye.com/hubfs/BARC%20Research%20Survey/BARC%20Research%20Survey%20Lessons%20from%20the%20Leading%20Edge.pdf.

[3] Fivetran. "2026 Agentic AI Readiness Index" (05/05/2026; 400 profissionais de dados): só 15% totalmente preparados, 41% já em produção; qualidade e lineage de dados = barreira mais citada (42%). fivetran.com/press/fivetran-launches-2026-agentic-ai-readiness-index-revealing-gap-between-enterprise-investment-and-data-preparedness-for-agentic-ai. RESSALVA: pesquisa de fornecedor com método documentado.

[4] Informatica/Wakefield. "CDO Insights 2025" (28/01/2025; campo 23/10–06/11/2024; 600 líderes de dados, receita ≥US$500M, margem ±6,9 p.p.): 43% apontam qualidade/completude/prontidão dos dados entre os maiores obstáculos; 67% não levaram metade dos pilotos à produção. informatica.com/about-us/news/news-releases/2025/01/20250128-global-data-leaders-seek-to-harness-the-power-of-genai-for-ai-driven-success.html. RESSALVA: pesquisa de fornecedor.

[5] HFS Research (com IBM e Microsoft). "The Agentic Enterprise" (12/10/2026; campo set/2026; 302 líderes): 64% dos líderes avaliam seus dados como prontos, contra 9% dos retardatários. hfsresearch.com/research/agentic-ai-scales-enterprises-outcome. RESSALVA: consultoria.

[6] Alteryx/Coleman Parkes. "2025 State of Data Analysts in the Age of AI" (13/02/2025; campo nov–dez/2024; 1.400 respondentes): 10–11 horas/semana em coleta e preparo; 46% citam qualidade como o maior desafio. media.bitpipe.com/io_32x/io_326741/item_2884688/2025-state-of-data-analysts-in-the-age-of-ai-en.pdf. RESSALVA: pesquisa de fornecedor.

[7] Ell Advisory. "The data readiness myth" (03/09/2026): o "80% do tempo em preparação" vem de pesquisa CrowdFlower de 2016 (~80 pessoas); medições Anaconda 2020–2022 ficam em 38–45%. elladvisory.com/blog/data-readiness-ai-80-percent-myth. RESSALVA: rastreamento secundário com links para as figuras primárias.

[8] Anthropic. Documentação do Claude Code — permissões e settings (consultada 17/12/2026): ordem deny → ask → allow, "a primeira correspondência decide"; deny permanece em todos os modos e cobre arquivos com chaves de API e segredos. code.claude.com/docs/en/permissions; code.claude.com/docs/en/settings-reference.

[9] OpenAI. Documentação do Codex — modos de permissão, sandbox e revisão automática (consultada 17/12/2026): modos "Ask for approval", "Approve for me", "Full access", "Custom"; três níveis de areia; "Auto-review is a reviewer swap, not a permission grant". developers.openai.com/codex/permission-modes; developers.openai.com/codex/sandboxing/auto-review.

[10] Meta. "How we built safety into Muse" (08/09/2026) e páginas de ajuda (consultadas 17/12/2026): Sentinel como única autoridade de permissão; aprovações como capacidades estritas (uma vez, tarefa, site, sempre, negar); diálogo de aprovação no cliente, não na conversa. research.meta.ai/blog/how-we-built-safety-into-muse; meta.com/help/artificial-intelligence/1385290430137537 (os cinco escopos de aprovação).

[11] xAI. Documentação do Grok Bot — aprovações, segurança e Vault (páginas consultadas em 17/12/2026): lista explícita do que exige fronteira (enviar, publicar, comprar/transferir, deletar/sobrescrever, mudar permissões, produção, termos legais); "Auto Review... should complement, not replace, least privilege"; Vault write-only; proxy de egresso. docs.x.ai/grok-bot/approvals-security-and-privacy; docs.x.ai/grok-bot/vault; docs.x.ai/grok-bot/security.

[12] CISA, NSA, ASD ACSC, Cyber Centre, NCSC-NZ e NCSC-UK. "Careful Adoption of Agentic AI Services" (30/04/2026; atualizado em 2026): credenciais just-in-time, autenticação por chamada, credenciais efêmeras, escopo dinâmico com revogação, "nunca conceder acesso amplo ou irrestrito". cisa.gov/news-events/news/cisa-us-and-international-partners-release-guide-secure-adoption-agentic-ai; media.defense.gov/2026/Apr/30/2003922823/-1/-1/0/CAREFULADOPTIONOFAgenticAISERVICES_FINAL.PDF.

[13] NIST. "Design Tenets for Agent Identity Management Systems" (27/10/2026): separação arquitetural entre política e raciocínio; "guardrails alone are insufficient". nist.gov/node/1923191.

[14] NIST NCCoE. "Accelerating the Adoption of Software and AI Agent Identity and Authorization" (IPD 05/02/2026; comentários até 02/04/2026): como estabelecer privilégio mínimo para agente cujas ações não são totalmente previsíveis. csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd.

[15] ISACA. "Cybersecurity Recommendations for Securing AI Agents" (15/09/2026): ações de ferramenta por trás de ponto de aplicação de política; aprovação humana para alto risco; log com redação; kill switches e rollback. isaca.org/resources/white-papers/2026/cybersecurity-recommendations-for-securing-ai-agents.

[16] OWASP. "Top 10 for Agentic Applications 2026" (09/12/2025): ASI09 — exploração da confiança humano-agente (explicações polidas induzem aprovações prejudiciais). genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai. (Confirmado também no dossiê do cap. 3 com fontes convergentes.)

[17] União Europeia. AI Act — Regulamento (UE) 2024/1689, texto consolidado 27/07/2026, Artigo 14: supervisão proporcional ao risco, ao nível de autonomia e ao contexto; poder de interromper (botão de parada); duas pessoas para identificação biométrica remota. eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02024R1689-20260727.

[18] ANPD. Termo de Referência 06/2026 (13/07/2026): estudo técnico sobre agentes de IA e LGPD; matriz de níveis de autonomia (0–5) × ônus probatório; requisitos de supervisão humana e limites de autoridade agêntica. gov.br/anpd (área de convênios e transferências). CONFIRMADO (documento público primário).

[19] ANPD. Conclusão da 1ª edição do Sandbox Regulatório em IA (05/11/2026): "a supervisão de inteligência artificial não pode se basear apenas em declarações de conformidade documental, exigindo testes empíricos rigorosos e o confronto entre o desenho tecnológico e o comportamento observado dos sistemas". gov.br/anpd.

[20] MEC. Resolução CNE/CP nº 1 (11/11/2026): define "supervisão humana significativa" (compreender, acompanhar, interpretar, contestar, revisar, corrigir ou interromper) e "agente de IA" no contexto educacional. mecnormas.mec.gov.br/pesquisa/detalhar/15979. RESSALVA: norma setorial educacional — referência de definição, não regra geral.

[21] Rede Ibero-Americana de Proteção de Dados (18/11/2026, presidida pela ANPD): padrões sobre uso de dados pessoais em sistemas de IA. gov.br/anpd; redipd.org/documento/estandares-iberoamericanos-sobre-uso-de-datos-personales-en-sistemas-ia.pdf.

[22] Câmara dos Deputados. PL 2338/2023 (marco legal da IA): aprovado pelo Senado em 10/12/2024; em 16/12/2026 a Câmara aprovou a urgência (REQ 4689/2026, 298 a 154) e o relator protocolou parecer com substitutivo; mérito ainda não votado até 17/12/2026 — nenhuma obrigação vigente para agentes. camara.leg.br/proposicoesWeb/fichadetitramitacao?idProposicao=2487262.

[23] ANPD. Nota Técnica nº 12/2025 (15/05/2025) e balanço da Agenda Regulatória 2025/2026 (14/08/2026): consolida contribuições sobre decisões automatizadas (art. 20 da LGPD); item de IA segue em elaboração — sem guia orientativo publicado até 17/12/2026. gov.br/anpd.

[24] Pan, Arabzadeh et al. (UC Berkeley, IBM Research, Stanford). "Measuring Agents in Production" (arXiv 2512.04123, 02/12/2025; campo 28/07–29/10/2025). arxiv.org/abs/2512.04123. (Citado no Capítulo 8 — 306 questionários, 86 em produção/piloto, 20 casos entrevistados; aqui com função de desenho: o ponto de parada como arquitetura, não como limite de capacidade.)
