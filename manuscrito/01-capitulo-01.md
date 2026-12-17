# Capítulo 1 — Do Chat ao Agente: A Linha do Tempo da Virada

**Quando foi, afinal, que a máquina parou de esperar você mandar?**

**OBJETIVO:** montar, com datas reais, a linha do tempo que levou a IA do chat que responde ao agente que age — e descobrir em que ponto dessa curva você está hoje.

---

São oito da manhã de uma segunda-feira qualquer de 2026. Antes de você abrir um único aplicativo, um resumo do dia já está no seu celular: o que é urgente, o que pode esperar, o que a máquina já adiantou enquanto você dormia. Nada disso foi pedido. Em nenhum momento da noite anterior você disse "comece a trabalhar". A máquina decidiu começar — e decidiu, também, o que merecia a sua atenção.

Esse gesto banal — um resumo que chega sem ser pedido — é o fim de uma era de trinta anos e o começo de outra. Durante toda a história do computador pessoal, a iniciativa foi sempre sua: você clica, digita, espera. O software responde. Em 2026, quatro dos laboratórios mais ricos do planeta colocaram no mercado a mesma aposta — a de que a iniciativa pode ser da máquina. E o mais surpreendente dessa história não é a velocidade da virada. É o quanto ela vinha sendo construída em silêncio, muito antes de virar manchete.

Este capítulo é a linha do tempo dessa construção. Não a linha do tempo do hype — a dos fatos, com data e fonte, do primeiro copiloto de código ao agente que aprende a usar o seu computador. Entender a sequência não é exercício de nostalgia: é o que separa quem usa a ferramenta de quem é usado por ela. Quem conhece a curva sabe o que já está maduro e o que ainda é promessa. Quem não conhece, trata cada anúncio como revolução — e paga caro por isso.

---

## O Chat: a máquina que sabia falar — e só sabia falar

### Se o chatbot entendia tudo, por que ele não fazia nada?

*Pergunta para você: pela seção, qual era a diferença entre o que o chat entendia e o que ele podia fazer?*

Em 30 de novembro de 2022, a OpenAI apresentou o ChatGPT ao público: a estreia mundial da IA Generativa nas mãos de gente comum. A frase do anúncio era modesta: "Estamos animados em apresentar o ChatGPT para receber o feedback dos usuários e aprender sobre seus pontos fortes e fracos." Em cinco dias, um milhão de pessoas o usaram. O mercado nunca tinha visto adoção assim — e o motivo não era só a tecnologia, era a forma. O ChatGPT não pedia treinamento, não pedia instalação, não pedia login de empresa: pedia uma frase, em português claro, escrita como se você estivesse falando com um estagiário muito bem-leitor.

Esse estagiário, porém, tinha uma limitação de nascença: ele vivia dentro da caixa de texto. Podia explicar, resumir, traduzir, escrever código, planejar em palavras — mas não podia tocar no mundo. Não abria um site, não consultava o seu e-mail, não salvava um arquivo, não disparava uma ação. Tudo o que ele produzia terminava onde tinha começado: na tela. Para usar o resultado, alguém com mãos precisava copiar, colar e executar. A conversa era brilhante; a ação continuava sendo humana, inteiramente humana.

A tecnologia por trás daquele estagiário é o LLM — o modelo de linguagem grande —, a máquina que prevê a próxima palavra com base em tudo o que já leu. É por isso que ele fala tão bem: ele não "sabe" coisas no sentido em que você sabe; ele calcula continuações plausíveis com uma competência assombrosa. E é por isso também que ele alucina: alucinação é quando a continuação plausível não corresponde à realidade — e o erro chega com a mesma fluidez do acerto. Guardo essa verdade para o resto do livro, porque ela vale mais do que qualquer animação de demonstração: **o chat não deixou de ser perigoso quando virou agente — ele só ganhou mãos.**

---

## O Copiloto: a máquina que passou a sugerir

### O que mudou quando a IA saiu da caixa de texto e entrou no seu trabalho?

*Pergunta para você: pela seção, qual a diferença entre o chat e o copiloto — e por que o copiloto foi mais rápido para virar rotina?*

A primeira fissura na caixa de texto não veio de um chatbot. Veio de um editor de código. Em 29 de junho de 2021, o GitHub lançou a preview técnica do GitHub Copilot, um "par programador de IA" que sugeria linhas de código enquanto o programador digitava. Em 21 de junho de 2022, ele ficou disponível para todos os desenvolvedores, a dez dólares por mês. A proposta era humilde e radical ao mesmo tempo: a máquina não esperava mais a pergunta — ela se oferecia, no meio do caminho, antes de você terminar a frase.

A palavra que definiu a era é "copiloto": quem voa é você; a máquina sugere, alerta e completa. Em 16 de março de 2023, a Microsoft levou a metáfora para o escritório com o Microsoft 365 Copilot, anunciado como "o seu copiloto para o trabalho" — a IA combinada aos seus dados, dentro dos aplicativos que você já usava. De um dia para o outro, a IA deixou de ser um destino (abrir o site do chat) e passou a ser um hóspede (morar dentro do Word, do Excel, do PowerPoint, do e-mail).

O copiloto ensinou ao mercado duas coisas que o chat não tinha ensinado. A primeira é que contexto vale mais do que inteligência: uma sugestão genérica serve para pouco; uma sugestão que sabe qual relatório você está montando serve para muito. A segunda é que sugerir já assusta: se a metade dos profissionais de dados teve que reaprender a rotina por causa de uma caixa de texto, imagine quando a caixa de texto passou a morar dentro da planilha. Foi nessa mudança de endereço que a ideia de agente começou a fazer sentido: se a máquina já está dentro da ferramenta, por que ela precisa de você para pedir?

---

## As Ferramentas: a máquina que ganhou mãos

### Qual foi a primeira vez que a IA passou a usar o mundo lá fora?

*Pergunta para você: pela seção, o que mudou quando o chat ganhou ferramentas — e o que ainda faltava para ser um agente?*

A resposta tem data: 23 de março de 2023. Naquele dia, a OpenAI anunciou suporte experimental a plugins no ChatGPT — ferramentas feitas especialmente para modelos de linguagem. Pela primeira vez, o chat podia consultar a internet em tempo real e executar código. Três meses e meio depois, em 6 de julho de 2023, o Code Interpreter chegou a todos os assinantes Plus: a IA passou a rodar programas, analisar arquivos e devolver resultados, não apenas descrições de resultados.

Foi aí que a metáfora do estagiário ganhou um membro. O chat com ferramentas já não era só um bom leitor: era um leitor que sabe usar o telefone, o navegador e a calculadora. Mas preste atenção no que ainda não tinha mudado: a iniciativa continuava sendo sua. Você perguntava, ele usava a ferramenta que você pediu, na ordem que você pediu. Ferramenta sem iniciativa é empregado sem autonomia — útil, mas dependente de cada comando.

A palavra que explica essa etapa é plugin: uma extensão que adiciona uma habilidade nova a um programa que já existe — na prática, quase sempre uma API, a tomada pela qual dois programas conversam. Cada plugin ampliava o que a máquina podia fazer — e nenhum mudava quem decidia o que fazer. Essa peça, a decisão, foi a última a ser inventada. E quando ela foi inventada, ganhou um nome: Agente de IA.

---

## O Agente: a máquina que escolhe os passos

### O que separa, de verdade, um agente de um chatbot com ferramentas?

*Pergunta para você: pela seção, qual é a diferença entre um fluxo pré-programado e um agente — e por que essa diferença importa para o seu trabalho?*

A definição mais honesta que eu encontrei não vem de um anúncio de produto: vem de um texto de engenharia da própria Anthropic, "Building effective agents", publicado em 19 de dezembro de 2024. O texto separa dois conceitos que o mercado confunde. Workflow — fluxo de trabalho — é o sistema em que os modelos e as ferramentas são orquestrados por caminhos de código pré-definidos: se acontecer A, executar B. Agente é outra coisa: "sistemas em que os LLMs dirigem dinamicamente seus próprios processos e uso de ferramentas, mantendo o controle sobre como realizam as tarefas." Em português de corredor: no fluxo, o caminho é decidido antes; no agente, o caminho é decidido durante — pela máquina.

A data da virada prática é 22 de outubro de 2024. Naquele dia, a Anthropic liberou, em beta pública, o computer use: o Claude passou a operar o computador como uma pessoa — olhar a tela, mover o mouse, digitar, clicar. Foi o primeiro modelo de ponta — os tais "modelos de fronteira", no jargão — a oferecer isso publicamente. Cinquenta dias depois, em 11 de dezembro de 2024, o Google apresentou o Gemini 2.0 chamando a era pelo nome — "a era agêntica" — e mostrando três projetos: Astra (o assistente que vê o mundo pela câmera), Mariner (o agente que toma conta do seu navegador Chrome) e Jules (o agente que programa sozinho).

O mercado então entrou em ritmo de entrega. Em 23 de janeiro de 2025, a OpenAI lançou o Operator, em research preview: um agente com navegador próprio que "olha uma página da web e interage com ela digitando, clicando e rolando". Quase seis meses depois, em 17 de julho de 2025, o Operator foi absorvido pelo ChatGPT agent — a IA que "pensa e age", usando ferramentas para completar tarefas como pesquisas, reservas e apresentações. E em 29 de setembro de 2025, a Microsoft trouxe o Agent Mode para o Microsoft 365 Copilot, começando pelo Excel e pelo Word dentro do programa Frontier: agentes orquestrando tarefas de múltiplos passos dentro dos aplicativos do escritório.

Olhando a sequência por inteiro, o padrão salta aos olhos. Chat: você pergunta, ele responde. Copiloto: você trabalha, ele sugere. Ferramenta: você pede, ele usa. Agente: você define o objetivo, ele escolhe os passos. Cada etapa não substituiu a anterior — empilhou-se sobre ela. O agente de 2026 é o chat de 2022 com ferramentas, iniciativa e uma memória que sobrevive à aba fechada. E cada camada nova trouxe um problema novo: ferramenta sem critério erra com alcance, e iniciativa sem supervisão erra sozinha. É esse o preço da proatividade — e é exatamente ele que o resto do livro vai cobrar.

---

## A corrida de 2026: quatro meses que viraram o mercado

### Se os agentes já existiam desde 2024, por que o mundo só acordou em 2026?

*Pergunta para você: pela seção, o que os quatro lançamentos de 2026 têm em comum — e o que cada um apostou de diferente?*

Porque até 2026 o agente era coisa de entusiasta: preview técnica, beta, fila de espera, documentação para programador. Em 2026, ele virou produto de consumo — e o calendário não deixa dúvida. Em 11 de agosto, a SpaceX Super Intelligence (a antiga xAI, de Elon Musk) lançou em beta o Grok Bot, os "colegas de IA" com computador próprio na nuvem. Quatro semanas depois, em 8 de setembro, a Meta lançou a Muse, o agente pessoal que roda numa máquina virtual dedicada e conversa com você pelo aplicativo ou pelo WhatsApp. Três semanas mais tarde, em 29 de setembro, a OpenAI apresentou os dots, agentes sempre ligados com computador em nuvem e acesso a milhares de serviços. E em 21 de outubro, a Anthropic entrou com o Claude Duet, o agente proativo que chega antes de você (resumo da manhã, reuniões preparadas, trabalho adiantado), saindo da fase de pesquisa em 10 de dezembro.

O que os quatro têm em comum não é o modelo: é a arquitetura. Todos rodam em um computador na nuvem que não é o seu, todos sobrevivem ao aplicativo fechado, todos leem os seus aplicativos conectados, todos pedem aprovação para as ações sensíveis — e todos erram com a mesma confiança com que acertam. O que os separa é a aposta. A Anthropic apostou no controle: o agente pede permissão, e a segurança é o produto. A OpenAI apostou no ecossistema: milhares de plugins e uma carteira digital para comprar com a sua aprovação. A Meta apostou na gratuidade e na escala: a Muse é de graça, com limite de uso, e mora no WhatsApp. A SpaceX Super Intelligence apostou no trabalho em equipe: vários Bots que conversam entre si e te devolvem o resultado pronto.

Essa é a razão pela qual o mundo acordou em 2026: o agente deixou de ser demonstração e passou a ser entregue, empacotado, com preço na etiqueta e botão de instalar. A linha do tempo não é mais um gráfico de laboratório. É a história de como a sua segunda-feira mudou.

---

## O mercado antes do hype: dois retratos de 2025

### O que os dados diziam sobre agentes antes de todo mundo começar a falar deles?

*Pergunta para você: pela seção, qual é a distância entre experimentar com agentes e extrair resultado deles?*

A onda de 2026 não surgiu do nada — e os números de 2025 já avisavam o que vem. A McKinsey publicou em novembro de 2025 a sua pesquisa anual State of AI, com 1.993 participantes de 105 países, colhidos entre junho e julho daquele ano: 62% das organizações disseram estar ao menos experimentando agentes de IA — mas apenas cerca de 23% tinham conseguido escalá-los. A distância entre os dois números é a história deste livro. Experimentar é curiosidade; escalar é processo, dado, integração e métrica — tudo o que o hype ignora.

Do outro lado, a Gartner publicou em 25 de junho de 2025 uma previsão que envelheceu bem: mais de 40% dos projetos de IA agêntica — a IA que age, e não apenas a que responde — seriam cancelados até o fim de 2027. A mesma previsão projetava que 33% dos softwares empresariais incluiriam IA agêntica até 2028 (contra menos de 1% em 2024) e que 15% das decisões diárias de trabalho seriam tomadas de forma autônoma por agentes até 2028. As três frases juntas desenham o mercado real: adoção massiva, fracasso também massivo, e uma autonomia que cresce devagar — não em saltos de anúncio.

Guarde esses dois retratos: eles são o antídoto contra os dois exageros — o de quem diz que a máquina já decide sozinha e o de quem diz que não passa de moda. Os dados de 2025 já diziam que os dois estão errados.

---

## Onde você está nessa linha do tempo?

### Como descobrir em que ponto da curva você está — e o que fazer com essa informação?

*Pergunta para você: pela seção, qual das quatro posições descreve melhor a sua relação com agentes hoje?*

A linha do tempo não é só história: é um espelho. Quase todo profissional está em uma de quatro posições. Na primeira, você usa o chat: pergunta, recebe, copia, cola. Na segunda, você usa o copiloto: a IA sugere dentro das suas ferramentas, e você decide o que aceitar. Na terceira, você usa ferramentas: a IA executa tarefas que você encomenda, uma de cada vez. Na quarta, você usa agentes: define objetivos e revisa resultados, e a máquina escolhe os passos entre os dois.

A maioria esmagadora das pessoas está entre a primeira e a segunda posição — e acha que está na quarta. Esse é o desencontro que este livro existe para corrigir. Não por elitismo: porque cada posição tem um preço e um risco diferentes. O chat erra na tela; o agente erra na sua caixa de entrada, no seu nome, com alcance. E conhecer a própria posição é o que permite a pergunta certa: não "o que essa ferramenta promete?", mas "o que ela faz com o que eu já tenho?".

---

## Da Minha Trajetória

**A ONDA NÃO MATA A DISCIPLINA — MUDA O ENDEREÇO DELA**

Eu vi essa curva acontecer três vezes de dentro. Em 2013, na Newell Brands, descobri o Power Query e o Power Pivot e montei, na raça, o que considero meu primeiro BI de verdade: não existia tutorial em português, não existia ninguém para explicar em dez minutos o que eu levava semanas para descobrir sozinho. Anos depois, na Stanley Black & Decker, eu criava o Daily Sales — a rotina que puxava os números do dia para a operação inteira antes da primeira reunião. Era automação, era contexto, era entrega: tudo o que um agente promete fazer hoje, feito à mão, com horário marcado e responsabilidade minha.

Quando o mercado começou a falar de agentes, em 2026, o frio na barriga não foi de novidade: foi de reconhecimento. A onda tinha mudado de endereço de novo — do analista que monta para a máquina que monta. E a lição de todas as ondas anteriores era a mesma, sempre: a ferramenta muda, a disciplina de quem usa é que decide o resultado. Quem espera a plataforma perfeita para começar, começa tarde. Quem começa com a ferramenta ruim e processo certo, chega na frente.

**Conexão com o capítulo:** cada onda da linha do tempo pediu uma disciplina nova — e nenhuma delas dispensou a mesma qualidade: contexto claro, rotina de verificação e dono do resultado.

---

## IA em Ação — como a máquina acelera esta etapa

- **A sua linha do tempo pessoal:** liste as ferramentas de IA que você já usou, com as datas aproximadas, e peça ao modelo para organizar a sequência em quatro posições (chat, copiloto, ferramenta, agente). Ele devolve o esqueleto em minutos; você confere se a leitura é justa.
- **Decodificador de anúncio:** cole o anúncio de qualquer agente novo e peça ao modelo para separar o que é capacidade nova do que é capacidade antiga com nome novo. É o melhor antídoto contra a euforia de lançamento.
- **Detector de salto:** descreva três tarefas suas atuais e pergunte qual delas um agente de 2026 poderia executar de ponta a ponta, quais ele apenas sugeriria e quais continuam sendo suas. A resposta organiza o seu próximo passo.
- **Limite crítico:** datar não é pesquisar. O modelo confunde data com confiança — ele vai fornecer o dia e o link com a mesma segurança, certo ou errado. Toda data deste capítulo foi conferida em fonte primária antes de entrar no texto. A máquina propõe; a fonte aprova.

---

## Na prática — montando a sua linha do tempo

**Checklist de ação:**

Liste as ferramentas de IA que você usou nos últimos três anos, com a data aproximada de estreia de cada uma

Marque em qual das quatro posições (chat, copiloto, ferramenta, agente) você passa a maior parte do seu dia de trabalho

Escolha uma tarefa recorrente sua e classifique-a: ela é de sugerir, de executar ou de decidir?

Escreva uma frase dizendo o que você precisa aprender para passar da sua posição atual para a próxima — e o que ela exige de dado e de permissão

Guarde a lista: ela é a linha de base para medir, daqui a seis meses, o que mudou

---

## Como responderia?

*Pergunta para você: Quais são as quatro posições da linha do tempo (chat, copiloto, ferramenta, agente) e o que muda de uma para a outra? (na seção "Onde você está nessa linha do tempo?")*

*Pergunta para você: O que separa um fluxo de trabalho pré-programado de um agente de verdade? (na seção "O Agente: a máquina que escolhe os passos")*

*Pergunta para você: O que os números de 2025 (McKinsey e Gartner) dizem sobre a distância entre experimentar agentes e extrair resultado deles? (na seção "O mercado antes do hype: dois retratos de 2025")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 2 acelera a história: como os agentes saíram de quatro lançamentos de produto para uma obsessão global em tempo recorde — e qual é o preço escondido da promessa de que eles resolvem tudo sozinhos. Você vai ver os números de adoção que assustam, a distância entre o anúncio e o bastidor, e o primeiro exercício sério de ceticismo deste livro. Guarde deste capítulo só uma coisa: a linha do tempo é sua aliada — ela diz o que já é maduro, o que ainda é aposta e o que nunca passou de promessa.

## Referências

[1] OpenAI. "ChatGPT" (anúncio de lançamento, 30/11/2022). openai.com/index/chatgpt.

[2] GitHub. "Introducing GitHub Copilot, your AI pair programmer" (29/06/2021) e "GitHub Copilot is generally available to all developers" (21/06/2022). github.blog.

[3] Microsoft. "Introducing Microsoft 365 Copilot: your copilot for work" (16/03/2023). blogs.microsoft.com.

[4] OpenAI. "ChatGPT release notes" (23/03/2023 — plugins; 06/07/2023 — Code Interpreter). help.openai.com/en/articles/6825453.

[5] Anthropic. "Introducing computer use for Claude 3.5 Sonnet" (22/10/2024). anthropic.com/news/3-5-models-and-computer-use.

[6] Google. "Introducing Gemini 2.0: our new AI model for the agentic era" (11/12/2024). blog.google. (Detalhe do Project Mariner: TechCrunch, 11/12/2024.)

[7] Anthropic. "Building effective agents" (19/12/2024). anthropic.com/engineering/building-effective-agents.

[8] OpenAI. "Introducing Operator" (23/01/2025). openai.com/index/introducing-operator.

[9] OpenAI. "Introducing ChatGPT agent" (17/07/2025). openai.com/index/introducing-chatgpt-agent.

[10] Microsoft. "Vibe working: introducing Agent Mode and Office Agent in Microsoft 365 Copilot" (29/09/2025). microsoft.com/en-us/copilot/blog.

[11] SpaceX Super Intelligence. "Introducing Grok Bot" (11/08/2026). grok.com/news/introducing-grok-bot.

[12] AP News. "Meta launches personal AI agent, Muse" (08/09/2026). apnews.com. (Nome interno Hatch e sistema Sentinel: Reuters, 08/09/2026.)

[13] OpenAI. "Introducing dots" (29/09/2026). openai.com/index/introducing-dots.

[14] Anthropic. "Introducing Claude Duet" (21/10/2026) e "Claude Duet is out of research preview" (10/12/2026). claude.com.

[15] McKinsey. "The State of AI 2025" (campo junho–julho/2025; publicação novembro/2025; 1.993 participantes, 105 países). mckinsey.com.

[16] Gartner. "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027" (25/06/2025). gartner.com/en/newsroom.