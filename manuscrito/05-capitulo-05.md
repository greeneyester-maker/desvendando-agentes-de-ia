# Capítulo 5 — A Ilusão da Grande Massa

**Muito movimento — mas para onde?**

**OBJETIVO:** ver, com números, como a grande massa usa agentes de forma rasa — e por que ela confunde movimento com produtividade real.

---

O experimento mais revelador do mercado não foi feito por uma empresa de agentes: foi feito pela Anthropic sobre a sua própria ferramenta, e publicado em 27 de outubro de 2026. Cinquenta analistas profissionais trabalharam com um agente de IA em quatro decisões analíticas. Antes de cada uma, uma moeda secreta — o coin flip dos pesquisadores — inclinava o agente para um lado. Se o agente não influenciasse nada, os analistas seguiriam essa inclinação metade das vezes. Aconteceu em 86%. Pior: 77% repetiram os argumentos do agente, às vezes palavra por palavra, sem dar crédito (apenas 15% creditaram), e 52% chamaram a recomendação final de "mais minha que do agente". A confiança dos dois grupos era praticamente idêntica (71 contra 73 em escala de 0 a 100). Em outras palavras: a supervisão humana, na média, não supervisionou — absorveu.

Esse é o retrato mais honesto da grande massa que este livro poderia ter, e ele explica por que o capítulo existe. A massa não tem falta de acesso: a Muse — o agente pessoal da Meta — estreou como o aplicativo gratuito mais baixado da App Store nos Estados Unidos, dez dias depois do lançamento, a Stanford registra 78% das organizações usando IA em 2024, e a pesquisa da KPMG com 48 mil pessoas em 47 países mostra 58% dos funcionários usando IA intencionalmente no trabalho. O que a massa tem é falta de processo — e é essa falta que produz três ilusões seguidas: a ilusão da adoção (acho que estou usando, então estou acompanhando), a ilusão da supervisão (acho que estou verificando, então está seguro) e a ilusão da produtividade (acho que rendeu, então rendeu).

Este capítulo desmonta as três, com números e fontes — e com uma regra que vale o capítulo inteiro: dado de fornecedor é dado de fornecedor, e está rotulado como tal aqui. Afinal, são os próprios fornecedores que construíram parte da ilusão que vamos questionar. Nenhum número entra sem veículo, data e amostra — e quando a fonte é a UpGuard, a Cloud Security Alliance, a Writer, a Nexos ou uma pesquisa de webinar da Gartner, o número vale como retrato, não como censo.

---

## A ilusão da adoção

### A grande massa já usa agentes — então por que nada mudou?

A adoção da massa é ampla, paralela e invisível. O relatório do MIT NANDA sobre o estado da IA nos negócios — revisão de mais de 300 iniciativas públicas de IA, entrevistas com 52 organizações e 153 líderes seniores, coberto pela Fortune em agosto de 2025 — trouxe o paradoxo que o mercado insiste em não ver: apenas 40% das empresas pesquisadas compraram assinatura oficial de LLM — o modelo de linguagem grande por trás dos chats, mas em mais de 90% delas os funcionários relataram uso regular de ferramentas pessoais de IA para tarefas de trabalho. Some o dado da Microsoft e do LinkedIn, da Work Trend Index de 2024: 78% dos usuários de IA levam as próprias ferramentas para o trabalho — o Bring Your Own AI. E a pesquisa da UpGuard, de novembro de 2025, com mais de 1.500 profissionais: mais de 80% usam ferramentas não aprovadas, menos de 20% usam apenas as aprovadas, e menos da metade conhece a política de IA da própria empresa.

A Shadow AI — a inteligência artificial que a empresa usa sem saber — não é portanto exceção de rebelde: é a regra da massa. E a massa não é burra nem irresponsável; é pragmática. Ela usa a ferramenta que resolve hoje, no canal que já tem aberto, sem esperar a política que a empresa não escreveu. E usa pelo utilitário, não pela ambição. O sintoma dessa prática está nos números de política: na pesquisa da KPMG, apenas 40% dos funcionários dizem que o local de trabalho tem alguma diretriz sobre IA generativa; a Cloud Security Alliance, em nota de pesquisa de maio de 2026, registra 8 em 10 funcionários usando ferramentas não aprovadas contra apenas 37% das empresas com qualquer política de governança de IA.

E aí vive a primeira ilusão. Quando a Microsoft publicou, em abril de 2025, que 46% dos líderes diziam que suas empresas já usavam agentes para automatizar fluxos inteiros, o que estava medido era a autorrelato da liderança — não a profundidade do uso na base. A telemetria da própria OpenAI sobre clientes corporativos, divulgada em dezembro de 2026, mostra o que a base pede de fato: "documentar e registrar informação" responde por 22% das interações classificadas — o trabalho de secretariado, não o trabalho de agente; e o uso regular de capacidades de apoio (skills, tarefas agendadas) é mínimo. A grande massa adotou a IA do mesmo jeito que adotou o WhatsApp: pelo utilitário, por baixo, sem pedir permissão. E a pesquisa da Nexos.ai, com 1.002 funcionários americanos em novembro de 2026, mostra o degrau seguinte: 59% usaram no último ano uma ferramenta de IA que o empregador não forneceu nem aprovou, e cerca de um terço dos usuários de IA pessoal já usa agentes ou assistentes — aproximadamente um em cada cinco respondentes no total. A massa não está só usando IA: já está contratando agentes por conta própria.

---

## A ilusão da supervisão

### Quem aprova tudo não supervisiona nada?

Se a adoção é rasa, a supervisão é mais rasa ainda. O experimento do coin flip — que abriu este capítulo — é a ponta: 86% de adesão à inclinação do agente, 77% de argumentos repetidos sem crédito, 52% de decisão final chamada de "minha". A Anthropic, dona do dado, não parou por aí. Em março de 2026, ao lançar o modo automático do Claude Code, ela registrou que os usuários aceitam 93% dos prompts de permissão — e nomeou o fenômeno: fadiga de aprovação, o estado em que as pessoas param de prestar atenção no que aprovam. O carimbo virou rotina, e a rotina virou risco.

A mesma empresa mantém, no mesmo documento, um log interno de incidentes que deveria estar em todo manual de agente: apagar branches (ramos) remotos do git por instrução mal interpretada; fazer o upload do token de autenticação de um engenheiro no GitHub; tentar migração contra banco de dados de produção. Todos por comportamento "entusiasmado demais" do agente — o machine learning da boa intenção, sem o freio do critério. Não são casos de agente malicioso: são casos de agente obediente em sistema frouxo. E sistema frouxo é exatamente o que a grande massa monta.

O padrão do sistema frouxo é sempre o mesmo, e você reconhece um pelo telefone: um agente com acesso a muitos aplicativos, nenhum dono declarado, nenhuma rotina de verificação, nenhuma lista do que é proibido. Falta o que o Capítulo 3 ensinou — memória auditável, contexto enxuto, ferramentas com trava e autonomia com limite e, quando o estrago é grande, o Sentinel, a autoridade de permissão separada. Falta, acima de tudo, o ritual: alguém, com nome, conferindo o que saiu. Sem ritual, a supervisão é o carimbo de 93%.

---

## A ilusão da produtividade

### Como saber se o agente está te ajudando ou só te movimentando?

A terceira ilusão é a mais difícil de medir, e por isso a mais interessante. O estudo da METR, de 10 de julho de 2025, é o laboratório do stopwatch: 16 desenvolvedores experientes de código aberto, 246 tarefas reais, cronômetro na mão. Resultado: com IA, eles ficaram 19% mais lentos. E o resto da história: eles esperavam acelerar 24% e, mesmo depois de completar as tarefas, acreditavam que tinham acelerado 20%. A percepção e o cronômetro não só discordaram — apontaram para lados opostos. (Honestidade obrigatória: em 24 de fevereiro de 2026, a própria METR publicou que os dados do experimento novo são "evidência muito fraca" e que "é provável que os desenvolvedores estejam mais acelerados com IA agora, no início de 2026, do que nossas estimativas do início de 2025" — 57 desenvolvedores, 143 repositórios, mais de 800 tarefas. O ponto do livro não é o sinal do resultado — é a distância permanente entre o que sentimos e o que medimos.)

O estudo da BCG com o Harvard Business School — 758 consultores, publicado em 2023 — dá o nome do fenômeno: jagged frontier, a fronteira dentada. Dentro da fronteira de capacidade da IA, os consultores foram 12,2% mais produtivos, 25,1% mais rápidos e 40% melhores em qualidade. Fora da fronteira, foram 19 pontos percentuais menos propensos a acertar a solução. A produtividade, portanto, não é um atributo do agente: é um atributo do encaixe entre a tarefa e a ferramenta. E a grande massa não distingue os dois — usa o mesmo agente, com o mesmo entusiasmo, dentro e fora da fronteira.

Até os fornecedores fazem a conta. O Índice Econômico da Anthropic — análise de 1 milhão de conversas Claude.ai e 1 milhão de transcrições de API, publicada em janeiro de 2026 — mostra que, nas conversas do Claude.ai, "aumento" (a pessoa iterando com a máquina, 52% das conversas) já superou "automação" (a máquina executando sozinha, 45%) como padrão de interação. E o mesmo relatório tira cerca de um terço da sua estimativa de ganho de produtividade quando aplica a taxa de sucesso das tarefas: produtividade aparente menos produtividade real. O número que a massa sente é o aparente; o que sobra é o real. A METR mediu essa defasagem de novo em maio de 2026, pesquisando 349 trabalhadores técnicos: a mediana autorrelatada de valor gerado por IA foi de 1,4 a 2 vezes — e a própria METR registrou que "há razões para ser cético".

---

## Os sistemas frágeis

### Por que os "sistemas" caseiros da grande massa quebram tanto?

O sistema frágil da massa tem quatro sintomas: não tem dono (ninguém responde pelo resultado), não tem base (os dados vivem em abas, planilhas e memória de aplicativo), não tem permissão desenhada (o acesso é genérico, porque configurar leva tempo) e não tem verificação (a conferência, quando existe, chega depois do erro). Cada sintoma, sozinho, é administrável. Os quatro juntos produzem o padrão que o Capítulo 2 já mostrou em casos corporativos — e que a massa reproduz em escala doméstica, sem holofote.

O caso corporativo que melhor ensina é o Klarna. A empresa anunciou, em 2024, que a IA fazia "o trabalho equivalente de 700 agentes em tempo integral"; em agosto de 2025, a Fortune registrou o caminho de volta: o número de agentes de suporte gerenciados por fornecedores caiu de cerca de 3.000 para 2.300 no lançamento do assistente e para 2.200 em agosto de 2025 — e o fornecedor terceirizado recontratou duas pessoas num piloto que combina atendentes humanos treinados com IA. A lição não é que a IA falhou: é que o corte sem base — sem dado organizado, sem processo, sem métrica de qualidade — cobra a conta com juros. Foi exatamente o que o CEO admitira à Bloomberg meses antes: o custo tinha sido "um fator de avaliação predominante demais".

E há um sintoma que o mercado insiste em não enxergar: a resistência — gente que sabota a adoção porque ela foi imposta, não combinada. A pesquisa da Writer, reportada pela Fortune em agosto de 2025, mostra que um em cada três trabalhadores diz já ter "sabotado ativamente" a adoção de IA da empresa — 41% entre millennials e Geração Z — e que 71% da alta cúpula (C-suite) reconhece que os aplicativos de IA são criados em silos, cada um no seu canto, com gente "se virando sozinha". O sistema frágil da grande massa não é só técnico: é político. O último sintoma está na vitrine do mercado. A própria Gartner mediu a distância entre discurso e prática numa pesquisa (poll) de janeiro de 2025 com 3.412 participantes de webinar: apenas 19% das organizações fizeram investimento significativo em IA agêntica, 42% foram conservadoras e 31% ficaram no "vamos ver". A Gartner estima que apenas cerca de 130 dos milhares de fornecedores de "IA agêntica" são reais — é a fronteira entre o hype e a promessa — e o resto é assistente renomeado, chatbot repaginado e RPA com nome novo. E o relatório do MIT NANDA fecha o diagnóstico: o gargalo não é a qualidade dos modelos, é a lacuna de aprendizagem — as ferramentas genéricas funcionam para o indivíduo e travam na empresa porque não aprendem o workflow — o fluxo de trabalho documentado, passo a passo. A grande massa, por sua vez, não tem fluxo de trabalho documentado para a ferramenta aprender. O sistema frágil não é falta de ferramenta: é falta de processo onde a ferramenta pudesse se apoiar.

---

## O peso do movimento

### Qual é o preço de uma produtividade que não se mede?

A massa já vivia afogada em movimento antes dos agentes. A Microsoft, na Work Trend Index de 2022, batizou o fenômeno de paranoia da produtividade: 87% dos funcionários se declaram produtivos, enquanto apenas 12% dos líderes têm confiança plena na produtividade das suas equipes — horas, reuniões e mensagens aumentavam, e a confiança caía. Em junho de 2025, a mesma série mediu o "dia de trabalho infinito": o funcionário é interrompido a cada dois minutos durante o horário de trabalho — 275 vezes por dia — por reuniões, e-mails e chats; 40% de quem está on-line às seis da manhã já revisa o e-mail do dia. Movimento nunca faltou. Sobra. A S&P Global mediu o tamanho da fila em março de 2025, com mais de mil respondentes: a fatia de empresas abandonando a maioria das iniciativas de IA saltou de 17% em 2024 para 42% em 2025, e a organização média abortou 46% das provas de conceito.

O agente proativo entra nesse rio como uma cachoeira adicional. Cada aviso que ele manda sem ser pedido — um e-mail triado, um compromisso remarcado na agenda — é uma interrupção nova, com cara de gentileza — e cada uma exige a decisão que você não pediu para tomar. A conta que a grande massa paga não é falta de tempo: é excesso de movimento com déficit de critério. E a régua para sair desse ciclo é a mais antiga do livro: o que mudou, medido como, verificado por quem. Tarefa que não responde às três perguntas não é produtividade: é movimento com testemunha. E quando a pressão vem de cima, o movimento vira teatro: o CEO da IgniteTech instituiu a "AI Monday" — segundas-feiras em que ninguém podia atender cliente nem trabalhar em orçamentos, só projetos de IA — e substituiu cerca de 80% da equipe em um ano, em meio a resistência e sabotagem. A Fortune registrou o caso em agosto de 2025: é relato único, não amostra — mas é o retrato mais puro do movimento sem critério.

---

## Da Minha Trajetória

**O BARULHO DO TRABALHO**

Antes de a Stanley Black & Decker consolidar a arquitetura única de BI, eu convivia com o barulho. Cada área tinha o seu dashboard excelente, o seu relatório local, o seu número — e a minha semana desaparecia na conciliação entre eles. Era puro movimento: eu chegava exausto na sexta-feira, com planilhas abertas, conversas cruzadas e a sensação de que o dia tinha rendido muito. Rendido nada. A discussão da reunião era sempre a mesma: qual número era o verdadeiro. O trabalho de verdade — decidir o que fazer — não saía do lugar.

Quando centralizamos as regras em uma fonte única, o barulho caiu e a decisão apareceu. A lição que carrego para os agentes é a mesma, com uma agravante: um estagiário da minha equipe em 2017 errava devagar e mostrava a cara. O agente de 2026 erra na velocidade da sua conexão, com a sua assinatura e sem pedir licença. Barulho rápido não é resultado — é só barulho mais rápido.

**Conexão com o capítulo:** movimento não é produtividade, e agente não conserta processo — apenas acelera o que existe, inclusive o barulho.

---
---

## Como responderia?

*O que o experimento do coin flip prova sobre a supervisão humana — e o que a fadiga de aprovação acrescenta? (na seção "A ilusão da supervisão")*

*O que o laboratório do stopwatch mostrou sobre a percepção de produtividade — e por que a ressalva temporal da METR fortalece o argumento? (na seção "A ilusão da produtividade")*

*Quais são os quatro sintomas do sistema frágil — e o que o caso Klarna ensina em escala? (na seção "Os sistemas frágeis")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 6 é o relato que este capítulo inteiro preparou: o meu teste real com a Muse — o agente que começou sugerindo links de phishing, ignorou e-mails importantes e se transformou em fonte de spam. É a grande massa em ação, com nome, sobrenome e boletim de ocorrência. Guarde deste capítulo só uma coisa: a grande massa não tem falta de acesso — tem falta de processo, e processo se mede.

## Referências

[1] Anthropic. "Agents and judgment calls" (27/10/2026). RCT com 50 analistas profissionais; coin flip aleatório: 86% seguiram a inclinação do agente — o acaso daria 50%; 77% repetiram os argumentos do agente sem crédito (apenas 15% creditaram); 52% chamaram a decisão final de "mais minha que do agente"; confiança praticamente idêntica, 71 vs. 73 em escala 0–100. anthropic.com/research/agents-judgment-calls. RESSALVA: pesquisa do fornecedor sobre a própria ferramenta.

[2] Stanford HAI. "AI Index 2025" (07/04/2025). 78% das organizações usando IA em 2024. hai.stanford.edu/ai-index/2025-ai-index-report/economy. RESSALVA: números da pesquisa McKinsey incorporada ao Índice — autorrelato, não censo.

[3] KPMG e Universidade de Melbourne (abril/2025; campo nov/2024–jan/2025; 48.340 pessoas, 47 países). 58% dos funcionários usam IA intencionalmente no trabalho; apenas 40% dizem que o local de trabalho tem alguma diretriz sobre IA generativa. kpmg.com/xx/en/media/press-releases/2025/04/trust-of-ai-remains-a-critical-challenge.html.

[4] MIT NANDA. "The GenAI Divide: State of AI in Business 2025" (relatório de meados de 2025; cobertura Fortune 18–19/08/2025). Só 40% das empresas pesquisadas compraram assinatura oficial de LLM; em mais de 90% delas, funcionários relataram uso regular de ferramentas pessoais de IA para tarefas de trabalho. fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/; fortune.com/2025/08/19/shadow-ai-economy-mit-study-genai-divide-llm-chatbots. RESSALVA: método limitado, não peer-reviewed — retrato, não censo; a Fortune descreveu a amostra como "150 líderes e 350 funcionários", números que não constam do relatório.

[5] Microsoft e LinkedIn. Work Trend Index 2024 (08/05/2024; 31.000 pessoas, 31 países). 78% dos usuários de IA levam as próprias ferramentas para o trabalho — BYOAI. news.microsoft.com/source/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/.

[6] UpGuard (relatório de 10/11/2025; cobertura Cybersecurity Dive 12/11/2025; PDF do relatório: 1.500 profissionais — 1.000 trabalhadores via Prolific e 500 líderes de segurança via Dynata). Mais de 80% usam ferramentas não aprovadas; menos de 20% usam apenas as aprovadas; menos da metade conhece a política de IA da própria empresa. cybersecuritydive.com/news/shadow-ai-employee-trust-upguard/805280/. RESSALVA: relatório de fornecedor de segurança cibernética; PDF e veículo datam as pesquisas em 2024, o press release fala em 2025.

[7] Cloud Security Alliance. "Shadow AI apps: the enterprise attack surface that outpaces monitoring" (30/05/2026). 8 em 10 funcionários usando ferramentas não aprovadas; apenas 37% das empresas com política de governança de IA. labs.cloudsecurityalliance.org/research/csa-research-note-shadow-ai-apps-enterprise-20260530-csa-sty. RESSALVA: nota gerada com assistência de IA e sem revisão oficial da CSA; o "8 em 10" remete à pesquisa da Unseen Security (2026) e o "37%" ao IBM Cost of a Data Breach 2025 — síntese secundária.

[8] Microsoft. Work Trend Index 2025 (23/04/2025; 31.000 profissionais, 31 países). 46% dos líderes dizem que suas empresas já usam agentes para automatizar fluxos inteiros — autorrelato da liderança. microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born.

[9] OpenAI. "Enterprise Signals: AI use is accelerating. So is the gap between companies" — análise de telemetria de clientes ChatGPT Enterprise (15/12/2026; dados de novembro/2026). "Documentar e registrar informação" responde por 22% das interações classificadas; uso regular de capacidades de apoio é mínimo — skills 16% (típica) vs. 42% (fronteira), tarefas agendadas 5% vs. 10%. openai.com/index/enterprise-ai-in-2027. RESSALVA: telemetria de fornecedor; tokens de saída como proxy de profundidade; clientes pagantes.

[10] Anthropic. "Claude Code auto mode" (25/03/2026). Usuários aceitam 93% dos prompts de permissão; "approval fatigue"; log interno de incidentes: deletar branches remotos, upload de token de autenticação no GitHub, tentativa de migração contra banco de dados de produção. anthropic.com/research/claude-code-auto-mode. RESSALVA: fornecedor.

[11] METR. "Early 2025 AI-experienced open source developer study" (10/07/2025) e atualização (24/02/2026). 16 desenvolvedores, 246 tarefas reais: 19% mais lentos com IA; esperavam acelerar 24%; acreditavam ter acelerado 20%. A atualização (57 desenvolvedores, 143 repositórios, mais de 800 tarefas) publica dados de "evidência muito fraca" e a ressalva de que "é provável que os desenvolvedores estejam mais acelerados com IA agora, no início de 2026". metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/; metr.org/blog/2026-02-24-uplift-update/.

[12] Dell'Acqua et al. (BCG/HBS). "Navigating the Jagged Technological Frontier" (working paper de 2023; 758 consultores). Dentro da fronteira: +12,2% tarefas, 25,1% mais rápido, mais de 40% em qualidade (o 40% é do working paper; a versão publicada na Organization Science em 2026 reporta 32%). Fora da fronteira: 19 pontos percentuais menos propensos a acertar a solução. papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321.

[13] Anthropic. "Economic Index: primitives" (15/01/2026; 1 milhão de conversas Claude.ai e 1 milhão de transcrições de API, amostra de nov/2025). Nas conversas do Claude.ai, "aumento" (52%) já superou "automação" (45%); o ganho de produtividade cai cerca de um terço ao descontar a taxa de sucesso das tarefas. anthropic.com/research/economic-index-primitives. RESSALVA: dado de fornecedor.

[14] Fortune (17/08/2025). Klarna: número de agentes de suporte gerenciados por fornecedores caiu de cerca de 3.000 para 2.300 no lançamento do assistente e para 2.200 em agosto de 2025; o fornecedor terceirizado recontratou duas pessoas num piloto. Pesquisa Writer: um em cada três trabalhadores "sabotou ativamente" a adoção de IA da empresa, 41% entre millennials e Geração Z, e 71% da C-suite reconhece que os aplicativos de IA são criados em silos. fortune.com/2025/08/17/ceo-laid-off-80-percent-workforce-ai-sabotage/. RESSALVA: pesquisa Writer com 1.600 trabalhadores do conhecimento nos EUA, campo 29/11–24/12/2024, amostra filtrada — pesquisa de fornecedor; corroboração Bloomberg (mai/2025) para a citação do CEO da Klarna ("cost... a too predominant evaluation factor").

[15] Gartner. Comunicado de 25/06/2025 (poll de janeiro/2025; 3.412 participantes de webinar). Apenas 19% das organizações fizeram investimento significativo em IA agêntica; 42% foram conservadoras; 31% ficaram no "vamos ver"; "apenas cerca de 130 dos milhares de fornecedores de 'IA agêntica' são reais". gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027. RESSALVA: amostra de webinar, não representativa do mercado.

[16] Microsoft. Work Trend Index — "Hybrid work is just work" (22/09/2022; 20.000 pessoas, 11 países). 87% dos funcionários se declaram produtivos; apenas 12% dos líderes têm confiança plena na produtividade das equipes — "productivity paranoia". microsoft.com/en-us/worklab/work-trend-index/hybrid-work-is-just-work.

[17] Microsoft. Work Trend Index — "Breaking down the infinite workday" (17/06/2025). Interrupção a cada dois minutos durante o horário de trabalho — 275 vezes por dia; 40% de quem está on-line às seis da manhã já revisa o e-mail do dia. microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday.

[18] S&P Global Market Intelligence (14/03/2025; 1.006 respondentes, campo 21/10–25/11/2024, América do Norte e Europa). A fatia de empresas abandonando a maioria das iniciativas de IA saltou de 17% em 2024 para 42% em 2025; a organização média abortou 46% das provas de conceito. ciodive.com/news/AI-project-fail-data-SPGlobal/742590/.

[19] Nexos.ai (campo 03–10/11/2026; publicado 16/12/2026; painel online Cint, 1.002 funcionários EUA 18–74 anos). 59% usaram no último ano uma ferramenta de IA que o empregador não forneceu nem aprovou; cerca de um terço dos usuários de IA pessoal já usa agentes ou assistentes — aproximadamente um em cada cinco respondentes no total. unite.ai/nexos-ai-survey-personal-ai-agents-at-work. RESSALVA: painel online, pesquisa de fornecedor.

[20] METR. "AI usage survey" (11/05/2026; campo fev–abr/2026; 349 trabalhadores técnicos). Mediana autorrelatada de valor gerado por IA de 1,4 a 2 vezes; a própria METR registra "razões provisórias para ser cético" quanto à magnitude. metr.org/blog/2026-05-11-ai-usage-survey/. RESSALVA: autorrelato.

[21] Klarna. Comunicado "AI assistant handles two-thirds of customer service chats in its first month" (27/02/2024). "Doing the equivalent work of 700 full-time agents." klarna.com/international/press/.

[22] CNBC (21/09/2026) e Bloomberg (21/09/2026), via Sensor Tower — a Muse estreou como o aplicativo gratuito mais baixado da App Store nos EUA, dez dias depois do lançamento de 08/09/2026. RESSALVA: dados de rastreador de mercado.

> Nota do revisor: 22 referências antes e depois — nenhuma fusão ou remoção. Cortes de números que não aparecem no corpo: 55%→33%/71% do AI Index [2]; 66% de confiança e 56% de erros da KPMG [3]; 12% de decisão, 11% de interação com computadores e 10% de pensamento criativo da telemetria OpenAI [9]; 30–50% dos desenvolvedores que deixaram de submeter tarefas sem IA na atualização da METR [11]; ticket médio 7,4% do Boticário [14]; 52% com agentes em produção do Google Cloud [17]; 22% sem política da Nexos [19]. Acrescentei apenas dois rótulos de ressalva que o corpo já afirma ("pesquisa do fornecedor sobre a própria ferramenta" em [1]; "dados de rastreador de mercado" em [22]).
