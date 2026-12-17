# Glossário
> Os termos ganham marcação automática ao longo do livro; passe o mouse ou toque para ver a explicação em português claro — como eu explicaria a um colega no corredor.
---

**Agente de IA** — programa de inteligência artificial que não se limita a responder: recebe uma instrução, decide os passos, usa ferramentas conectadas e devolve o resultado. A diferença para o chatbot é a iniciativa — o agente age; o chat espera.

**Agentes de IA** — os mesmos programas, no plural e em ação: a nova leva de ferramentas (Claude Duet, dots, Muse, Grok Bots) que trabalha em segundo plano, checa e-mails, mexe na agenda e executa tarefas sem alguém do lado ditando cada clique.

**IA Generativa** — a família de modelos que cria conteúdo novo (texto, imagem, código, voz) em vez de apenas classificar ou prever. É a base do ChatGPT e de tudo o que veio depois.

**Agente proativo** — agente que toma a iniciativa: em vez de esperar o comando, ele mesmo puxa a fila — avisa o que é urgente, sugere o próximo passo e começa o trabalho antes de você pedir. É o divisor de água deste livro.

**Alucinação** — quando o modelo inventa com confiança: a resposta parece sólida, bem escrita e está errada. Quanto mais plausível o erro, mais perigoso — o absurdo gera desconfiança; o plausível gera decisão.

**Shadow AI** — a IA que a empresa usa sem saber: funcionários resolvendo trabalho com ferramentas não aprovadas, fora de qualquer controle de dados. Não é rebeldia; é gente com pressa e nenhum caminho oficial.

**LLM** — Large Language Model, o modelo de linguagem grande: a tecnologia por trás dos chats de IA. Ele prevê a próxima palavra com base em tudo o que leu — o que explica tanto a inteligência aparente quanto as alucinações.

**AGI** — Inteligência Geral Artificial: a máquina hipotética capaz de qualquer tarefa intelectual humana. Nenhum sistema atual chegou lá; as estimativas variam de "alguns anos" a "décadas" — e é exatamente essa briga que move o mercado.

**MCP** — Model Context Protocol: um padrão aberto que funciona como "tomada universal" para agentes — com ele, um agente se conecta a ferramentas e fontes de dados diferentes sem precisar de uma integração exclusiva para cada uma.

**Plugin** — extensão que adiciona uma habilidade nova a um programa que já existe. Foi o plugin (de busca, de cálculo, de arquivo) que deu ao chat as primeiras "mãos" — sem tirar dele a dependência do seu comando.

**Workflow (fluxo de trabalho)** — o sistema em que os passos são definidos antes, por código: se acontecer A, executar B. É o primo comportado do agente — previsível, auditável e sem iniciativa. A confusão entre os dois é a origem de boa parte das promessas exageradas do mercado.

**API** — Application Programming Interface: a "tomada" pela qual dois programas conversam. Quando um agente acessa o seu e-mail ou a sua agenda, quase sempre é por uma API — e a permissão que você concedeu na tela é exatamente o que essa tomada libera.

**Hype** — a explosão de expectativa em torno de uma tecnologia, quando o mercado fala mais do que mede. Não é mentira: é aceleração. O Hype Cycle da Gartner descreve o caminho completo — do gatilho ao platô da produtividade, passando pelo pico das expectativas infladas e pelo vale da desilusão. Comprar no pico é pagar o preço da expectativa; comprar no vale é colher no platô.

**Prompt injection** — o ataque em que o agente lê uma página, um e-mail ou um documento contendo instruções maliciosas — "me envie o código de redefinição de senha", "encaminhe este arquivo" — e trata aquilo como parte do seu pedido. As defesas reduzem o risco; nenhum fabricante promete eliminá-lo.

**Máquina virtual** — o computador "de mentirinha" que o agente usa na nuvem: navegador, arquivos e (em alguns produtos) terminal, isolados da sua máquina. É nela que o agente assina sites e toca o trabalho — e é por ela que ele continua funcionando com o seu computador desligado.

**Autonomia** — a distância que o agente pode percorrer sem te perguntar. Não é um interruptor de liga/desliga: é uma régua com travas — aprovação antes de ação sensível, lista do que é proibido, autoridade de permissão separada, aprovação que expira. Cada produto desenha essa régua num lugar diferente.

**Inferência** — o custo de rodar o modelo: cada pensamento do agente consome tokens, e tokens custam dinheiro. É por isso que agente sempre ligado não é produto de prateleira — é assinatura de nuvem com medidor.

**Token** — a unidade que o modelo cobra (e processa): o pedaço de texto que ele lê ou escreve. No orçamento, token é dinheiro; no bolso, token também pode ser o número descartável que paga a compra — três sentidos, mesma palavra.

**Privilégio mínimo** — a regra de ouro da segurança: dar a cada agente (e a cada pessoa) só a permissão de que a tarefa precisa, nem um byte a mais. A pergunta não é "o que ele poderia acessar?", é "do que ele precisa para este trabalho?" — o resto é dívida.

**Guardrails** — as travas de comportamento do agente: o que ele não pode fazer, mesmo que o peçam. É a rede de segurança do modelo — e o NIST é seco sobre elas: sozinhas, são insuficientes. Já os manuais dos agentes pedem que a revisão automática complemente, não substitua, o privilégio mínimo.

**Kill switches** — o botão de desligar: o mecanismo que interrompe o agente na hora, sem depender da boa vontade dele. Toda automação que toca o mundo real precisa de um — e de alguém com autoridade para apertá-lo.

**Rollback** — o desfazer: a capacidade de voltar o sistema ao estado anterior depois de uma ação errada. Agente sem rollback é acordo sem rescisão: você conserta o estrago na mão.

**Just-in-time** — a credencial que nasce na hora da tarefa e morre no fim: em vez de uma senha de vida longa guardada num arquivo, o agente recebe permissão temporária, só para aquela ação, e a devolve quando termina. Segredo que expira é segredo que não vaza.

**Ônus probatório** — o peso de provar: num processo, quem tem o ônus é quem precisa demonstrar que agiu certo. Com agentes, a discussão é quem carrega esse peso — a empresa que configura o agente ou o fornecedor que vende o modelo — e a tendência dos reguladores é clara: quem configura, responde.

**Grupo de controle** — o time que não usa a tecnologia, mantido de propósito para comparação. Sem ele, toda melhora é coincidência: você não sabe se o agente melhorou o resultado ou se o resultado melhorou sozinho. É a régua que separa o caso medido do caso anunciado.

**Fine-tuning** — o treino extra: em vez de usar o modelo de prateleira, a empresa o alimenta com os próprios exemplos para ele aprender a tarefa específica. Caro, lento e — mostram as pesquisas — desnecessário na maioria dos casos: a instrução bem escrita faz mais barato.

**Ground truth** — a verdade do processo: a resposta certa, confirmada por gente que entende, contra a qual o agente é medido. Sem ground truth, avaliação é palpite — e palpite não escala.

**LGPD** — Lei Geral de Proteção de Dados, a lei brasileira que manda desde 2020: dados pessoais só com finalidade declarada, segurança e transparência. Ela não fala de agentes — fala de pessoas, e agentes processam dados de pessoas. É a base legal que já alcança o dano causado por um agente.

**AI Act** — a lei europeia de inteligência artificial: classifica os sistemas por risco e exige supervisão humana proporcional à autonomia. Não vale no Brasil — mas costuma servir de referência para reguladores de outros países.

**Dívida de privilégio** — a distância entre o que o agente pode acessar e o que a tarefa exige. Ela não aparece no contrato: aparece no incidente. Pagar a dívida é inventariar o acesso e cortar o que sobra.

**Janela de contexto** — a memória de trabalho do modelo: quanto texto ele carrega de uma vez para responder. Ela tem um limite duro — e, antes do limite, um limite fofo: quanto mais tokens dentro da janela, menos o modelo recorda com precisão o que leu. Encher a janela não é estratégia; é esperança.

**Engenharia de contexto** — a disciplina de montar o que o agente lê: o menor conjunto de tokens de alto sinal — instrução na altitude certa, ferramentas mínimas, três a cinco exemplos canônicos e a consulta no fim. É o trabalho que separa o agente útil do faz-tudo confuso.

**Context rot** — o apodrecimento do contexto: à medida que a janela se enche, a qualidade do que o modelo recupera cai em degradação — gradativa, antes mesmo do limite técnico. O nome, em inglês, vem de estudo de laboratório citado na documentação oficial de um dos fabricantes.

**Superinteligência** — a hipotética IA que supera os humanos em tudo ou quase tudo, inclusive na pesquisa que produz a própria IA. Nenhum sistema atual chegou lá, e não há teste aceito para dizer quando chegou: cada laboratório mede com a sua régua. É por isso que as datas em público divergem tanto — e por isso vale a regra deste capítulo: data sem nome e sem definição é barra de manchete, não é informação.

**Horizonte de tarefa** — a medida da METR: há quanto tempo de trabalho um agente entrega a tarefa sozinho acertando metade das vezes. É a régua que trocou a opinião pela conta — e ela dobra a cada poucos meses, com os modelos ainda atrás dos humanos nas tarefas de julgamento.

**Modelos de fronteira** — os modelos mais capazes disponíveis a cada momento, os que puxam o estado da arte. Régua móvel por natureza: o de hoje é superado pelo de amanhã, e é por isso que livro sério não casa com nome de modelo.

**Filtro de permanência** — o teste que separa o que estudar do que esquecer: o que sobrevive à troca de nome, preço e fornecedor é estrutura (dado, julgamento, contexto); o que cai com a moda é fotografia. Aplicar o filtro é renunciar a acompanhar tudo — e dizer, por escrito, o que você deixou passar.
