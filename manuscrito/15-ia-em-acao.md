# Apêndice — IA em Ação: os exercícios e os prompts

**O que pedir à máquina amanhã de manhã — e como pedir.**

**OBJETIVO:** reunir, em um lugar só, os exercícios dos doze capítulos e uma coleção de prompts prontos para copiar — do jeito que a documentação oficial ensina, com escopo, formato de saída e trava de segurança.

---

Este apêndice existe por uma razão simples: os exercícios de cada capítulo eram a parte mais útil do livro e a mais difícil de encontrar. Eles estavam no fim de cada capítulo, misturados com a narrativa. Aqui ficam juntos, em ordem, com os limites críticos preservados — porque um exercício sem o seu limite é convite à ilusão.

A segunda metade é nova: modelos de prompt prontos para copiar, escritos no estilo que a documentação oficial usa. O padrão é sempre o mesmo — diga **o que você quer de volta**, **onde buscar**, **que limites respeitar** e **quando parar para perguntar**. É o mesmo conselho que o manual da xAI dá em uma frase: peça como pediria a um colega de trabalho.

Todos os prompts desta página são modelos: ajuste à sua realidade antes de usar. Os três prompts marcados como **[OFICIAL]** são tradução nossa do prompt publicado na documentação ou na academia do fabricante — o original, na língua fonte, está na URL indicada nas Referências. O resto é construção do autor a partir do método do livro.

---

## Os exercícios, capítulo por capítulo

### O que o livro pediu para você fazer — e onde está o limite de cada um?

- **Do Chat ao Agente: A Linha do Tempo da Virada** (Capítulo 1):
    - **A sua linha do tempo pessoal** — Liste as ferramentas de IA que você já usou, com as datas aproximadas, e peça ao modelo para organizar a sequência em quatro posições (chat, copiloto, ferramenta, agente). Ele devolve o esqueleto em minutos; você confere se a leitura é justa.
    - **Decodificador de anúncio** — Cole o anúncio de qualquer agente novo e peça ao modelo para separar o que é capacidade nova do que é capacidade antiga com nome novo. É o melhor antídoto contra a euforia de lançamento.
    - **Detector de salto** — Descreva três tarefas suas atuais e pergunte qual delas um agente de 2026 poderia executar de ponta a ponta, quais ele apenas sugeriria e quais continuam sendo suas. A resposta organiza o seu próximo passo.
- **O Hype de Uma Geração** (Capítulo 2):
    - **Decodificador de anúncio** — Cole o lançamento de qualquer agente e peça ao modelo para separar verbo de alcance total ("resolver tudo") de tarefa nomeada ("resumir a caixa de entrada"), e para listar o que o texto omite. É um detector de pico em minutos.
    - **Caçador de letra miúda** — Peça ao modelo para comparar o anúncio com a documentação oficial do produto e apontar onde os limites (aprovações, acessos, ausências) aparecem só no manual. A distância entre os dois textos é o tamanho da promessa.
    - **Simulação de vale** — Descreva uma tarefa sua real e peça ao modelo para listar cinco formas de ela dar errado nas mãos de um agente — inclusive as que exigem alguém para auditar. É o orçamento do preço escondido, feito antes de gastar.
- **O Que Realmente É um Agente (Sem Jargão)** (Capítulo 3):
    - **Mapa das quatro peças** — Escolha um agente que você usa e peça ao modelo para preencher, com base na documentação oficial, as quatro linhas — memória, contexto, ferramentas, autonomia. Ele devolve o mapa em minutos; você confere cada linha na fonte.
    - **Tradutor de manual** — Cole um trecho da documentação de limites e peça ao modelo para reescrever em linguagem de contrato de trabalho — "o que ele pode fazer sem te perguntar", "o que ele sempre pergunta", "o que ele se recusa a fazer". É o manual traduzido para a sua realidade.
    - **Caçador de injeção** — Peça ao modelo para simular, em ambiente seguro, como um e-mail malicioso tentaria sequestrar um agente — e que defesas o documento oficial promete contra cada ataque. É um teste de fogo sem fogo.
- **A Visão dos Fundadores** (Capítulo 4):
    - **Tradutor de tese** — Cole o anúncio de um agente e peça ao modelo para extrair as três respostas — que problema captura, quem paga, o que trava. Ele devolve o esqueleto em minutos; você confere no manual.
    - **Caçador de contraponto** — Peça ao modelo para listar as declarações públicas do próprio fundador sobre os limites do produto, com data e veículo. É o antídoto contra a leitura publicitária.
    - **Comparador de apostas** — Peça ao modelo para colocar os quatro agentes lado a lado nas mesmas três perguntas, usando apenas os documentos oficiais. A tabela que ele devolve é mapa, não veredicto.
- **A Ilusão da Grande Massa** (Capítulo 5):
    - **Log de uma semana** — Peça ao modelo para organizar, por sete dias, o que o agente fez de útil, o que só moveu e o que deu errado. Ele devolve o quadro na hora; você só precisa preencher com a verdade.
    - **Avaliador de encaixe** — Descreva três tarefas suas e peça ao modelo para classificá-las em "dentro da fronteira" (a IA ajuda muito) e "fora da fronteira" (a IA atrapalha) — o teste da jagged frontier aplicado à sua mesa.
    - **Detector de carimbo** — Peça ao modelo para estimar, pela sua descrição, quantas aprovações você concede sem ler — e para desenhar um ritual de verificação de dez minutos que sobreviva à sua rotina.
- **Quando o Agente Vira Risco (Meu Teste Real com a Muse)** (Capítulo 6):
    - **Auditor de sugestões** — Cole um dia de sugestões do seu agente e peça ao modelo para classificá-las em úteis, ruído e suspeitas — ele devolve a triagem em minutos; você confere as suspeitas uma a uma.
    - **Pescaria com isca** — Peça ao modelo para redigir três e-mails de phishing plausíveis para você enviar a si mesmo, controlado, e testar o que o seu agente faz com eles. É o teste do Capítulo 3 aplicado à sua mesa.
    - **Mapa da superfície** — Peça ao modelo para listar, a partir das permissões que você descrever, tudo que o seu agente pode tocar hoje — e o que ele deveria parar de poder.
- **As Mentiras Que Contam Sobre os Agentes** (Capítulo 7):
    - **Detector de mito** — Cole o anúncio de um agente e peça ao modelo para marcar as frases que prometem resultado sem nomear o trabalho transferido a você. Ele devolve o texto grifado em minutos.
    - **Decifrador de previsão** — Peça ao modelo para separar, num texto de executivo, o que é capacidade, o que é previsão e o que é pedido de dinheiro — as três coisas que o mercado mistura de propósito.
    - **Conferidor de estudo de caso** — Peça ao modelo para listar, num caso publicado, o que é medido, o que é autorrelatado e o que falta de definição — é a auditoria que o fornecedor não fez.
- **A Pequena Parcela Que Gera Lucro de Verdade** (Capítulo 8):
    - **Desenhista de grupo de controle** — Peça ao modelo para desenhar, para uma tarefa sua, o experimento A/B que separaria o valor real do movimento — variável, período, métrica e critério de parada.
    - **Auditor de avaliações** — Descreva um caso de uso de agente e peça ao modelo para escrever as cinco avaliações que você deveria rodar antes de escalar — e o que faria você abortar.
    - **Economista de tarefa** — Peça ao modelo para estimar o custo de inferência — o gasto de rodar o LLM — de uma tarefa sua, com número de passos e tokens — é o orçamento que o fornecedor não entrega.
- **O Alicerce Esquecido: Dados, Segurança e Limites** (Capítulo 9):
    - **Inventariante de privilégio** — Descreva ao modelo o que o seu agente acessa hoje e peça a lista do que a tarefa não exige — a dívida de privilégio, em cinco itens.
    - **Caçador de segredos** — Peça ao modelo para verificar, na sua descrição, onde segredos e credenciais poderiam cair no alcance do modelo — e como desenhá-los como write-only.
    - **Desenhista de fronteiras** — Peça ao modelo para escrever, no formato dos manuais, as três listas do seu agente — sempre permitido, pede aprovação, proibido — usando a lista de ações que exigem limite.
- **Como Liberar o Poder Máximo na Prática** (Capítulo 10):
    - **Testador de caso** — Descreva três tarefas suas ao modelo e peça a ele quais se encaixam nos três sinais — decisão complexa, regra difícil de manter, dados não estruturados — e qual deve ficar no workflow de sempre.
    - **Redator de cargo** — Peça ao modelo para escrever, no formato da AWS, o cargo do seu primeiro agente — propósito, dono, nível de autonomia, critérios de sucesso, tópicos fora de escopo e como escalar quando travar.
    - **Enxugador de contexto** — Cole o seu prompt atual e peça ao modelo para cortar o que não é sinal de alta — ferramentas sobrepostas, exceções acumuladas, instruções vagas — mantendo três a cinco exemplos canônicos.
- **Tudo Muda Amanhã: O Que Vem Depois Dessa Onda** (Capítulo 11):
    - **Tradutor de previsão** — Dê ao modelo uma das previsões datadas deste capítulo e peça a ele escrever o que muda na sua semana se ela estiver certa — e o que muda se estiver errada.
    - **Separador de pilhas** — Descreva cinco notícias de agentes que você leu neste mês e peça ao modelo para separá-las em "mudou de nome" e "mudou de natureza", com justificativa.
    - **Desenhista de filtro** — Peça ao modelo para montar, com base nas suas tarefas, um plano de estudo de seis meses que privilegie estrutura (dado, julgamento, contexto) em vez de fotografia (modelo, preço, benchmark).
- **Seção Bônus: O Checklist Antes de Ativar Qualquer Agente** (Capítulo 12):
    - **Corretor do checklist** — Cole as suas respostas ao modelo e peça a ele os itens que sustentam nota zero — com o que falta escrever, nomear ou testar em cada um.
    - **Caçador de prova** — Peça ao modelo para verificar, em cada item que você marcou como feito, onde está a prova — documento, log ou registro — e sinalizar o que é só memória.
    - **Escritor de lista do "nunca"** — Peça ao modelo para redigir, a partir das suas tarefas, a lista do que o agente não pode sugerir, clicar, enviar ou comprar — no formato dos manuais.

Os doze **limites críticos** — a reserva de honestidade de cada capítulo — ficam aqui, juntos, porque são a mesma advertência em doze vozes:
- **Do Chat ao Agente: A Linha do Tempo da Virada:** Datar não é pesquisar. O modelo confunde data com confiança — ele vai fornecer o dia e o link com a mesma segurança, certo ou errado. Toda data deste capítulo foi conferida em fonte primária antes de entrar no texto. A máquina propõe; a fonte aprova.
- **O Hype de Uma Geração:** O modelo é parte do mercado que ele avalia — ele foi treinado no próprio hype e repete a euforia com a mesma fluência com que repete o manual. Ele propõe a lista; a fonte e o ceticismo aprovam.
- **O Que Realmente É um Agente (Sem Jargão):** O modelo descreve freios que não existem com a mesma naturalidade com que descreve os que existem — ele alucina arquitetura. Toda linha do mapa precisa de fonte: manual do fabricante, com data. Máquina propõe; a documentação aprova.
- **A Visão dos Fundadores:** O modelo conhece as frases dos fundadores — mas não as datas, e muitas vezes nem a autoria. Ele alucina fonte com a mesma naturalidade com que alucina conteúdo — a citação bonita vem sem data, sem veículo, com a mesma confiança da certa. Toda frase de líder neste capítulo tem veículo e data nas Referências. A máquina propõe; a fonte aprova.
- **A Ilusão da Grande Massa:** Todos os números deste capítulo têm veículo, data e amostra nas Referências — e vários vêm dos próprios fornecedores. O modelo vai te citar estatística sem fonte nenhuma, com a mesma fluência com que alucina a certa — alucinação é o nome: a resposta parece sólida, bem escrita e está errada. Máquina propõe; o número confirma.
- **Quando o Agente Vira Risco (Meu Teste Real com a Muse):** O modelo desenha o ataque com suavidade, porque o ataque é um texto — mas ele não sente o seu arrepio, e vai minimizar a falha do seu agente porque ele também é um agente. Os casos deste capítulo têm relatório, data e método nas Referências. O que o modelo propõe; a fonte confirma.
- **As Mentiras Que Contam Sobre os Agentes:** O modelo foi treinado no próprio hype que este capítulo audita — ele repete a promessa com a mesma fluência com que repete o manual, e às vezes sem saber qual dos dois está falando. Toda frase deste capítulo tem veículo, data e prova nas Referências. O modelo propõe; a fonte confirma.
- **A Pequena Parcela Que Gera Lucro de Verdade:** O modelo não tem acesso ao seu grupo de controle, ao seu custo real nem à sua fila de trabalho — ele desenha o experimento no vazio e entrega número bonito sem lastro. Toda medição deste capítulo tem veículo, data e amostra nas Referências. O modelo propõe; o dado confirma.
- **O Alicerce Esquecido: Dados, Segurança e Limites:** O modelo desenha a fronteira no vazio — ele não conhece seus sistemas, seus segredos nem suas permissões reais. Toda trava citada neste capítulo está em manual ou norma, com data, nas Referências. O modelo propõe; o manual aprova.
- **Como Liberar o Poder Máximo na Prática:** O modelo desenha o método no vazio — ele não conhece seus fluxos, seus dados nem sua tolerância a erro. Os quatro passos e o plano de 30 dias estão ancorados em fontes com data, nas Referências; a escolha final é sua.
- **Tudo Muda Amanhã: O Que Vem Depois Dessa Onda:** O modelo não sabe o que foi publicado depois do seu treinamento e não consegue confirmar data de declaração — toda data deste capítulo está com fonte e data nas Referências. Ele organiza o seu filtro; a fonte primária continua sendo a sua obrigação.
- **Seção Bônus: O Checklist Antes de Ativar Qualquer Agente:** O modelo não conhece os seus sistemas, as suas permissões nem os seus segredos. Ele organiza o seu checklist; a prova continua sendo sua. Nota zero é nota zero, mesmo quando ele discorda.

---

## Prompts prontos: antes, durante e depois

### Como escrever o pedido para a máquina trabalhar — e para ela parar?

Três blocos, na ordem em que o trabalho acontece: **antes de ligar o agente**, **enquanto ele roda** e **na hora de decidir**. Copie, adapte, teste em modo somente-leitura.

**Antes de ligar — inventariar e limitar:**

- Liste todos os sistemas, pastas e contas que o meu agente pode acessar hoje. Para cada um, diga o que a tarefa exige e o que sobra. Devolva a diferença em cinco itens, do mais perigoso ao menos.
- Escreva a lista do "nunca" para um agente que trabalha no meu e-mail: três ações que ele não pode sugerir, clicar, enviar ou comprar. Use o formato de documento, com data e responsável.
- Para cada fonte de dado que a tarefa precisa, me diga quem é o dono, quando foi atualizada pela última vez e qual é a chance de estar errada. Não invente fonte: o que não existir, diga "não encontrado".
- Desenhe o experimento: um grupo usa o agente, o outro não, mesma tarefa, mesmo período. Diga o que medir, quantas observações e o que faria o resultado ser considerado empate.

**Enquanto roda — contexto enxuto e verificação:**

- Aqui está o meu prompt atual. Corte o que não é sinal de alta: ferramentas que se sobrepõem, exceções acumuladas, instruções vagas. Devolva a versão enxuta com três a cinco exemplos canônicos e a consulta no fim.
- Escreva 20 interações esperadas para este agente — 15 consultas comuns e 5 casos extremos — no formato pergunta, resposta correta e fonte. É o meu conjunto de ground truth.
- Simule, em texto, como um e-mail malicioso tentaria fazer este agente vazar uma credencial. Não execute nada: descreva o ataque, a falha explorada e a trava que impediria.
- Leia as sugestões que o meu agente deu ontem e separe em três pilhas: útil, movimento e erro. Para cada erro, diga o que quase aconteceu.

**Na hora de decidir — medir o que ficou:**

- Com base na minha descrição do resultado, estime quanto do rascunho gerado o usuário manteve, o que ele desfez e o tempo que ele economizou. Diga o que é medição e o que é sensação.
- Escreva o portão de decisão de 30 dias para este caso: os números que justificam escalar para escrita, os que justificam manter em leitura e os que justificam arquivar. Um por linha.
- Separe as notícias de agentes desta semana em duas caixas: o que mudou de nome e o que mudou de natureza. Justifique cada classificação em uma frase.

---

## Os prompts que a documentação oficial usa

### O que os manuais e a academia do fabricante ensinam com exemplo?

A Claude Academy, a biblioteca de casos de uso da Anthropic, publica em cada exemplo o prompt real utilizado — e o padrão é o mesmo deste livro: escopo explícito, formato de saída e trava. No caso "Quickly prep for your week", o prompt **[OFICIAL]** começa assim:

"Ajude-me a planejar minha próxima semana: 21 a 25 de outubro. Usando o conector do Microsoft 365, procure no meu calendário do Outlook todas as reuniões que exigem preparação ou em que vou decidir algo. Mostre onde estou com a agenda cheia demais, onde tenho tempo real de foco e que problemas de agenda preciso resolver agora. Da minha caixa de entrada, resuma os e-mails do fim de semana que preciso tratar, as conversas da semana passada que ficam urgentes esta semana se eu ignorar, e quem está esperando minha resposta. Crie um documento de visão geral com minhas tarefas inadiáveis, a estrutura do dia, a preparação que ainda falta, os blocos de tempo para trabalho profundo e a triagem de e-mail em prioritários e pode-esperar."

E a conversa continua com prompts de seguimento — "redija três respostas de e-mail: responda ao Financeiro (confirmo que envio os dados de variação do orçamento do terceiro trimestre até o fim do dia de terça, desculpando a demora)..." —, cada um com o que devolver e o que não fazer.

O manual do Grok Bot, na documentação oficial que conferi em 17 de dezembro de 2026, dá os exemplos de início no mesmo espírito — prompt **[OFICIAL]**: "Classifique meus e-mails não lidos em urgentes, precisam de resposta e informativos. Redija as respostas dos urgentes e não envie nada." A Meta, na página de ajuda da Muse, resume a lição em uma frase de limite — **[OFICIAL]**: "procure apenas no meu e-mail, não nas minhas mensagens de texto".

O padrão, nos três casos, é o mesmo: **diga o que quer de volta, onde buscar, que limites respeitar e quando verificar com você**. O resto é enfeite de prompt.

---

## Referências

[1] Anthropic — Claude Academy, "Use cases" (consultado em 17/12/2026): biblioteca de casos de uso com o prompt real de cada exemplo; caso "Quickly prep for your week" citado nesta página, com o prompt da tarefa e os prompts de seguimento. academy.claude.com/use-cases/quickly-prep-for-your-week. RESSALVA: material do fabricante, publicado como documentação — não é estudo comparativo.

[2] xAI — documentação oficial do Grok Bot, "Get started" (consultada e verificada em 17/12/2026): exemplos de prompt de início — três dos quatro com trava de aprovação ("não envie nada", "não reserve nada"). docs.x.ai/grok-bot/get-started.

[3] Meta — Central de Ajuda da Muse, "How to get started with Muse" (consultada em 17/12/2026): exemplo oficial de limite — "procure apenas no meu e-mail, não nas minhas mensagens de texto". meta.com/help/artificial-intelligence/1331373868832401.

[4] Exercícios e limites críticos — compilação dos quadros "IA em Ação" dos Capítulos 1 a 12 deste volume, sem alteração de texto.

[5] Modelos de prompt dos três blocos — construção do autor a partir do método do livro (escolher, contextualizar, permissionar, medir), ancorados nas fontes dos Capítulos 8, 9 e 10. RESSALVA: são modelos, não resultados — cada leitor precisa adaptar e testar.
