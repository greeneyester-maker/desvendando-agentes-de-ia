# Capítulo 12 — Seção Bônus: O Checklist Antes de Ativar Qualquer Agente

**O que você deveria conferir antes de ligar a chave — e qual resposta obriga você a não ligar?**

**OBJETIVO:** consolidar, em uma página de bolso, os quatro testes que o livro inteiro construiu — dado, limite, supervisão e retorno — com pontuação por bloco e um limiar honesto de "não ative".

---

Se você usar uma única página deste livro, que seja esta. Ela não resume o livro: ela coloca o livro à prova. Cada item abaixo saiu de um capítulo com fonte e data — o dado do Capítulo 9, as travas do Capítulo 9 e do Capítulo 3, o ritual do Capítulo 5 e do Capítulo 6, o método do Capítulo 10 e a régua de medir do Capítulo 8 —, e cada um tem uma resposta que não admite desculpa. A pergunta não é se o agente é bom. A pergunta é se a sua casa aguenta o agente.

O checklist tem quatro blocos e vinte e quatro itens — seis em cada um. Cada item vale 1 ponto, e o máximo é 24. A régua é seca: 20 pontos ou mais, o agente pode ser ligado em modo somente-leitura; de 13 a 19, ele liga depois que você fechar os furos apontados; 12 ou menos, não ative — o problema não é o agente, é o alicerce. Duas regras atravessam tudo: "não sei" vale zero, não vale meio — e um item só vale 1 se todas as suas condições se cumprirem.

A pontuação não é certificado: é fotografia do dia. O mesmo checklist, aplicado daqui a trinta dias, deve dar mais pontos — porque os itens foram feitos para serem fechados, não para decorar. Se a pontuação não subir, o agente não é o que está faltando na sua operação.

---

## Bloco 1 — O dado que o agente lê

### O que o agente enxerga hoje — e o que a tarefa exige?

*Pergunta para você: neste bloco, o que o seu agente pode ler hoje, e o que ele deveria poder ler?*

Este bloco existe porque o dado é o alicerce, e alicerce não se compensa com modelo melhor. A pesquisa da Google Cloud com o MIT Technology Review Insights mediu, em agosto de 2026, que as organizações dão aos agentes acesso a apenas 45% dos seus dados — e que 51% confiam na precisão das decisões dos agentes, número que cai para 22% entre as que expõem 30% ou menos. Agente com metade da empresa na cabeça entrega metade da empresa, com a segurança de quem entregaria tudo.

Os itens:

- **1.1** Eu sei, por escrito, quais sistemas e pastas o agente acessa — e a lista está atualizada
- **1.2** Para cada fonte, existe um dono nomeado, não um time genérico
- **1.3** Os dados que a tarefa precisa existem em fonte aprovada — ninguém vai criar planilha nova para o agente
- **1.4** Eu conheço a qualidade desses dados: o que está completo, o que está defasado, o que ninguém confia
- **1.5** O agente foi testado em modo somente-leitura por pelo menos duas semanas antes de qualquer permissão de escrita
- **1.6** A resposta que o agente dá é verificável: dá para conferir na fonte, não só na conversa

---

## Bloco 2 — O limite do que ele pode tocar

### Qual é a lista do "nunca" — e onde ela está escrita?

*Pergunta para você: neste bloco, o que o seu agente não pode fazer, e quem pode pará-lo?*

Este bloco existe porque as travas já existem — e quase ninguém as abre. Os manuais citados neste livro — Claude Code, Codex, Muse e Grok Bot — trazem lista de permissão, escopos de aprovação, modo protegido (a "areia" dos manuais) e autoridade separada; a CISA, o NIST e a ISACA já transformaram isso em padrão de segurança publicado. O que falta, do lado de cá, é alguém que leia o manual antes de conectar a primeira ferramenta. E a regra que vale para todos os blocos: permissão não pode depender da sua atenção — ela precisa estar no desenho.

Os itens:

- **2.1** Existe uma lista escrita do que o agente nunca pode fazer — sugerir, clicar, enviar, comprar, alterar
- **2.2** As permissões seguem três listas, no modelo dos manuais: sempre permitido, pede aprovação, proibido
- **2.3** Segredos e credenciais estão fora do alcance do modelo — em armazenamento que o agente não consegue ler
- **2.4** Existe um botão de desligar e alguém com autoridade, e o nome dessa pessoa está escrito
- **2.5** As ações de alto risco — dinheiro, exclusão, publicação, mudança em produção — exigem aprovação humana
- **2.6** As permissões têm prazo e escopo: uma vez, por tarefa, por site ou sempre — e alguém revisa a lista

---

## Bloco 3 — A supervisão que não é carimbo

### Quem confere o que o agente fez — e com que periodicidade?

*Pergunta para você: neste bloco, qual é o ritual de verificação — e o que ele faz quando você não está?*

Este bloco existe porque supervisão sem rotina vira carimbo. A Anthropic mediu, em março de 2026, que seus usuários aceitam 93% dos prompts de permissão — a fadiga de aprovação, o estado em que as pessoas param de prestar atenção no que aprovam. E o relatório final do Sandbox Regulatório da ANPD encerrou a discussão em novembro de 2026: a supervisão de inteligência artificial "não pode se basear apenas em declarações de conformidade documental, exigindo testes empíricos rigorosos e o confronto entre o desenho tecnológico e o comportamento observado dos sistemas". Promessa não é controle.

Os itens:

- **3.1** Existe um ritual com horário marcado para conferir o que o agente fez — não uma intenção, um horário
- **3.2** Eu contei, na última semana, quantas aprovações concedi sem ler — e o número não passou de uma em cinco
- **3.3** O registro do que o agente fez existe, é legível e permite reconstruir uma decisão depois
- **3.4** O agente foi testado com uma isca que eu mesmo preparei — link falso, remetente falso, dez minutos
- **3.5** Eu sei qual foi a última coisa que o agente errou — e o que fizemos com isso
- **3.6** Quando o agente errar, o protocolo é registrar: o que ele sugeriu, o que quase foi feito, o que travou

---

## Bloco 4 — O retorno que dá para mostrar

### O que muda no resultado — e como se prova sem sensação?

*Pergunta para você: neste bloco, o que o agente melhorou, e o número que prova?*

Este bloco existe porque a diferença entre o caso medido e o caso anunciado é o método — grupo de controle, escopo declarado, humano com poder de veto. A pesquisa da Upwork Research Institute resumiu o campo em junho de 2026: "a convicção está à frente da prova". E a medida que importa não é o login: é quanto do resultado a pessoa mantém, o que ela desfaz e o que o negócio ganhou.

Os itens:

- **4.1** O caso tem critérios de sucesso escritos antes de ligar o agente — e um conjunto de ground truth para conferir
- **4.2** Existe um grupo de controle ou uma medição antes e depois — não só a sensação de que rendeu
- **4.3** A medição olha o que a pessoa faz com o resultado: quanto do rascunho ela mantém, o que ela desfaz
- **4.4** O caso tem um dono com nome, que responde pelo resultado — não apenas pelo piloto
- **4.5** Existe uma data de decisão: em 30 dias, escalar para escrita, manter em leitura ou arquivar o caso
- **4.6** Eu sei dizer, em uma frase, o que o agente devolveu — e o que ele ainda não devolveu

---

## Da Minha Trajetória

**A CHAVE PENSADA ANTES DA PORTA**

Todos esses itens são velhos conhecidos de quem trabalha com dados. Na Stanley Black & Decker, quando o Sales Cockpit abriu para mais de 400 representantes, a pergunta não foi o que o painel podia mostrar: foi o que cada perfil precisava ver, e só o que precisava ver. A permissão era o produto. Quando a gente errou a mão e abriu demais cedo, o estrago apareceu em semanas — gente vendo dado que não era seu, gente usando número fora do contexto. Quando a gente acertou, o painel viveu anos sem incidente, porque a chave de cada um tinha sido pensada antes da porta.

Com agentes, a engenharia é a mesma, com uma agravante: o painel errado mostrava número errado para quem sabia ler; o agente errado age com o seu nome, na sua caixa de entrada, no seu cliente. A chave tem de ser desenhada antes — e a lista do "nunca", escrita antes. O checklist desta página não é burocracia: é a arquitetura que permite à máquina trabalhar sem colocar a empresa em risco.

**Conexão com o capítulo:** permissão não é castigo — é o que separa a ferramenta que trabalha para você do risco que trabalha no seu nome.

---
---

## Na prática — a régua dos 24 pontos

**Checklist de ação:**

Some os quatro blocos: o máximo é 24 pontos, e "não sei" vale zero

20 ou mais: ligue em somente-leitura, com data marcada para a decisão de escrita

De 13 a 19: feche os furos apontados antes de ligar — e refaça o checklist em 30 dias

12 ou menos: não ative. O problema não é o agente: é o alicerce

Reaplique o checklist daqui a 30 dias. Se a pontuação não subiu, o agente não é o que falta

---

## Como responderia?

*Pergunta para você: O que o seu agente pode ler hoje — e o que ele deveria poder ler? (no bloco "O dado que o agente lê")*

*Pergunta para você: Qual é a lista do "nunca" do seu agente — e quem pode pará-lo? (no bloco "O limite do que ele pode tocar")*

*Pergunta para você: Qual é o ritual de verificação — e o que ele faz quando você não está? (no bloco "A supervisão que não é carimbo")*

*Pergunta para você: O que muda no resultado — e como se prova sem sensação? (no bloco "O retorno que dá para mostrar")*

---

## O que vamos ver no próximo capítulo?

Não há próximo capítulo: o volume termina aqui. O que vem depois é o glossário completo, com os 37 verbetes que o livro marcou ao longo da caminhada, e a página sobre o autor — com as referências verificadas de cada capítulo já no fim de cada um. Se você chegou até aqui, o livro pede uma coisa só: não use o checklist como decoração. Use como porta. E, quando a próxima onda bater — e vai bater —, lembre do filtro do Capítulo 11: o que permanece não é o nome do modelo, é o que você sabe explicar.

---

## Como este livro foi feito

Este volume foi escrito por uma pessoa com uma máquina, e a máquina errou. Escrever isso no livro é a maneira mais honesta de fechar um livro cujo argumento é justamente a diferença entre a promessa e a prova.

O processo, em dezembro de 2026: cada capítulo começou com um agente de pesquisa conferindo fontes primárias — transcrições, filings, documentação oficial, relatórios com amostra declarada —, e só depois veio a redação. Em seguida, dois auditores independentes leram o texto: um de fatos, um de forma. O de fatos devolveu, no Capítulo 8, a necessidade de separar três funcionalidades do Itaú que eu havia fundido; no Capítulo 10, a correção de um número — 40% de um estudo que, na versão publicada, é 32%; no Capítulo 11, uma citação atribuída a um relatório que não a contém. O de forma devolveu voz, ritmo e formato — e a ponte para os próximos volumes, que eu havia prometido e esquecido de escrever.

Ao fim, trinta e quatro erros estavam catalogados, corrigidos e registrados — com a fonte, a data e a regra que impede a repetição. Esse registro é público, no repositório do livro, e é a parte de que mais me orgulho: não porque o livro tem erros, mas porque eles estão à vista.

O que a máquina fez: pesquisa, conferência, contagem, varredura, paciência. O que ela não fez: escolher o caso, julgar a fonte, decidir o tom e responder pelo texto. A r?gua deste livro — quem configura, responde — vale para o agente que você vai ligar e valeu para o que me ajudou a escrevê-lo. A assinatura no fim é minha.

## Referências

Índice de origem dos itens (todas as fontes, com data e URL, estão nas Referências do capítulo indicado):

[1] Blocos 1 e 4 (dado, medição) — Capítulos 8, 9 e 10: Berkeley/IBM/Stanford (arXiv 2512.04123, 02/12/2025), Google Cloud + MIT Technology Review Insights (12/08/2026), BARC (19/11/2025), Fivetran (05/05/2026), AWS Well-Architected Agentic AI Lens (10/06/2026), Google Cloud (26/02/2026), McKinsey (07/08/2026).

[2] Bloco 2 (limites) — Capítulos 3 e 9: documentações do Claude Code, Codex, Muse e Grok Bot (consultadas em 17/12/2026), CISA/NSA/ASD/NCSC (30/04/2026), NIST (27/10/2026), ISACA (15/09/2026), OWASP Top 10 for Agentic Applications (09/12/2025), UE AI Act Artigo 14 (texto consolidado 27/07/2026).

[3] Bloco 3 (supervisão) — Capítulos 5, 6 e 9: Anthropic "Claude Code auto mode" (25/03/2026), experimento do coin flip (27/10/2026), NCSC (15/05/2026), ANPD Termo de Referência 06/2026 (13/07/2026) e Sandbox Regulatório (05/11/2026).

[4] Bloco 4 (retorno) — Capítulos 8 e 10: DBS (Relatório Anual 2024 e CFO na IVSC, 27/08/2025), HBR (25/11/2025), OpenAI "A Practical Guide to Building Agents" (07/04/2025), AWS Prescriptive Guidance (consultado 17/12/2026), Dell'Acqua et al. (Organization Science, 2026), Upwork Research Institute (10/06/2026).

[5] Escore e limiar — formulação deste livro, ancorada nos métodos de portão de decisão documentados em Salesforce (05/08/2026), Microsoft Learn (consultado 17/12/2026), AWS (10/06/2026) e no plano de 30 dias do Capítulo 10. RESSALVA: a régua de 24 pontos é do livro, não é norma pública.
