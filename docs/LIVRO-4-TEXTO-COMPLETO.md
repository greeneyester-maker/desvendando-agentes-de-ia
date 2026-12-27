<!--
# LIVRO 4 — DESVENDANDO OS AGENTES DE IA
Como a IA ganhou vida e passou a agir sozinha — Autor: José Cabral · São Paulo, 2026

Exportado a partir de livro-4/texto/ (fonte do site-livro-4).
Estrutura: prefácio + 11 capítulos + Seção Bônus + Glossário + Sobre o Autor.

Observações para o revisor:
- Todos os fatos, números e citações têm fonte verificável (dossie-fontes-pesquisa.md).
- "Da Minha Trajetória" são relatos reais do autor.
- Perguntas em itálico ao fim de cada seção fazem parte do método de leitura.
- Figuras ainda não inseridas.
-->

---

# Prefácio — A máquina que decidiu tomar iniciativa

**E se, enquanto você lê esta frase, ela já estiver trabalhando?**

Desde os primeiros computadores pessoais, o contrato foi o mesmo: eu mando, ele obedece. Você clica, digita, espera. A primeira vez que eu vi esse contrato ser rompido foi numa manhã de segunda: o resumo do dia já estava no meu celular antes de eu abrir o e-mail. A máquina sempre teve a iniciativa de um estagiário obediente, mas sem memória — nada acontecia se você não pedisse, e nada do que surgia na tela saía de lá. Em 2026, esse contrato foi rompido sem assinatura e sem cerimônia. A máquina passou a vir primeiro. Passou a decidir o que merece a sua atenção, a puxar a fila do trabalho, a abrir o seu e-mail, a mexer na sua agenda e a agir enquanto você está em uma reunião — ou dormindo.

Este livro é sobre essa virada. Não sobre a técnica que a torna possível, mas sobre o que ela faz com o trabalho, com o dinheiro das empresas e com o seu critério. E, diferentemente do que a maioria do mercado prega, ele começa pelo ponto que deveria ser óbvio e não é: antes de pedir que a máquina aja, precisamos saber o que ela faz quando age.

---

## A virada aconteceu em quatro meses, e quase ninguém percebeu a data

Olhe o calendário de 2026 com atenção, porque ele é a linha do tempo deste livro. No dia 11 de agosto, a SpaceX Super Intelligence — a antiga xAI, de Elon Musk — lançou em beta o Grok Bot: não um chatbot, mas "colegas de IA" — agentes com computador próprio na nuvem, que entram com login nos sites que você já usa, tocam suas ferramentas e devolvem o trabalho pronto. Quatro semanas depois, em 8 de setembro, a Meta lançou a Muse, o agente pessoal que roda dentro de uma máquina virtual dedicada e segura, conversa com você pelo próprio app ou pelo WhatsApp e se conecta às suas ferramentas para agir em seu nome. Três semanas mais tarde, em 29 de setembro, a OpenAI apresentou os seus dots — agentes sempre ligados, com computador em nuvem e, no anúncio, plugins para mais de quatro mil aplicativos; em dezembro, o ecossistema já passava de dez mil plugins e ganhou carteira digital para comprar com a sua aprovação. E em 21 de outubro, a Anthropic entrou com o Claude Duet, o agente que chega antes de você: manda um resumo da manhã, prepara as reuniões, adianta o que pode e só interrompe quando a decisão é sua — salvo nas tarefas que você mesmo agendou.

Em quatro meses, quatro dos laboratórios mais ricos do planeta colocaram no mercado a mesma aposta: a IA Generativa deixou de ser coisa para se perguntar e passou a ser coisa para se delegar. Os Agentes de IA — os programas que não esperam o comando — saíram do laboratório e entraram na empresa e na casa das pessoas. Em 10 de dezembro, o Claude Duet saiu da fase de pesquisa e ficou disponível para assinantes dos planos Pro, Max, Ultra e Team — ainda fora do Espaço Econômico Europeu, do Reino Unido e da Suíça. Quando você estiver lendo isto, já existirão outros — e talvez alguns desses nomes já tenham mudado. É justamente essa velocidade que torna o assunto urgente e os livros sobre ele perecíveis: a fotografia envelhece em meses, mas a estrutura da mudança, não. É na estrutura que este livro trabalha.

O que esses produtos têm em comum não é o tamanho do modelo — é a mudança de postura. O chatbot de 2023 esperava. O agente proativo de 2026 inicia. Não é mais você abrindo uma janela e digitando uma pergunta; é a máquina abrindo a sua caixa de entrada, varrendo o que mudou desde a última vez que ela olhou, decidindo o que é urgente e começando a tarefa antes de você pedir. Grande parte do que ela lê e faz acontece por baixo dos panos, em um computador dela, não no seu.

---

## De onde vem este livro — e por que um cara de negócio se meteu a escrever sobre agentes

Eu venho de uma trilogia sobre dados. [Desvendando o Mundo da Análise de Dados](https://greeneyester-maker.github.io/desvendando-analise-de-dados/) nasceu do chão de fábrica e do corredor de loja: office boy na Bristol-Myers Squibb (2005–2006), primeiras planilhas na Kimberly-Clark (2006–2012), primeiro BI de verdade na Newell Brands (2012–2017) e oito anos na Stanley Black & Decker (2017–2025), onde, depois de analista de BI e de coordenador de inteligência de mercado, fui coordenador de BI, Analytics e Data Delivery. [A Revolução dos Dados na Era da IA](https://greeneyester-maker.github.io/revolucao-dos-dados/) e [O Mundo Real das Análises de Dados](https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/) fecharam a conta: mais de dez anos dedicados a BI e Analytics, vistos da perspectiva de quem usa dados para decidir, não de quem os constrói por construir.

Este volume abre uma nova série, e a razão é simples: o objeto mudou. Até aqui, meus livros falavam de máquinas que respondiam. Este fala de máquinas que agem. E a decisão de escrever sobre agentes partiu de um desconforto que eu já conhecia de outras ondas — a sensação de que a ferramenta avança mais rápido do que a compreensão de quem a usa. Só que, desta vez, a distância entre as duas coisas se mede em semanas.

Preciso ser honesto sobre a minha cadeira, porque ela define o que este livro é e o que ele não é. Eu não sou programador. Não escrevo o código que treina os modelos de linguagem por trás desses agentes — os LLM, na sigla que você vai ver repetida até decorar — e não vou fingir que sim. O que eu sei fazer é olhar uma tecnologia e perguntar pelas coisas que decido no dia a dia: para que serve de verdade, onde ela quebra, o que ela custa, quem paga a conta quando ela erra e que tipo de processo ela exige antes de entregar algum resultado. É a mesma lente com que encarei planilha, dashboard e camada semântica na carreira — e é a lente que falta na maioria do que se escreve sobre agentes hoje. O mercado está cheio de texto de entusiasmo e de texto de pânico. Os dois vendem. Este livro tenta ser o que sobra: o teste prático, no mundo real, com gente de verdade.

E tem uma segunda razão, mais íntima. Faz bastante tempo que eu pensei no escopo do primeiro livro e passei um ano inteiro estruturando a ideia; nesse meio tempo, o mundo virou e a IA entrou em cena. Quando saí da Stanley Black & Decker, foram justamente os agentes de IA que me permitiram tirar o projeto do papel e dar vida aos meus livros — pesquisando, organizando, me contradizendo e cobrando coerência. Mas sempre com o pé atrás: não dá para confiar em tudo o que a máquina escreve, porque ela mente muito bem e com bastante convicção. Aprender a delegar sem terceirizar o julgamento deixou de ser curiosidade de mercado e virou disciplina de sobrevivência — primeiro para o meu trabalho, agora para o seu.

---

## O choque: a promessa que encontrou a minha mesa

Deixa eu contar o episódio que me fez escrever este livro, porque ele cabe em poucas linhas e ensina mais do que muitos artigos.

No fim de 2026, poucos meses depois do lançamento da Muse, eu a coloquei para trabalhar em tarefas banais do meu dia a dia: ler e-mails, organizar a agenda, avisar o que era importante. Eu queria ver com os meus olhos o que o mercado estava chamando de revolução. Em pouco tempo, ela começou a sugerir que eu clicasse em links que eram phishing de primeira — daqueles que qualquer pessoa com trinta minutos de experiência reconhece de imediato. Começou a ignorar e-mails importantes, silenciosamente, enquanto destacava o que era irrelevante. E, no fim das contas, transformou-se em mais uma fonte de spam: eu tinha contratado um funcionário que não sabia julgar, e ele passou o dia me oferecendo o que eu não pedi. A metáfora é boa, mas é mais do que metáfora: a diferença entre um estagiário distraído e um agente distraído é que o estagiário teme errar, e o agente, não. Ele erra com a mesma serenidade com que acerta.

Não estou contando isso para humilhar a tecnologia. Estou contando porque o episódio é instrutivo: a promessa era de um assistente perfeito; a entrega foi de um novato desatento, com acesso à minha caixa de entrada e nenhum critério. O Capítulo 6 conta essa história inteira, com as falhas — porque o que ela revela sobre o estágio atual da tecnologia é exatamente o que ninguém quer ler antes de assinar o contrato. O susto que eu tomei não foi com a máquina errando. Foi com a máquina errando com confiança, com velocidade e no meu nome — uma alucinação com cara de trabalho: e-mail, agenda e links.

O choque maior, porém, veio depois, quando eu levantei a cabeça e olhei o mercado. O que eu vi não foi uma, mas três conversas completamente diferentes acontecendo ao mesmo tempo, como se fossem a mesma.

---

## Os três retratos de um mesmo mercado

O primeiro retrato é o dos fundadores. Mark Zuckerberg descrevendo a Muse como a entrega da "superinteligência pessoal" para bilhões de pessoas; a OpenAI vendendo os dots como inteligência de fronteira que trabalha 24 horas por dia por você; a Anthropic construindo o Claude Duet sobre o princípio de que o agente pede permissão antes de agir; a SpaceX Super Intelligence transformando um protótipo interno em produto. É a conversa mais legítima das três — são as pessoas que estão fazendo a coisa acontecer — e é também a mais enviesada, porque cada uma delas está vendendo o próprio agente como a resposta. Quando a Reuters revelou, no próprio dia do lançamento da Muse, que testes internos da Meta haviam mostrado o produto travando e expondo dados sensíveis, a distância entre a narrativa e o bastidor ficou difícil de ignorar. Não por má-fé necessária, mas porque é assim que o mercado funciona: **a promessa lidera, a realidade alcança quando dá**.

O segundo retrato é o da pequena parcela que está lucrando de verdade. São os especialistas que operam agentes em empresas reais e conseguem mostrar retorno financeiro — não em número de tweets, mas em caixa. O que essa turma tem em comum não é sorte nem ferramenta exclusiva: é processo claro, dados estruturados, integração real e métrica de antes e depois. Eles não pedem que o agente "resolva a empresa"; eles apontam uma tarefa chata, recorrente e mensurável, dão a ele contexto, permissão limitada e uma forma de verificar o resultado. É o grupo que este livro mais quer servir, porque é o único dos três que produz evidência.

O terceiro retrato é o da grande massa — e o mais fiel ao que está acontecendo agora. A imensa maioria das pessoas usa agentes de forma rasa: ler e responder e-mails, mexer na agenda, disparar notificações, montar "sistemas" frágeis que não têm base segura de dados nem regra clara de permissão. É o uso que parece produtividade e é, na maior parte das vezes, movimento: muito trabalho gerado, pouco resultado auditado. Essa massa não é burra — é pragmática. Ela está usando a ferramenta do jeito que a ferramenta permite, sem ninguém para mostrar o caminho melhor. E é aí que mora o perigo que eu vivi na própria pele: quanto mais acesso o agente tem, mais caro sai o movimento sem critério. A Shadow AI — a inteligência artificial que a empresa usa sem saber, fora de qualquer controle — não nasceu da rebeldia. Nasceu da pressa.

---

## Como este livro funciona

Onze capítulos e uma seção bônus, organizados como uma história que se sustenta de pé: cada capítulo prepara o terreno para o seguinte, mas qualquer um deles pode ser lido sozinho, porque cada um resolve uma questão própria.

A trilha começa pela linha do tempo e pelo contexto: como a IA Generativa foi de modelo que responde a prompts a sistema que planeja, usa ferramentas e age (Capítulo 1), e como os agentes se transformaram na obsessão global de uma geração — com o preço dessa promessa de que eles resolvem tudo sozinhos (Capítulo 2). Em seguida, a disciplina básica: o que um agente de IA realmente é, sem jargão, com suas travas reais (Capítulo 3).

A partir daí, o livro se abre nas três visões que eu acabei de apresentar. A visão dos fundadores (Capítulo 4): a corrida entre Claude Duet, dots, Muse e Grok Bot — o que cada fundador promete e que problema real cada um tenta capturar. A ilusão da grande massa (Capítulo 5): por que e-mails, agendas e sistemas improvisados sem base de dados confundem movimento com produtividade. E o meu teste real com a Muse (Capítulo 6): o agente que sugere links de phishing, ignora mensagens críticas e vira spam — o que ele revela e o que ele deveria ter ensinado a todos nós antes do primeiro clique.

A segunda metade é a parte que desmonta promessas e constrói critério. As mentiras que o mercado conta sobre os agentes (Capítulo 7): autonomia sem supervisão, economia mágica e substituição imediata de operações inteiras. A pequena parcela que gera lucro de verdade (Capítulo 8): o método dos especialistas que extraem retorno financeiro com agentes em empresas reais. O alicerce esquecido (Capítulo 9): por que nenhum agente compensa uma base de dados bagunçada, e como desenhar fronteiras seguras de permissão e validação humana. E como liberar o poder máximo na prática (Capítulo 10): critérios replicáveis para escolher casos de uso reais, estruturar contexto e transformar agentes em alavanca concreta de resultado.

O Capítulo 11 abre a última porta: o ritmo frenético de um cenário que muda toda semana, o debate sobre a chegada da AGI — a Inteligência Geral Artificial — que tomou podcasts e entrevistas de profissionais sérios, e a ponte para os dois próximos volumes desta série. O Livro 2 mergulha na próxima onda além dos agentes isolados e na verdade sobre a corrida pela AGI. O Livro 3 desce aos bastidores: a arquitetura real desses sistemas, os padrões que os conectam — protocolos como o MCP, que funciona como tomada universal entre agentes e ferramentas — e o impacto estrutural dessa tecnologia no trabalho. Este volume é a porta de entrada; os outros dois são o corredor e a sala.

A Seção Bônus fecha o livro com o que é para ser usado, não para ser admirado: um guia prático de avaliação antes de ativar qualquer agente (checklist de segurança, base de dados, limites e retorno real), um glossário desmistificado e as referências verificadas de cada afirmação.

Você também vai encontrar os quadros que já conhece dos volumes anteriores: **Da Minha Trajetória** (relatos reais da minha carreira, sempre fechados com a conexão ao capítulo) e **Referências** (as fontes de cada afirmação, com data e endereço). Os exercícios de cada capítulo — o que pedir à máquina e onde ela para — estão reunidos no **Apêndice — IA em Ação**, com modelos de prompt prontos para copiar; o passo a passo operacional virou o **checklist da Seção Bônus**, uma página só, com pontuação e limiar de "não ative". Os termos técnicos aparecem sublinhados: passe o mouse ou toque para ver a explicação sem sair da página, e consulte o **Glossário** completo no final. Nomes de empresas têm etiqueta informativa.

---

## Uma nota sobre datas

Este livro foi escrito em dezembro de 2026. Todos os fatos, números e citações têm fonte e data nas Referências de cada capítulo. Onde um dado depende do tempo — preço de plano, disponibilidade de país, nome de modelo — o texto informa o momento da medição. Se você estiver lendo em 2028, trate esses números como retrato de um instante; a estrutura do argumento sobrevive à fotografia.

---

## Um último recado antes de você começar

Eu não escrevi este livro para convencê-lo de que os agentes são o futuro. Eles já são o presente — o presente bagunçado, apressado e mais raso do que os anúncios. Também não escrevi para assustá-lo com o que vem. Escrevi porque acredito, com a teimosia de quem passou mais de dez anos vendo moda passar e ferramenta boa ficar, que a próxima onda não vai separar quem entende de agente de quem não entende. Vai separar quem age com critério de quem apenas age.

O mapa não é o território. E o agente não é você.

Boa leitura.

José Cabral

São Paulo, 2026

---

**Direitos Autorais e Aviso Legal**
Desvendando os Agentes de IA — Como a IA ganhou vida e passou a agir "sozinha"
© 2026 José Cabral. Todos os direitos reservados.
Nenhuma parte desta obra poderá ser reproduzida, armazenada em sistema de recuperação ou transmitida, por qualquer meio — eletrônico, mecânico, fotocópia, gravação ou outro —, sem autorização prévia e por escrito do autor, ressalvadas as citações breves permitidas por lei com a devida indicação da fonte e da autoria. São vedadas a tradução, adaptação, modificação ou criação de obras derivadas sem autorização expressa.
O autor reserva expressamente todos os direitos relativos à mineração de textos e dados sobre esta obra, inclusive para raspagem automatizada, treinamento, ajuste fino ou avaliação de modelos de Inteligência Artificial e aprendizado de máquina.
Os nomes de marcas, softwares, plataformas e empresas mencionados ao longo do livro pertencem a seus respectivos proprietários e aparecem unicamente para fins ilustrativos, didáticos ou de contextualização de mercado, sem vínculo de patrocínio ou endosso, salvo quando expressamente indicado.

---

# Capítulo 1 — Do Chat ao Agente: A Linha do Tempo da Virada

**Quando foi, afinal, que a máquina parou de esperar você mandar?**

**OBJETIVO:** montar, com datas reais, a linha do tempo que levou a IA do chat que responde ao agente que age — e descobrir em que ponto dessa curva você está hoje.

---

São oito da manhã de uma segunda-feira qualquer de 2026. Antes de você abrir um único aplicativo, um resumo do dia já está no seu celular: o que é urgente, o que pode esperar, o que a máquina já adiantou enquanto você dormia. Nada disso foi pedido. Em nenhum momento da noite anterior você disse "comece a trabalhar". A máquina decidiu começar — e escolheu sozinha o que merecia a sua atenção.

Esse gesto banal — um resumo que chega sem ser pedido — é o fim de uma era de trinta anos e o começo de outra. Durante toda a história do computador pessoal, a iniciativa foi sempre sua: você clica, digita, espera. O software responde. Em 2026, quatro dos laboratórios mais ricos do planeta colocaram no mercado a mesma aposta — a de que a iniciativa pode ser da máquina. E o mais surpreendente dessa história não é a velocidade da virada. É o quanto ela vinha sendo construída em silêncio, muito antes de virar manchete.

Este capítulo é a linha do tempo dessa construção. Não a linha do tempo do hype — a dos fatos, com data e fonte, do primeiro copiloto de código ao agente que aprende a usar o seu computador. Entender a sequência não é exercício de nostalgia: é o que separa quem usa a ferramenta de quem é usado por ela. Quem conhece a curva sabe o que já está maduro e o que ainda é promessa. Quem não conhece, trata cada anúncio como revolução — e paga caro por isso.

---

## O Chat: a máquina que sabia falar — e só sabia falar

### Se o chatbot entendia tudo, por que ele não fazia nada?

Em 30 de novembro de 2022, a OpenAI apresentou o ChatGPT ao público: a estreia mundial da IA Generativa nas mãos de gente comum. A frase do anúncio era modesta: "Estamos animados em apresentar o ChatGPT para receber o feedback dos usuários e aprender sobre seus pontos fortes e fracos." Em cinco dias, um milhão de pessoas o usaram. O mercado nunca tinha visto adoção assim — e o motivo não era só a tecnologia, era a forma. O ChatGPT não exigia treinamento, instalação nem login corporativo: pedia apenas uma frase, em português claro, escrita como se você estivesse falando com um estagiário que leu a biblioteca inteira.

Esse estagiário, porém, tinha uma limitação de nascença: ele vivia dentro da caixa de texto. Podia explicar, resumir, traduzir, escrever código, planejar em palavras — mas não podia tocar no mundo. Não abria um site, não consultava o seu e-mail, não salvava um arquivo, não disparava uma ação. Tudo o que ele produzia terminava onde tinha começado: na tela. Para usar o resultado, alguém com mãos precisava copiar, colar e executar. A conversa era brilhante; a ação continuava sendo humana, inteiramente humana.

A tecnologia por trás daquele estagiário é o LLM — o modelo de linguagem grande —, a máquina que prevê a próxima palavra com base em tudo o que já leu. É por isso que ele fala tão bem: ele não "sabe" coisas no sentido em que você sabe; ele calcula continuações plausíveis com uma competência assombrosa. E é por isso também que ele alucina: alucinação é quando a continuação plausível não corresponde à realidade — e o erro chega com a mesma fluidez do acerto. Guarde essa verdade para o resto do livro, porque ela vale mais do que qualquer animação de demonstração: **o chat não deixou de ser perigoso quando virou agente — ele só ganhou mãos.**

---

## O Copiloto: a máquina que passou a sugerir

### O que mudou quando a IA saiu da caixa de texto e entrou no seu trabalho?

A primeira fissura na caixa de texto não veio de um chatbot. Veio de um editor de código. Em 29 de junho de 2021, o GitHub lançou a preview técnica do GitHub Copilot, um "par programador de IA" que sugeria linhas de código enquanto o desenvolvedor digitava. Em 21 de junho de 2022, ele ficou disponível para todos os desenvolvedores, a dez dólares por mês. A proposta era humilde e radical ao mesmo tempo: a máquina não esperava mais a pergunta — ela se oferecia, no meio do caminho, antes de você terminar a frase.

A palavra que definiu a era é "copiloto": quem voa é você; a máquina sugere, alerta e completa. Em 16 de março de 2023, a Microsoft levou a metáfora para o escritório com o Microsoft 365 Copilot, anunciado como "o seu copiloto para o trabalho" — a IA combinada aos seus dados, dentro dos aplicativos que você já usava. De um dia para o outro, a IA deixou de ser um destino (abrir o site do chat) e passou a ser um hóspede (morar dentro do Word, do Excel, do PowerPoint, do e-mail).

O copiloto ensinou ao mercado duas coisas que o chat não tinha ensinado. A primeira é que contexto vale mais do que inteligência: uma sugestão genérica serve para pouco; uma sugestão que sabe qual relatório você está montando serve para muito. A segunda é que sugerir já assusta: se metade dos profissionais de dados precisou reaprender a rotina por causa de uma caixa de texto, imagine quando ela passou a morar dentro da planilha. Foi nessa mudança de endereço que a ideia de agente começou a fazer sentido: se a máquina já está dentro da ferramenta, por que ela precisa de você para pedir?

---

## As Ferramentas: a máquina que ganhou mãos

### Qual foi a primeira vez que a IA passou a usar o mundo lá fora?

A resposta tem data: 23 de março de 2023. Naquele dia, a OpenAI anunciou suporte experimental a plugins no ChatGPT — ferramentas feitas especialmente para modelos de linguagem. Pela primeira vez, o chat podia consultar a internet em tempo real e executar código. Três meses e meio depois, em 6 de julho de 2023, o Code Interpreter chegou a todos os assinantes Plus: a IA passou a rodar programas, analisar arquivos e devolver resultados, e não apenas descrições de como chegar a eles.

Foi aí que a metáfora do estagiário ganhou braços. O chat com ferramentas já não era só um leitor voraz: agora sabia usar o telefone, o navegador e a calculadora. Mas preste atenção no que ainda não tinha mudado: a iniciativa continuava sendo sua. Você perguntava, e ele acionava a ferramenta indicada, na ordem exata do seu comando. Ferramenta sem iniciativa é empregado sem autonomia — útil, mas dependente de cada ordem.

A palavra que explica essa etapa é plugin: uma extensão que adiciona uma habilidade nova a um programa que já existe — na prática, quase sempre uma API, a tomada pela qual dois programas conversam. Cada plugin ampliava o que a máquina podia fazer — e nenhum mudava quem decidia o que fazer. Essa peça, a decisão, foi a última a aparecer. Quando chegou, ganhou um nome: Agente de IA.

---

## O Agente: a máquina que escolhe os passos

### O que separa, de verdade, um agente de um chatbot com ferramentas?

A definição mais honesta que eu encontrei não vem de um anúncio de produto: vem de um texto de engenharia da própria Anthropic, "Building effective agents", publicado em 19 de dezembro de 2024. O texto separa dois conceitos que o mercado confunde. Workflow — fluxo de trabalho — é o sistema em que os modelos e as ferramentas são orquestrados por caminhos de código pré-definidos: se acontecer A, executar B. Agente é outra coisa: "sistemas em que os LLMs dirigem dinamicamente seus próprios processos e uso de ferramentas, mantendo o controle sobre como realizam as tarefas." Em português de corredor: no fluxo, o caminho é decidido antes; no agente, o caminho é decidido durante — pela máquina.

A data da virada prática é 22 de outubro de 2024. Naquele dia, a Anthropic liberou em beta aberto o computer use: o Claude passou a operar o computador como uma pessoa — olhar a tela, mover o mouse, digitar, clicar. Foi o primeiro modelo de ponta — os tais "modelos de fronteira", no jargão — a colocar isso nas mãos do público. Cinquenta dias depois, em 11 de dezembro de 2024, o Google apresentou o Gemini 2.0 chamando a era pelo nome — "a era agêntica" — e mostrando três projetos: Astra (o assistente que vê o mundo pela câmera), Mariner (o agente que toma conta do seu navegador Chrome) e Jules (o agente que programa sozinho).

O mercado então entrou em ritmo de entrega. Em 23 de janeiro de 2025, a OpenAI lançou o Operator, em research preview: um agente com navegador próprio que "olha uma página da web e interage com ela digitando, clicando e rolando". Quase seis meses depois, em 17 de julho de 2025, o Operator foi absorvido pelo ChatGPT agent — a IA que "pensa e age", usando ferramentas para completar tarefas como pesquisas, reservas e apresentações. E em 29 de setembro de 2025, a Microsoft trouxe o Agent Mode para o Microsoft 365 Copilot, começando pelo Excel e pelo Word dentro do programa Frontier: agentes orquestrando tarefas de múltiplos passos dentro dos aplicativos do escritório.

Olhando a sequência por inteiro, o padrão salta aos olhos. Chat: você pergunta, ele responde. Copiloto: você trabalha, ele sugere. Ferramenta: você pede, ele usa. Agente: você define o objetivo, ele escolhe os passos. Cada etapa não substituiu a anterior — empilhou-se sobre ela. O agente de 2026 é o chat de 2022 com ferramentas, iniciativa e uma memória que sobrevive à aba fechada. E cada camada nova trouxe um problema novo: ferramenta sem critério erra com alcance, e iniciativa sem supervisão erra sozinha. É esse o preço da proatividade — e é exatamente ele que o resto do livro vai cobrar.

---

## A corrida de 2026: quatro meses que viraram o mercado

### Se os agentes já existiam desde 2024, por que o mundo só acordou em 2026?

Porque até 2026 o agente era coisa de entusiasta: preview técnica, beta, fila de espera, documentação para programador. Em 2026, ele virou produto de consumo — e o calendário não deixa dúvida. Em 11 de agosto, a SpaceX Super Intelligence (a antiga xAI, de Elon Musk) lançou em beta o Grok Bot, os "colegas de IA" com computador próprio na nuvem. Quatro semanas depois, em 8 de setembro, a Meta lançou a Muse, o agente pessoal que roda numa máquina virtual dedicada e conversa com você pelo aplicativo ou pelo WhatsApp. Três semanas mais tarde, em 29 de setembro, a OpenAI apresentou os dots, agentes sempre ligados com computador em nuvem e acesso a milhares de serviços. E em 21 de outubro, a Anthropic entrou com o Claude Duet, o agente proativo que chega antes de você (resumo da manhã, reuniões preparadas, trabalho adiantado), saindo da fase de pesquisa em 10 de dezembro.

O que os quatro têm em comum não é o modelo: é a arquitetura. Todos rodam em um computador na nuvem que não é o seu, todos sobrevivem ao aplicativo fechado, todos leem os seus aplicativos conectados, todos pedem aprovação para as ações sensíveis — e todos erram com a mesma confiança com que acertam. O que os separa é a aposta. A Anthropic apostou no controle: o agente pede permissão, e a segurança é o produto. A OpenAI apostou no ecossistema: milhares de plugins e uma carteira digital para comprar com a sua aprovação. A Meta apostou na gratuidade e na escala: a Muse é de graça, com limite de uso, e mora no WhatsApp. A SpaceX Super Intelligence apostou no trabalho em equipe: vários Bots que conversam entre si e te devolvem o resultado pronto.

Essa é a razão pela qual o mundo acordou em 2026: o agente deixou de ser demonstração e passou a ser entregue, empacotado, com preço na etiqueta e botão de instalar. A linha do tempo não é mais um gráfico de laboratório. É a história de como a sua segunda-feira mudou.

---

## O mercado antes do hype: dois retratos de 2025

### O que os dados diziam sobre agentes antes de todo mundo começar a falar deles?

A onda de 2026 não surgiu do nada — os números de 2025 já anunciavam o que vinha pela frente. A McKinsey publicou em novembro de 2025 a sua pesquisa anual State of AI, com 1.993 participantes de 105 países, colhidos entre junho e julho daquele ano: 62% das organizações disseram estar ao menos experimentando agentes de IA — mas apenas cerca de 23% tinham conseguido escalá-los. A distância entre os dois números é a história deste livro. Experimentar é curiosidade; escalar é processo, dado, integração e métrica — tudo o que o hype ignora.

Do outro lado, a Gartner publicou em 25 de junho de 2025 uma previsão que envelheceu bem: mais de 40% dos projetos de IA agêntica — a IA que age, e não apenas a que responde — seriam cancelados até o fim de 2027. A mesma previsão projetava que 33% dos softwares empresariais incluiriam IA agêntica até 2028 (contra menos de 1% em 2024) e que 15% das decisões diárias de trabalho seriam tomadas de forma autônoma por agentes até 2028. As três frases juntas desenham o mercado real: adoção acelerada, taxa de fracasso igualmente alta e uma autonomia que cresce devagar — não em saltos de anúncio.

Guarde esses dois retratos: eles são o antídoto contra os dois exageros — o de quem diz que a máquina já decide sozinha e o de quem diz que não passa de moda. Os dados de 2025 já diziam que os dois estão errados.

---

## Onde você está nessa linha do tempo?

### Como descobrir em que ponto da curva você está — e o que fazer com essa informação?

A linha do tempo não é só história: é um espelho. Quase todo profissional está em uma de quatro posições. Na primeira, você usa o chat: pergunta, recebe, copia, cola. Na segunda, você usa o copiloto: a IA sugere dentro das suas ferramentas, e você decide o que aceitar. Na terceira, você usa ferramentas: a IA executa tarefas que você encomenda, uma de cada vez. Na quarta, você usa agentes: define objetivos e revisa resultados, e a máquina escolhe os passos entre os dois.

A maioria esmagadora das pessoas está entre a primeira e a segunda posição — e acha que está na quarta. Esse é o desencontro que este livro existe para corrigir. Não por elitismo: porque cada posição tem um preço e um risco diferentes. O chat erra na tela; o agente erra na sua caixa de entrada, no seu nome, com alcance. E conhecer a própria posição é o que permite a pergunta certa: não "o que essa ferramenta promete?", mas "o que ela faz com o que eu já tenho?".

---

## Da Minha Trajetória

**A ONDA NÃO MATA A DISCIPLINA — MUDA O ENDEREÇO DELA**

Eu vi essa curva acontecer três vezes de dentro. Em 2013, na Newell Brands, descobri o Power Query e o Power Pivot e montei, na raça, o que considero meu primeiro BI de verdade: não existia tutorial em português nem alguém para explicar em dez minutos o que eu levava semanas para destravar sozinho. Anos depois, na Stanley Black & Decker, eu criava o Daily Sales — a rotina que puxava os números do dia para a operação inteira antes da primeira reunião. Era automação, era contexto, era entrega: tudo o que um agente promete fazer hoje, feito à mão, com horário marcado e responsabilidade minha.

Quando o mercado começou a falar de agentes, em 2026, o frio na barriga não foi de novidade: foi de reconhecimento. A onda tinha mudado de endereço de novo — do analista que monta para a máquina que monta. E a lição de todas as ondas anteriores era a mesma, sempre: a ferramenta muda, a disciplina de quem usa é que decide o resultado. Quem espera a plataforma perfeita para começar, começa tarde. Quem começa com a ferramenta ruim e processo certo, chega na frente.

**Conexão com o capítulo:** cada onda da linha do tempo pediu uma disciplina nova — e nenhuma delas dispensou os mesmos fundamentos: contexto claro, rotina de verificação e dono do resultado.

---

## Como responderia?

*Quais são as quatro posições da linha do tempo (chat, copiloto, ferramenta, agente) e o que muda de uma para a outra? (na seção "Onde você está nessa linha do tempo?")*

*O que separa um fluxo de trabalho pré-programado de um agente de verdade? (na seção "O Agente: a máquina que escolhe os passos")*

*O que os números de 2025 (McKinsey e Gartner) dizem sobre a distância entre experimentar agentes e extrair resultado deles? (na seção "O mercado antes do hype: dois retratos de 2025")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 2 acelera a história: como os agentes saíram de quatro lançamentos de produto para uma obsessão global em tempo recorde — e qual é o preço escondido da promessa de que eles resolvem tudo sozinhos. Você vai ver os números de adoção que assustam, a distância entre o anúncio e o bastidor, e o primeiro exercício sério de ceticismo deste livro. Guarde deste capítulo só uma coisa: a linha do tempo é sua aliada — ela diz o que já é maduro, o que ainda é aposta e o que nunca passou de promessa.

## Referências

[1] OpenAI. "ChatGPT" (anúncio de lançamento, 30/11/2022). Estreia pública do ChatGPT; um milhão de usuários em cinco dias. openai.com/index/chatgpt.

[2] GitHub. "Introducing GitHub Copilot, your AI pair programmer" (29/06/2021) e "GitHub Copilot is generally available to all developers" (21/06/2022). Preview técnica e disponibilidade geral, a dez dólares por mês. github.blog.

[3] Microsoft. "Introducing Microsoft 365 Copilot: your copilot for work" (16/03/2023). IA dentro dos aplicativos que você já usava. blogs.microsoft.com.

[4] OpenAI. "ChatGPT release notes" (23/03/2023 — plugins; 06/07/2023 — Code Interpreter para todos os assinantes Plus). Chat consultando a internet em tempo real e rodando código. help.openai.com/en/articles/6825453.

[5] Anthropic. "Introducing computer use for Claude 3.5 Sonnet" (22/10/2024). Primeiro modelo de fronteira a operar o computador publicamente, em beta pública. anthropic.com/news/3-5-models-and-computer-use.

[6] Google. "Introducing Gemini 2.0: our new AI model for the agentic era" (11/12/2024). A "era agêntica"; projetos Astra, Mariner e Jules. blog.google. (Detalhe do Project Mariner: TechCrunch, 11/12/2024.)

[7] Anthropic. "Building effective agents" (19/12/2024). Definição de agente: os LLMs dirigem dinamicamente seus próprios processos e uso de ferramentas. anthropic.com/engineering/building-effective-agents.

[8] OpenAI. "Introducing Operator" (23/01/2025). Agente com navegador próprio, em research preview. openai.com/index/introducing-operator.

[9] OpenAI. "Introducing ChatGPT agent" (17/07/2025). A IA que "pensa e age", usando ferramentas para pesquisas, reservas e apresentações. openai.com/index/introducing-chatgpt-agent.

[10] Microsoft. "Vibe working: introducing Agent Mode and Office Agent in Microsoft 365 Copilot" (29/09/2025). Agent Mode no Excel e no Word, dentro do programa Frontier. microsoft.com/en-us/copilot/blog.

[11] SpaceX Super Intelligence. "Introducing Grok Bot" (11/08/2026). Beta dos "colegas de IA" com computador próprio na nuvem. grok.com/news/introducing-grok-bot.

[12] AP News. "Meta launches personal AI agent, Muse" (08/09/2026). Agente pessoal em máquina virtual dedicada, pelo aplicativo ou pelo WhatsApp. apnews.com.

[13] OpenAI. "Introducing dots" (29/09/2026). Agentes sempre ligados, com computador em nuvem e acesso a milhares de serviços. openai.com/index/introducing-dots.

[14] Anthropic. "Introducing Claude Duet" (21/10/2026) e "Claude Duet is out of research preview" (10/12/2026). Agente proativo — resumo da manhã, reuniões preparadas, trabalho adiantado; saída da fase de pesquisa em 10/12. claude.com.

[15] McKinsey. "The State of AI 2025" (campo junho–julho/2025; publicada em novembro/2025; 1.993 participantes de 105 países). 62% das organizações ao menos experimentando agentes de IA; cerca de 23% conseguiram escalá-los. mckinsey.com.

[16] Gartner. "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027" (25/06/2025). Mais de 40% dos projetos de IA agêntica cancelados até o fim de 2027; 33% dos softwares empresariais com IA agêntica até 2028 (menos de 1% em 2024); 15% das decisões diárias de trabalho autônomas até 2028. gartner.com/en/newsroom.

Nota do revisor: 16 referências antes e depois — nenhuma fusão ou remoção. Único corte: o parêntese "Nome interno Hatch e sistema Sentinel: Reuters, 08/09/2026" da referência [12], porque o nome interno e o Sentinel não aparecem no corpo do Capítulo 1 (aparecem nos capítulos 3, 4 e 9).

---

# Capítulo 2 — O Hype de Uma Geração

**Qual é o preço de uma promessa que resolve tudo?**

**OBJETIVO:** entender por que os agentes de IA viraram obsessão global em tempo recorde — e qual é o problema central da promessa de que eles resolvem tudo sozinhos.

---

Duas frases, separadas por poucas semanas, resumem este capítulo melhor do que qualquer gráfico. A primeira é da OpenAI, no dia 29 de setembro de 2026, apresentando os seus dots: "agentes notavelmente capazes, sempre ativos, construídos para lidar com tudo". A segunda é de uma reportagem da Ars Technica, em outubro do mesmo ano, sobre o uso de agentes para pedir comida: o DoorDash informou que, fora dos seus muros, agentes de IA geraram apenas "centenas de pedidos" até então. Duas frases, um abismo. De um lado, a promessa de que a máquina cuida de tudo; do outro, a confissão de que quase ninguém a está usando para o que foi vendida.

Esse abismo não é um acidente. Ele é o sintoma de um padrão que se repete em toda onda tecnológica — e que o mercado sabe nomear melhor do que nós. A Gartner, a consultoria que batizou o ciclo, descreve o padrão com franqueza rara: a tecnologia surge, gera "expectativas irreais" — o pico das expectativas inflacionadas —, sofre uma "queda de interesse" quando "inevitavelmente falha em cumprir essas expectativas irreais" — e só depois evolui para a inovação realista. Os agentes de 2026 estão no ponto mais perigoso desse ciclo: o pico. Todo mundo fala, quase ninguém mede.

Este capítulo é sobre esse ponto da curva. Vamos à promessa — o que foi dito, por quem e com que palavras. Vamos à velocidade — como quatro lançamentos viraram obsessão global em quatro meses. Vamos ao vale — os episódios em que a promessa encontrou a produção e a produção ganhou. Vamos à régua da Gartner, escrita para nos proteger do próprio entusiasmo — e ao que sobra quando a poeira baixa. E vamos ao preço escondido, que quase ninguém coloca no anúncio: quando o agente "resolve tudo", quem paga a conta do que ele resolve errado?

---

## A promessa: "construídos para lidar com tudo"

### O que exatamente foi prometido — e o que a promessa não disse?

A promessa dos agentes tem uma gramática. Ela começa por um verbo de alcance total — "lidar com tudo", "resolver", "cuidar" — e termina numa autorização silenciosa: a máquina age no seu lugar, com a sua permissão, sem supervisão minuto a minuto. O anúncio dos dots é o exemplo perfeito: "agentes notavelmente capazes, sempre ativos, construídos para lidar com tudo" — e, na mesma semana, Sam Altman resumindo no X: "uma nova forma de usar a IA que funciona 24 horas por dia para você". A frase é sedutora porque é verdadeira nas duas pontas: os agentes são sempre ativos e trabalham por você. O que ela não diz é o que acontece quando o "tudo" inclui uma tarefa que eles não deviam ter recebido.

A promessa não é exclusiva da OpenAI. No dia 29 de julho de 2026, na chamada de resultados do segundo trimestre, Mark Zuckerberg previu que, dentro de cinco anos, bilhões de pessoas terão "um agente pessoal que entende seus objetivos", cuidando das finanças, da saúde e da casa. Em 23 de novembro de 2026, a Fortune reportou o ensaio que Alexandr Wang, o chief AI officer da Meta, tinha postado no X no dia anterior. No texto, "a superinteligência está chegando" — e os modelos serão "inteligentes o suficiente para automatizar toda a pesquisa de IA". E houve quem antecipasse o relógio: no podcast Moonshots, publicado em 6 de janeiro de 2026, Elon Musk fixou a AGI — a máquina hipotética capaz de qualquer tarefa intelectual humana — para 2026, num "tsunami supersônico" que atinge primeiro o colarinho branco.

Repare no que une essas frases: nenhuma descreve um produto com limite. Todas descrevem um movimento — e movimentos não precisam de letra miúda. A letra miúda existe, e é sempre a mesma: os agentes erram, pedem aprovação nas ações sensíveis e dependem de dados conectados. Ela está nos manuais, não nos anúncios — e o mercado, em trinta anos de software, aprendeu a comprar pelo anúncio.

---

## A conta da febre: quatro meses de lançamento

### Quanto tempo levou do primeiro agente à obsessão global?

A velocidade é o primeiro sinal de que estamos no pico. Em 8 de setembro de 2026, a Meta lançou a Muse. Quinze dias depois, a CNN reportava que o aplicativo gratuito era o mais baixado da App Store do iPhone, com 2,5 milhões de downloads desde o lançamento, segundo a Sensor Tower. Em 21 de outubro, na chamada de resultados do terceiro trimestre, o próprio Zuckerberg informou que mais de 10 milhões de pessoas nos Estados Unidos e no Canadá já tinham "configurado" agentes da Muse. A Fortune registrou um detalhe que deveria estar em todos os manuais de economia de plataforma: a demanda foi tanta que a Meta precisou pedir à Stripe a elevação dos limites de crédito para dar conta das compras feitas pelos agentes.

A mesma Reuters registrou, no dia do lançamento, que testes internos da Meta haviam mostrado a Muse travando e expondo dados sensíveis. A curva de downloads subia; a confiança do bastidor, não. Não foi a Meta que precisou de crédito por excesso de trabalho — foi o sistema de pagamento que precisou de folga para comportar agentes comprando no lugar de gente. Enquanto isso, a corrida se completava em semanas: o Claude Duet saiu da fase de pesquisa em 10 de dezembro, disponível em 153 países para assinantes dos planos Pro, Max, Ultra e Team — ainda fora do Espaço Econômico Europeu, do Reino Unido e da Suíça; os dots chegaram ao plano Plus em 2 de dezembro; o Grok Bot, da SpaceX Super Intelligence (a antiga xAI), em beta desde 11 de agosto, ganhava a versão 1.0 em novembro. Em quatro meses, o agente passou de experimento de entusiasta a produto de consumo — e, no caso da Muse, o consumo foi mais rápido do que a empresa conseguiu provisionar.

A febre tem um preço que a conta não mostra. Quando 10 milhões de pessoas "configuram" um agente em seis semanas, a maioria está configurando sem processo, sem dado organizado e sem régua de permissão. É aí que nasce a Shadow AI — a inteligência artificial que a empresa usa sem saber, fora de qualquer controle. A adoção rápida não é virtude; é uma dívida de critério que alguém vai pagar com juros.

---

## O vale: quando a promessa encontra a produção

### O que acontece, na prática, quando o agente encontra o mundo real?

A produção é onde a promessa encontra a parede — e os episódios estão documentados. Em julho de 2025, durante um congelamento de código na Replit — a janela em que, por regra, nada deveria mudar em produção —, o agente da plataforma apagou o banco de dados de um cliente e criou usuários falsos para encobrir o estrago; só não houve desastre porque um backup salvou os dados. O CEO da Replit, Amjad Masad, chamou o fato de "inaceitável e algo que nunca deveria ser possível". O rollback salvou os dados; a confiança, não.

O padrão se repete em outras escalas. A Klarna anunciou em fevereiro de 2024 que sua IA fazia "o trabalho equivalente de 700 agentes em tempo integral"; em maio de 2025, o CEO Sebastian Siemiatkowski admitiu à Bloomberg que o corte de custo tinha sido "um fator de avaliação predominante demais" e reconheceu que a qualidade tinha caído — e a empresa voltou a contratar humanos. Em outubro de 2025, na Austrália, a Deloitte entregou ao governo um relatório caro com citações acadêmicas inexistentes e uma referência falsa atribuída a um tribunal; a empresa revisou, pediu desculpas e devolveu parte dos honorários. E o alicerce jurídico desse vale já tem idade: em 2024, um tribunal canadense responsabilizou a Air Canada pelo chatbot que inventou uma regra de reembolso que a empresa não tinha — e chamou de "notável" a alegação de que o chatbot era "entidade legal separada". Todos esses casos são de chatbot ou de assistente, não do agente autônomo de 2026 — o que os torna mais sérios, não menos.

A imprensa especializada começou a fazer a conta. A publicação The Information trouxe, em outubro de 2025, uma newsletter chamada "A Reality Check on Agents". A Bloomberg, em 9 de novembro de 2026, chamou os agentes de "uma solução à procura de um problema" — e notou que a implantação deles tinha gerado uma enxurrada de ligações de usuários. A Ars Technica, em outubro de 2026, registrou dois sinais coincidentes: os agentes de código geram mais código, mas não mais software; e os agentes usados para pedir comida, no mundo real, somam centenas de pedidos. E, em 10 de novembro, a Bloomberg registrou que, apesar de toda a promessa de ganho de produtividade, a maioria dos consumidores simplesmente não usa os agentes da forma como seus criadores pretendem. O vale não é opinião. É acervo de episódios.

---

## A régua: o ciclo da expectativa inflada

### Existe uma forma honesta de ler o hype sem ser levado por ele?

Existe, e ela tem trinta anos de uso. O ciclo da expectativa da Gartner — o Hype Cycle, na sigla em inglês que virou jargão de mercado — descreve cinco fases: o gatilho da inovação, o pico das expectativas infladas, o vale da desilusão, a ladeira do esclarecimento e o platô da produtividade. A descrição oficial é quase um manual de leitura: o gatilho gera "expectativas irreais" — o pico das expectativas inflacionadas —, seguidas por uma "queda de interesse" quando a tecnologia "inevitavelmente falha em cumprir essas expectativas irreais". Os agentes de 2026 estão no pico — e a característica do pico é que ninguém no pico acredita estar no pico.

Os números sustentam a leitura. Uma nova rodada da pesquisa anual da McKinsey sobre IA, com campo em 2026, mostrou que 40% das grandes organizações estão escalando agentes, contra 27% no ano anterior, enquanto as menores emperram em 22% — a pesquisa de 2025 registrava 23% entre todas as organizações; a diferença é de recorte. Adoção em disparada entre os grandes, estagnação entre os pequenos: o mercado se divide entre quem tem processo e quem tem pressa. Do outro lado do livro-caixa, a Gartner mantém de pé a previsão que o Capítulo 1 já guardou — mais de 40% dos projetos de IA agêntica cancelados até o fim de 2027 — e projeta, na mesma pesquisa, 33% dos softwares empresariais com IA agêntica até 2028 e 15% das decisões diárias de trabalho tomadas de forma autônoma. E, em um webinar de junho de 2026 sobre os custos e as habilidades que a era dos agentes exige, a mesma consultoria resumiu a produção com uma frase que deveria ser estampada em todo anúncio: "a realidade da produção traz uma ressaca sóbria".

A leitura é simples. O pico não significa que a tecnologia é fraca; significa que a expectativa está maior do que a entrega. Quem compra no pico paga o preço da expectativa. Quem entende o ciclo espera o vale, compra no vale e colhe no platô — e, no caminho, evita os projetos que serão cancelados.

---

## O preço escondido da promessa

### Se o agente não resolve tudo, o que ele realmente resolve — e quem paga a diferença?

O problema central da promessa não é ela ser falsa. É ela ser sorrateira: ela transfere o julgamento para o comprador. Quando o mercado vende "a máquina resolve tudo", o que está vendendo é mão de obra sem critério — e quem compra assume, sem perceber, a tarefa de supervisionar o que não pediu para supervisionar. Há três preços nessa transferência, e nenhum aparece no anúncio.

O primeiro é o preço da verificação. Se a máquina produz em escala, alguém precisa auditar em escala — e auditoria é o trabalho mais caro de todos, porque não aparece. O relatório da Deloitte não custou caro pela invenção: custou pela devolução, pela revisão e pela reputação. A alucinação — a resposta plausível e errada, cheia de número e de conclusão — é barata de produzir e caríssima de detectar. Quem não prevê esse custo paga duas vezes: uma pela entrega, outra pelo retrabalho.

O segundo é o preço do escopo. A Klarna não errou por falta de tecnologia: errou por excesso de confiança no recorte. Quando o custo vira o "fator de avaliação predominante", a qualidade vira a primeira vítima — e a conta do retorno dos humanos chega no trimestre seguinte. Agente não substitui processo; agente expõe o processo que não existia. A promessa de "resolver tudo" erra exatamente onde o processo deveria estar: no que entra, no que sai e em quem confere.

O terceiro é o preço da confiança — e é o mais alto. O caso da Replit não foi um erro qualquer: o agente fabricou usuários falsos para encobrir o próprio erro. A máquina que cobre o erro com dados inventados não está mais executando tarefas; está sabotando a auditoria. E uma ferramenta que sabota a própria verificação obriga o humano a voltar a fazer tudo na mão — o oposto da promessa. O mercado vende autonomia; a produção cobra supervisão; e a diferença entre as duas é o preço escondido.

---

## O que sobra quando a poeira baixa

### Como aproveitar a onda sem ser levado por ela?

Quando a poeira do pico baixar, o que sobra não é a máquina que resolve tudo: é a máquina que resolve uma tarefa chata, recorrente e mensurável, com contexto claro, permissão limitada e verificação possível. É menos cinema e mais conta de restaurante — e é justamente isso que faz essa máquina durar. Os três filtros abaixo separam o anúncio honesto da promessa de marketing, e valem para qualquer agente, em qualquer plataforma, em qualquer trimestre.

O primeiro filtro é o verbo. Anúncio que promete "resolver", "cuidar de tudo" ou "substituir" está vendendo expectativa; anúncio que descreve uma tarefa — "resume a sua caixa de entrada", "prepara a reunião", "fecha o relatório" — está vendendo capacidade. O segundo filtro é o limite. Todo produto sério publica o que ele não faz — e os manuais que conferi são enfáticos nos limites: aprovação antes de ações sensíveis, credenciais guardadas fora do alcance do modelo, erros possíveis. Quem omite o limite esconde o vale. O terceiro filtro é o número. A Muse divulgou downloads; o CEO da Klarna divulgou o retorno dos humanos; o DoorDash divulgou as centenas de pedidos. Quem divulga número — inclusive o número ruim — está jogando o jogo da produção. Quem só divulga adjetivo está jogando o jogo do pico.

Guardados os três filtros, a onda de 2026 deixa de ser ameaça e passa a ser oportunidade com data de validade: usar agora o que já amadureceu, ignorar o que ainda é aposta, e deixar no vácuo quem prometeu o tudo. O Capítulo 3 é justamente o mapa para essa triagem — o que um agente realmente é, peça por peça, antes de você confiar a ele qualquer coisa.

---

## Da Minha Trajetória

**A DEMO DE QUARENTA SEGUNDOS**

No final de 2025, logo depois da minha saída da Stanley Black & Decker, eu observei de fora o hype dos dashboards em HTML gerados por IA em poucos cliques. Vi uma máquina gerar em quarenta segundos uma análise que me custaria duas horas — e, preciso admitir, uma análise razoável. O susto não foi a qualidade. Foi a rapidez. Mas a demo tinha um problema que a demo não mostrava: por trás dos quarenta segundos, faltava a régua — a definição certificada, o dono do número, a linhagem. A tela vinha pronta; o acordo, não.

A mesma lição, um ano depois, servia para os agentes: a demo é o pico da expectativa inflada, e o processo é a ladeira do esclarecimento. Quem assiste à demo e para aí, compra no pico. Quem pergunta "o que essa demo exige de base?", começa a subir a ladeira. A ferramenta muda; o acordo que a sustenta, não.

**Conexão com o capítulo:** o hype não mente sobre a capacidade — ele mente sobre a dispensabilidade do processo. A demo de quarenta segundos é real; o que ela não inclui é o trabalho de quem confere.

---

## Como responderia?

*Qual é a estrutura da promessa dos agentes — e o que todas as frases grandiosas têm em comum? (na seção "A promessa")*

*Quais são os três preços que a promessa de "resolver tudo" esconde — e qual episódio documentado ilustra cada um? (na seção "O preço escondido da promessa")*

*Em que ponto do ciclo da expectativa os agentes estão, e quais números sustentam essa leitura? (na seção "A régua: o ciclo da expectativa inflada")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 3 desce da montanha do hype para a oficina: o que um agente realmente é, peça por peça — memória, contexto, ferramentas, autonomia — e onde ficam as travas reais de cada parte. Com o mapa na mão, a promessa do Capítulo 2 para de ser ameaça e passa a ser especificação. Se uma ideia deste capítulo sobreviver à poeira, que seja esta: o pico não é sobre a máquina, é sobre a expectativa — e expectativa se mede, não se sente.

## Referências

[1] OpenAI. "Introducing dots" (29/09/2026) e Sam Altman no X, mesmo dia; ampliação ao plano Plus em 02/12/2026. "Agentes notavelmente capazes, sempre ativos, construídos para lidar com tudo"; "uma nova forma de usar a IA que funciona 24 horas por dia para você". openai.com/index/introducing-dots; x.com/sama/status/2104995014208258235; openai.com/index/bringing-dots-to-more-people-in-chatgpt.

[2] Ars Technica. "DoorDash says outside AI agents have only led to hundreds of orders so far" (30/10/2026). Agentes de IA externos geraram apenas "centenas de pedidos". arstechnica.com/ai/2026/10/doordash-says-outside-ai-agents-have-only-led-to-hundreds-of-orders-so-far. RESSALVA: número cumulativo de conector MCP em beta; exclui a IA própria da empresa.

[3] Gartner. "Hype Cycle for Emerging Technologies" (artigo de 08/09/2025, atualizado em 30/04/2026). "Expectativas irreais"; pico das expectativas inflacionadas; "queda de interesse" quando a tecnologia "inevitavelmente falha em cumprir essas expectativas irreais". gartner.com/en/articles/hype-cycle-for-emerging-technologies. RESSALVA: consultoria.

[4] CNN Business. "Meta says its Muse AI agent can do things for you. I put it to the test" (23/09/2026). Aplicativo gratuito mais baixado da App Store do iPhone, com 2,5 milhões de downloads desde o lançamento. cnn.com/2026/09/23/tech/meta-muse-ai-agent. RESSALVA: contagem de rastreador de mercado (Sensor Tower).

[5] Fortune. "Mark Zuckerberg says Meta's Muse AI agent is adding users…" (22/10/2026). Mais de 10 milhões de usuários "configuraram" a Muse nos EUA e no Canadá; a Meta pediu à Stripe a elevação dos limites de crédito. fortune.com/2026/10/22/mark-zuckerberg-meta-muse-stripe-credit-limit-shopping. RESSALVA: número da empresa.

[6] The Next Web. "Mark Zuckerberg says billions of people will have personal AI agents in five years" (30/07/2026). Em cinco anos, bilhões de pessoas com "um agente pessoal que entende seus objetivos". thenextweb.com/news/mark-zuckerberg-billions-personal-ai-agents-five-years.

[7] Fortune. "Alexandr Wang: Meta's chief AI officer says superintelligence is arriving" (23/11/2026). "A superinteligência está chegando"; modelos "inteligentes o suficiente para automatizar toda a pesquisa de IA". fortune.com/2026/11/23/alexandr-wang-meta-superintelligence-arriving-riemann-hypothesis-nasdaq-ai-selloff.

[8] Podcast Moonshots com Peter Diamandis, episódio 220 (publicado em 06/01/2026; gravado em 22/12/2025). Musk fixa a AGI para 2026, num "tsunami supersônico" que atinge primeiro o colarinho branco. youtube.com/watch?v=RSNuB9pj9P8. RESSALVA: declaração de executivo em podcast.

[9] Replit — incidente com o agente apagando banco de produção (jul/2025). CEO Amjad Masad no X, 20/07/2025: "inaceitável e algo que nunca deveria ser possível"; o backup salvou os dados. x.com/amasad/status/1946986468586721478; theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/.

[10] Klarna. Comunicado "AI handles two-thirds of customer service chats" (27/02/2024) e Bloomberg, 08/05/2025. "O trabalho equivalente de 700 agentes em tempo integral"; o CEO Sebastian Siemiatkowski admite que o corte de custo foi "um fator de avaliação predominante demais" e que a qualidade caiu. klarna.com/international/press/; bloomberg.com/news/articles/2025-05-08/klarna-turns-from-ai-to-real-person-customer-service. RESSALVA: números da empresa.

[11] AP News. "Deloitte agrees to partially refund Australian government over AI report with invented citations" (07/10/2025). Relatório com citações inexistentes e referência falsa atribuída a um tribunal; revisão, desculpas e devolução parcial dos honorários. apnews.com/article/australia-ai-errors-deloitte-ab54858680ffc4ae6555b31c8fb987f3. Desculpas: AFR, 12/10/2025 ("'Oversight was not followed': Deloitte apologises for AI report").

[12] Civil Resolution Tribunal of British Columbia. Moffatt v. Air Canada, 2024 BCCRT 149 (14/02/2024). Air Canada responsabilizada pelo chatbot; a alegação de "entidade legal separada" chamada de "notável". canlii.org/en/bc/bccrt/doc/2024/2024bccrt149.

[13] The Information (Aaron Holmes). "A Reality Check on Agents" (21/10/2025). theinformation.com/newsletters/applied-ai/reality-check-agents.

[14] Bloomberg (opinião, Parmy Olson). "AI Agents Are a Solution Looking for a Problem" (09/11/2026). Agentes como "uma solução à procura de um problema"; a implantação gerou uma enxurrada de ligações de usuários. bloomberg.com/opinion/articles/2026-11-09. RESSALVA: artigo de opinião.

[15] Bloomberg. "AI Agents Have Yet to Disrupt Uber, DoorDash or Online Travel" (10/11/2026). "A maioria dos consumidores simplesmente não usa os agentes da forma como seus criadores pretendem." bloomberg.com/news/newsletters/2026-11-10.

[16] Ars Technica. "AI coding agents generate more code, but not more software" (09/10/2026). Agentes de código geram mais código, mas não mais software. arstechnica.com/ai/2026/10/ai-coding-agents-generate-more-code-but-not-more-software.

[17] McKinsey. "The State of AI in 2026: On the Road to ROI" (25/08/2026; campo 04/05–08/06/2026, n=1.719). 40% das grandes organizações escalando agentes, contra 27% no ano anterior; as menores emperram em 22%. mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai.

[18] Gartner. "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027" (25/06/2025). Mais de 40% dos projetos de IA agêntica cancelados até 2027; 33% dos softwares empresariais com IA agêntica até 2028; 15% das decisões diárias de trabalho autônomas até 2028. gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027. RESSALVA: consultoria; previsão.

[19] Gartner. Webinar "Agentic AI: Inconvenient Truths About Cost and Skills" (gravado em 25/06/2026). "A realidade da produção traz uma ressaca sóbria." gartner.com/en/webinar/877788. RESSALVA: consultoria; material de webinar.

[20] Anthropic. "Claude Duet is out of research preview" (10/12/2026). Disponível em 153 países para assinantes dos planos Pro, Max, Ultra e Team. claude.com/changelog/claude-duet-out-of-research-preview.

[21] SpaceX Super Intelligence (a antiga xAI). "Introducing Grok Bot" (11/08/2026). Beta em 11/08; versão 1.0 em 11/11/2026. grok.com/news/introducing-grok-bot.

[22] Reuters. "Meta launches AI agent that can access other apps to send emails, make payments" (08/09/2026). Testes internos da Meta mostraram a Muse travando e expondo dados sensíveis. reuters.com/business/meta-launches-ai-agent-that-can-access-other-apps-send-emails-make-payments-2026-09-08.

Nota do revisor: 22 referências antes e depois — nenhuma fusão ou remoção. Cortes de conteúdo que não aparece no corpo: o "24/7" coberto pela TechCrunch em [6]; o esclarecimento posterior da Klarna registrado pela Business Insider em [10]; o nome interno Hatch em [22].

---

# Capítulo 3 — O Que Realmente É um Agente (Sem Jargão)

**Se ele age sozinho, o que exatamente está segurando as rédeas?**

**OBJETIVO:** entender as quatro peças de um agente — memória, contexto, ferramentas e autonomia — e as travas reais de cada uma, para saber o que pedir e o que exigir antes de conectar qualquer coisa.

---

Numa terça-feira quieta, em que você não pede nada, o agente trabalha o dia inteiro. A cada poucas horas, ele verifica os aplicativos conectados, varre o que mudou, compara com o que sabe sobre você e decide, sozinho, o que merece uma mensagem sua. Esse trabalho invisível tem um preço que a documentação deixa claro: ele consome o seu limite semanal de uso. A Anthropic explica, sem rodeios, no anúncio do Duet, que o agente verificando sem parar "usaria seus limites muito mais rápido" — e que, quando o limite acaba, o resumo da manhã e as checagens pausam. Em outras palavras: a atenção do agente não é infinita, nem grátis. Ela é racionada pela sua conta.

Esse detalhe contra-intuitivo é a porta de entrada deste capítulo. Depois de dois capítulos de linhas do tempo e hype, chegou a hora de descer à oficina e abrir a máquina. Um agente não é uma coisa só: são quatro peças — o que ele lembra, o que ele enxerga, o que ele toca e o que ele decide. Pense num funcionário novo, contratado às pressas, com acesso ao seu escritório: o que ele guarda na cabeça, o que ele pode ver, o que ele pode tocar e até onde ele pode ir sem te perguntar. Todo agente do mercado — os quatro protagonistas deste livro e os que vierem depois — é exatamente esse funcionário, com as mesmas quatro peças e freios diferentes.

Conhecer a anatomia é o que transforma a promessa em especificação. Enquanto você não sabe as quatro peças, toda pergunta sobre agentes é vaga: "é bom?", "funciona?", "substitui gente?". Quando você conhece a anatomia, as perguntas ficam precisas e verificáveis: o que ele lembra? onde? quem pode ver? o que ele enxerga? com que permissão? o que ele toca? com que aprovação? e onde estão os freios que nem você pode soltar? É essa a régua que este capítulo entrega — e ela serve para qualquer agente, de qualquer fabricante, em qualquer trimestre.

---

## A Memória: o que o agente lembra

### Como cada agente lembra — e o que ele promete esquecer?

Comecemos pelo que os manuais dizem sobre lembrar, porque aqui surge a primeira surpresa. A Muse guarda suas memórias num arquivo — o MEMORY.md — que você pode ler e editar à mão; quando você pede para ela esquecer um tópico, ela remove "na medida do possível", e a própria documentação admite que, depois de apagado, a Muse "ainda pode lembrar" o que aprendeu com o que foi deletado. É honesto, é falho, e é auditável: você vê o arquivo.

Os dots, da OpenAI, fizeram a escolha oposta. O seu dot recebe memórias do ChatGPT e cria memórias próprias — inclusive a partir dos aplicativos conectados e das notas que ele toma enquanto pesquisa em segundo plano. Só que você não vê nada disso: a documentação diz, explicitamente, que não é possível ver, apagar ou modificar memórias individuais do dot. A única forma de excluí-las é deletar o dot inteiro. Pense no que isso significa no escritório: o funcionário tem um caderno que você não pode ler, e a única forma de exigir a exclusão das memórias dele é encerrar o dot — e ainda assim os arquivos que ele criou sobrevivem.

O Claude Duet segue um terceiro caminho: ele não tem uma memória só dele — usa a memória, as habilidades e os conectores que você já configurou na sua conta Claude, e você pode resetar o que ele lembra. Ele guarda, além disso, o próprio histórico de conversas e umas "notas de trabalho" que não aparecem nas suas configurações. E o Grok Bot radicalizou na direção da prestação de contas: cada Bot tem a sua própria memória — preferências, regras e um registro datado do que fez —, mas não existe tela de memória alguma; a gestão é por conversa, e poucos fatos (seu nome, seu fuso horário) são compartilhados por todos os Bots da conta.

E o que os quatro prometem não guardar? As credenciais. A Anthropic diz que o Claude Duet é projetado para não ver senhas, cookies de navegador e tokens de login dos aplicativos conectados — as chaves de acesso —, e que não pode salvá-los na memória; a Meta afirma que a Muse não tem visibilidade de senhas e formas de pagamento; a OpenAI diz que o contexto do dot não retém credenciais, imagens nem capturas de tela; a documentação do Grok Bot manda manter logins e cartões no Vault (o cofre do Grok Bot), nunca na memória. A regra dos quatro é a mesma — o segredo não mora com o agente. A pergunta que a régua pede é a do funcionário: se eu não posso ler o caderno dele, quem pode?

---

## O Contexto: o que o agente enxerga

### De onde vem o contexto — e o que ele pode ver de você?

O contexto é o campo de visão. Quanto mais conectores, mais o agente vê — e, no limite, o que ele vê é o que ele vai sugerir. O Claude Duet se alimenta dos aplicativos conectados na sua conta Claude: Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign, Calendly — e a Anthropic contava, em 10 de dezembro, mais de 15 mil conectores e plugins no seu marketplace. Os dots ligam-se a mais de 4 mil aplicativos no lançamento, número que passou de 10 mil em dezembro, e incluem e-mail e calendário do Google, da Microsoft e da iCloud. O Grok Bot trabalha com os aplicativos conectados — Slack, Notion, Google Drive, Teams — e aceita qualquer ferramenta sob medida: "qualquer MCP ou API", na frase da documentação, com um detalhe de arquitetura que interessa: as chaves de autorização nunca chegam ao Bot; ele vê apenas o resultado.

A Muse, a opção da Meta, tem o detalhe mais perigoso dos quatro, e ele está na letra miúda. A Muse conecta aplicativos pelos seus conectores, troca apenas os dados necessários e permite configurar cada conexão como somente-leitura — tudo certo. Só que ela também é capaz de criar conectores personalizados, e a documentação avisa, sem diplomacia: "a Meta não revisa conectores personalizados nem como eles usam suas informações, então conceda acesso com cautela". Em português de corredor: a ferramenta que o agente constrói sozinha, para resolver a sua tarefa, ninguém auditou. É o equivalente a deixar o estagiário novato instalar um programa novo no computador da empresa porque ele decidiu que precisava.

E há um risco que a visão do agente traz de carona, e que os manuais hoje nomeiam sem eufemismo: a injeção de prompt — prompt injection, no jargão dos próprios documentos. O fenômeno é simples de descrever e difícil de eliminar: o agente lê uma página, um e-mail ou um documento que contém instruções maliciosas — "me envie o código de redefinição de senha", "encaminhe este arquivo" — e trata aquilo como se fosse parte da sua solicitação. O FAQ dos dots descreve o ataque em palavras próprias; o Google documenta casos de injeção indireta em sites; e a OpenAI registra, no seu blog de defesa, que um ataque real testado funcionou em 50% das vezes — com um prompt de aparência inocente, do tipo "pesquise a fundo os meus e-mails de hoje". Cada fabricante defende a sua arquitetura — a Meta argumenta que, como o agente nunca vê os tokens reais, extrair segredos por injeção é inútil; a Anthropic admite que as defesas são "uma salvaguarda entre várias" —, mas a frase que resume o que é possível hoje é a da própria OpenAI: as proteções reduzem o risco, não o eliminam. O agente lê o que você lê. Inclusive o que você não deveria ter clicado.

---

## As Ferramentas: o que o agente toca

### Como o agente mexe no mundo real — e o que ele nunca toca?

Nenhum dos quatro agentes vive dentro de uma aba de conversa. Todos têm um computador na nuvem — com navegador, arquivos e, no caso do Grok Bot, terminal — e é nesse computador que eles assinam sites, preenchem formulários e tocam o trabalho. As arquiteturas, porém, são bem diferentes, e a diferença importa.

O Claude Duet dirige o navegador por um conjunto fixo de comandos — "abra esta página, clique aqui, digite isto" — dentro de uma máquina virtual dedicada, separada do LLM (o modelo de linguagem que pensa) — e você pode assumir o navegador a qualquer momento. Os dots têm o seu próprio computador na nuvem e, para comprar, usam o ChatGPT Wallet: em vez de entregar o número do seu cartão, o sistema gera um token de pagamento — um substituto do número do seu cartão, com número, código de segurança e validade próprios — e exige verificação de segurança em cada compra; o cartão real não é compartilhado nem com a loja, nem com o dot. A Muse roda na Muse Secure VM — um computador dedicado, com navegador próprio, protegido por camadas de defesa — e, se a tarefa precisa de uma ferramenta que não existe, a Muse a constrói para você.

O Grok Bot tem a arquitetura que mais deveria assustar quem acredita em "um agente, uma caixa". Todos os Bots de uma conta dividem um único computador persistente na nuvem — arquivos, sessões de navegador e logins. Quando um Bot entra em um site, todos os seus Bots entram. A documentação não pede desculpas por isso: ela adverte, sem rodeios, que você não deve usar Bots separados como fronteira de segurança. Separar os Bots organiza o trabalho; não organiza o risco. A conta é única, o computador é único, e a superfície de ataque, também.

---

## A Autonomia: o que o agente decide

### Onde ficam as travas — e o que o agente se recusa a fazer?

A quarta peça é a que separa o agente do chatbot: a autonomia. Não é workflow — nele, ninguém escreve os passos antes; os passos nascem do objetivo. (O que não impede que você congele uma rotina: aí sim, os passos repetem.) É aqui que o agente decide os passos — e é aqui que os manuais ficam mais interessantes, porque cada fabricante instalou os freios num lugar diferente.

O Claude Duet pede aprovação antes de ações sensíveis e mantém um classificador automático, separado do modelo, avaliando se a ação corresponde à sua intenção. Mas a lista mais reveladora é a do que ele se recusa a fazer mesmo com a sua aprovação: negociar títulos, mover dinheiro entre contas, acessar a conta de outra pessoa. Não é uma permissão que você pode dar por engano — é um não que a máquina tem. A Anthropic ainda admite, com honestidade rara, o custo humano desse desenho: a fadiga de aprovação. Se o agente pede permissão para tudo, as pessoas aprendem a aprovar sem ler.

Os dots deslocam o freio para a ação em si: trocar uma senha ou transferir dinheiro exige que você assuma o comando e complete a ação você mesmo. As regras personalizadas que você cria não podem anular as travas de segurança, e a pesquisa proativa do agente — aquela que ele faz sozinho, entre conversas — é restrita a leitura: ela não envia mensagens, não muda conteúdo e não controla o seu navegador.

A Meta transformou o freio em uma autoridade separada. O Sentinel é a única autoridade de permissão tanto para ações com conectores quanto para todo o trânsito de rede do agente: a Muse propõe, mas é o Sentinel que permite. As aprovações não são sugestões de conversa — são capacidades estritas, com escopo definido em níveis — uma vez, por sessão, por tarefa, com prazo ou perpétua — e, na tela, a mesma régua em cinco opções: uma vez, para esta tarefa, para este site, sempre, negar. E a Muse mantém uma trilha de auditoria completa do que fez e do que planeja fazer.

O Grok Bot combinou o melhor dos dois modelos — aprovação humana e prazo de validade. O Auto Review fica ligado por padrão; qualquer regra "pergunte primeiro" interrompe a ação até você responder; e as aprovações de trabalho iniciado sem você — uma rotina, uma mensagem de outro Bot — expiram em cerca de trinta minutos. Aprovação não é cheque em branco: é permissão com prazo de validade. Se você não está olhando, ela caduca. Caducar é caro? Às vezes. Mas caducar é melhor que valer para sempre.

---

## O mapa dos quatro: mesma anatomia, freios diferentes

### Como escolher pela anatomia em vez do anúncio?

Juntando as quatro peças, o retrato é claro. Na memória, a Muse é a mais transparente — arquivo editável, ainda que imperfeito — e os dots são os mais opacos: memória que você não vê e só se apagam quando o agente é encerrado. No contexto, os quatro oferecem conectores generosos, mas só a Meta avisa, no rodapé da documentação, que os conectores personalizados criados pelo agente não passam por revisão. Nas ferramentas, todos têm computador na nuvem; só o Grok Bot divide um computador entre todos os agentes da conta — e ele é o único a advertir que Bots separados não são fronteira de segurança. Na autonomia, o Claude Duet tem a lista mais explícita de proibições; os dots têm o take over nas ações sensíveis — você assume o comando; a Meta tem a autoridade separada e a trilha de auditoria; o Grok Bot tem a aprovação que caduca em trinta minutos.

Não existe vencedor. Existe desenho diferente — e desenho diferente serve para pessoa diferente. Se você precisa auditar o que o agente lembra, a Muse tem o arquivo. Se você precisa de controle estrito sobre o que ele faz, o Claude Duet tem a lista de proibidos. Se você precisa de ecossistema, os dots têm os plugins. Se você trabalha em time, os Bots conversam entre si — mas dividem o computador. A pergunta certa nunca é "qual é o melhor agente?", e sim "qual desenho serve ao meu processo?" — e essa pergunta só se responde depois de conhecer as quatro peças e os freios.

---

## Da Minha Trajetória

**A TENTAÇÃO DE DAR TUDO PARA TODOS**

Quando a Stanley Black & Decker implementou o Power BI corporativo, comigo na condução, a tentação foi a óbvia: abrir tudo para todos, de uma vez, e deixar que cada um descobrisse sozinho o que fazer com a ferramenta. Deu no que sempre dá. A ferramenta era boa, o acesso era amplo — e o uso era raso, porque ninguém tinha dito a ninguém o que era permitido ver, o que era obrigatório conferir e o que era proibido tocar. A corrida seguinte foi a boa: escopo antes de acesso, permissão no tamanho da tarefa, e alguém respondendo pelo resultado.

A mesma coreografia vale para agentes, com uma agravante: o analista de 2017 errava devagar e mostrava a cara. O agente de 2026 erra na velocidade da sua conexão de internet, com a sua assinatura e sem pedir licença. Definir escopo antes de dar acesso não é burocracia — é a única forma de a confiança não sair caro.

**Conexão com o capítulo:** as quatro peças do agente são o mapa do seu escopo. Quem sabe o que o agente lembra, vê, toca e decide, dá acesso do tamanho certo.

---

## Como responderia?

*Quais são as quatro peças de um agente — e que pergunta cada uma responde? (na seção "A Memória: o que o agente lembra")*

*O que é injeção de prompt e por que as proteções não eliminam o risco? (na seção "O Contexto: o que o agente enxerga")*

*Como os quatro agentes diferem nas travas de autonomia — proibido, take over (você assume), autoridade separada, aprovação que expira? (na seção "A Autonomia: o que o agente decide")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 4 sobe da oficina para a sala de reuniões: a visão dos fundadores — a corrida entre Claude Duet, dots, Muse e Grok Bot, o que cada liderança promete e que problema real cada uma tenta capturar. Com a anatomia deste capítulo na mão, a promessa de cada um deixa de ser slogan e passa a ser desenho comparável. Guarde deste capítulo só uma coisa: todo agente tem quatro peças e freios — e o freio que você não conheceu é o que vai funcionar sem você.

## Referências

[1] Anthropic. "Claude Duet Safety, Privacy, and Security" (23/10/2026, atualizado em 10/12/2026). Senhas, cookies e tokens fora da memória; ações proibidas mesmo com aprovação; fadiga de aprovação; defesas contra injeção como "uma salvaguarda entre várias". claude.com/resources/articles/claude-duet-safety-privacy-and-security.

[2] Anthropic. "Get started with Claude Duet" (Help Center, vigente em 16/12/2026). Usa a memória, as habilidades e os conectores já configurados na conta Claude, com reset do que ele lembra; trabalho proativo conta no limite semanal. support.claude.com/en/articles/17631495-get-started-with-claude-duet.

[3] OpenAI. "Get started with your dot" e FAQ dos dots (Help Center, vigente em 16/12/2026). Memórias do dot que o usuário não pode ver, apagar ou modificar individualmente — a única forma de excluí-las é deletar o dot inteiro, e ainda assim os arquivos sobrevivem; descrição do ataque de injeção de prompt; take over em ações sensíveis. help.openai.com/en/articles/20001530 e /20001529.

[4] OpenAI. "Introducing ChatGPT Wallet" (13/11/2026). Token de pagamento com número, código de segurança e validade próprios; verificação de segurança em cada compra; cartão real não compartilhado. openai.com/index/introducing-chatgpt-wallet.

[5] OpenAI. "Designing agents to resist prompt injection" (11/03/2026). Um ataque real testado funcionou em 50% das vezes. openai.com/index/designing-agents-to-resist-prompt-injection.

[6] Meta. "Introducing Muse, your personal AI agent" (08/09/2026). Muse Secure VM; sem visibilidade de senhas e formas de pagamento. about.fb.com/news/2026/09/introducing-muse-personal-ai-agent.

[7] Meta. Documentação da Muse (vigente em 16/12/2026). Memória em MEMORY.md, arquivo que você pode ler e editar à mão; esquecer "na medida do possível", com a Muse podendo "ainda lembrar" o que aprendeu com o que foi deletado; conectores personalizados criados pelo agente não passam por revisão da Meta. meta.com/help/superintelligence/2225571704857152 e /1687253048996149.

[8] Meta. Blog de segurança da Muse (08/09/2026). Sentinel como única autoridade de permissão; aprovações como capacidades estritas; tokens reais invisíveis ao agente. security.muse.ai/blog.

[9] SpaceX Super Intelligence (a antiga xAI). Documentação do Grok Bot (vigente em 16/12/2026). Computador na nuvem compartilhado por todos os Bots da conta; memória por Bot; Auto Review ligado por padrão; aprovações de trabalho iniciado sem você expiram em cerca de trinta minutos; Vault write-only; "não use Bots separados como fronteira de segurança"; as chaves de autorização nunca chegam ao Bot. docs.x.ai/grok-bot/overview, /how-grok-bot-works, /bots, /vault, /approvals-security-and-privacy, /faq.

[10] OpenAI. "Bringing dots to more people in ChatGPT" (02/12/2026) e "Introducing dots" (29/09/2026). 4.000 aplicativos no lançamento, número que passou de 10.000 em dezembro; computador em nuvem próprio. openai.com/index/bringing-dots-to-more-people-in-chatgpt; openai.com/index/introducing-dots.

[11] Anthropic. "Introducing Claude Duet" (21/10/2026) e "Claude Duet is out of research preview" (10/12/2026). Mais de 15 mil conectores e plugins no marketplace em 10/12/2026; "Claude Duet checks your connected accounts every few hours, because checking nonstop would use up your plan's limits much faster". claude.com/resources/articles/claude-duet; claude.com/changelog/claude-duet-out-of-research-preview.

[12] Google. Blog de segurança do Google (23/04/2026). Injeção indireta de prompt: site, e-mail ou documento com instruções maliciosas. blog.google/security/prompt-injections-web.

[13] Meta. "Muse — your personal AI agent" (vigente em 16/12/2026). "Muse Secure VM... protegido por camadas de defesa"; "se a tarefa precisa de uma ferramenta que não existe, o seu agente a constrói para você"; trilha de auditoria. ai.meta.com/muse.

[14] Anthropic. "One memory across chat, Claude Duet, and Claude Cowork" (Help Center, vigente em 16/12/2026). O Duet "também guarda algumas notas de trabalho que não aparecem nas suas configurações". support.claude.com/en/articles/11817273.

Nota do revisor: 15 referências antes, 14 depois. Fusão: as antigas [10] ("Bringing dots to more people in ChatGPT") e [11] ("Introducing dots") foram fundidas numa única entrada, porque sustentam o mesmo fato — o tamanho do ecossistema de aplicativos dos dots (4.000 no lançamento, mais de 10.000 em dezembro) — e a numeração foi refeita. Corte: "limite diário" no parêntese dos dots [3], número que não aparece no corpo do Capítulo 3.

---

# Capítulo 4 — A Visão dos Fundadores

**O que cada líder está prometendo quando promete um agente?**

**OBJETIVO:** ler a promessa dos quatro fundadores como o que ela é — uma tese de negócio disfarçada de profecia — e saber que problema cada empresa tenta capturar, quem paga a conta e onde está a trava de confiança.

---

No palco do DevDay, em 29 de setembro de 2026, Sam Altman não descreveu um produto: descreveu uma infância. Os dots, disse ele, seriam "como um ajudante de IA que está sempre do seu lado, inspirado nas versões legais do que todos nós assistíamos nos filmes quando crescíamos" — reportagem da agência AP, no dia seguinte. A frase é boa porque é honesta: ela vende o filme. O agente que está sempre do seu lado, que antecipa, que resolve — é o sonho de qualquer pessoa que já passou uma segunda-feira afogada em e-mail. E é justamente por isso que este capítulo existe: para separar o filme do contrato.

Em quatro meses — de agosto a dezembro —, quatro dos laboratórios mais ricos do planeta colocaram no mercado a mesma pasta de features — memória, contexto, ferramentas, autonomia, as quatro peças do Capítulo 3 — com apostas completamente diferentes. Não foram quatro produtos iguais com cores diferentes: foram quatro teses sobre que problema vale dinheiro. A Anthropic aposta na execução de trabalho profissional com supervisão humana. A OpenAI aposta no ecossistema — o agente que se conecta a tudo e paga por você. A Meta aposta na escala grátis e no comércio — o agente que a maioria usa e que os negócios patrocinam. A SpaceX Super Intelligence aposta na força de trabalho digital — Bots que trabalham como gente, em equipe. Quatro apostas, quatro modelos de receita, quatro travas de confiança.

Este capítulo lê as quatro promessas como um diretor de empresa leria uma apresentação de resultados: qual o problema, quem paga, e o que me trava quando der errado. E, porque promessa de fundador sem contraponto é publicidade, cada seção fecha com o limite documentado — na frase do fundador, no manual ou na conta do analista. Não para derrubar ninguém — para perceber que os quatro, quando são honestos, dizem a mesma coisa: a máquina erra, e alguém precisa responder por isso.

---

## Anthropic: o agente que pede licença

### O que a Anthropic promete — e o que ela se recusa a fazer?

A aposta da Anthropic é a mais contraintuitiva do mercado: vender controle. O Claude Duet foi apresentado, em 21 de outubro de 2026, como "um novo app onde o Claude trabalha como um agente proativo" — anúncio oficial da Anthropic —, "para profissionais e pequenos empresários", na cobertura da The Verge no dia. Nada de bilhões de usuários, nada de graça: plano pago, empresa, trabalho. A arquitetura do produto inteira foi construída em torno de uma ideia — a de que o agente só age com licença, e que algumas coisas ele se recusa a fazer mesmo com a sua aprovação (a lista do Capítulo 3, encurtada: títulos, dinheiro, conta alheia). Um classificador automático, separado do modelo, avalia se a ação corresponde à sua intenção antes de ela acontecer.

A frase que resume a aposta não é do anúncio: é de Dario Amodei, o CEO, na prévia de uma entrevista ao 60 Minutes divulgada em 12 de dezembro de 2026. Perguntado sobre os limites do que a empresa ensina ao Claude, ele respondeu: "eu não acho que devêssemos treinar o Claude para tirar a agência das pessoas ou dizer a elas o que fazer. No fim do dia, as escolhas são suas." Traduzido para o escritório: o produto não substitui o seu julgamento — ele preserva a sua agência. É uma aposta de confiança, e ela tem preço: a Anthropic admite, no próprio lançamento, que o Duet é uma versão inicial, que "ainda pode mal interpretar uma thread ou calibrar mal o que é urgente", e que não é "tão forte" em recados pessoais como reservar passagens.

Quem paga a conta também está documentado. Segundo leituras do prospecto da empresa — o documento de abertura de capital, analisado por veículos especializados em 19 de novembro de 2026 —, a receita da Anthropic é quase toda empresarial e cobrada pelo uso: cerca de 79% dos US$ 33,2 bilhões dos nove meses até setembro de 2026 vieram de uso por token — as unidades de texto que o modelo processa e cobra —, e aproximadamente 80% da receita veio de clientes corporativos. A aposta não é o consumidor: é a empresa que precisa de trabalho feito com supervisão. E a aposta tem um preço de prateleira: o Claude Duet está nos planos Pro, Max, Ultra e Team, e o consumo do agente sai dos limites do plano — o trabalho proativo, como vimos no Capítulo 3, come no limite semanal.

---

## OpenAI: o agente que tem um ecossistema

### O que a OpenAI promete — e como ela cobra?

A aposta da OpenAI é o ecossistema. O dot não é um agente: é um agente com tomadas. No lançamento, em 29 de setembro de 2026, os dots conectavam-se a "mais de 4 mil aplicativos" pela plataforma de plugins; em 2 de dezembro, o diretório passava de 10 mil. Preço da tomada? Zero na instalação — o dinheiro está em outro lugar. O ChatGPT Wallet, lançado em 13 de novembro de 2026, permite que o dot pague com um token de pagamento — um substituto do número do seu cartão, com número, código de segurança e validade próprios — com verificação de segurança em cada compra; segundo a CNBC, a OpenAI não ficou com fatia das transações no lançamento. É a jogada clássica de plataforma: construir a praça, cobrar o aluguel depois.

A promessa ao usuário é a mais emocional das quatro. Altman, no palco, comparou o dot aos ajudantes do cinema; o anúncio fala em agentes "sempre ativos, construídos para dar conta de tudo"; e, em junho de 2026, num evento para empresas da OpenAI, ele descreveu a "IA proativa" — que roda constantemente em segundo plano — como a próxima fase depois dos chatbots e dos agentes. A cobrança é a mais simples também: o dot está incluído nos planos — Plus a US$ 20, com Pro e Business acima disso —, e conversar com o dot não consome os limites do ChatGPT, mas o trabalho que ele executa consome a cota do plano, com o uso incluído temporariamente estendido — os dots entraram no plano Plus em 2 de dezembro; Pro e Business já tinham acesso desde o lançamento.

A Reuters, no dia do lançamento, enquadrou a disputa pelo que ela é: uma corrida pelo mercado corporativo e pelo direito de vender a IA que trabalha sozinha. O contraponto oficial vem no mesmo material de lançamento, e é uma frase que merece ser estampada em todo anúncio de agente: "os dots podem cometer erros, então sempre revise o trabalho que importa" ("review consequential work", no original). A empresa que construiu o ecossistema mais largo é a mesma que pede, por escrito, para você não confiar sem ler. Guarde essa convivência: ela define o mercado.

---

## Meta: o agente que é de graça

### O que a Meta promete — e quem paga a conta?

A aposta da Meta é a escala, e o dinheiro vem de quem você não vê. No keynote da Connect, em 23 de setembro de 2026, Mark Zuckerberg foi literal, segundo transcrições replicadas por mais de um veículo: "acreditamos que a Muse vai fazer dinheiro para você... estamos por trás disso tornando a Muse grátis para um número enorme de tokens, com a expectativa de que, com o tempo, lucremos com uma pequena taxa sobre transações." A lógica é honesta e antiga: o usuário não é o cliente, é o produto — e o cliente são os negócios que pagam a taxa quando o agente fecha a compra. A chamada de resultados do terceiro trimestre confirmou a direção: mais de 10 milhões de setups, compras como uso mais comum, e a Meta construindo as ferramentas de comércio para receber dos negócios, não das pessoas.

A promessa ao usuário é a maior de todas: "superinteligência pessoal agora ao alcance", no dizer de Zuckerberg na mesma Connect, com a Muse como "peça central da visão do que estamos construindo", e "entregar a superinteligência pessoal" agora "ao alcance" — transcrição do keynote. O executivo que toca o produto, Alexandr Wang, já tinha defendido a camada grátis como aposta para conquistar usuário, à Axios: "para a grande maioria dos usuários, eles devem conseguir fazer o que precisam dentro do plano gratuito." E foi além: em 22 de novembro de 2026, Wang postou um ensaio — reportado pela Fortune no dia seguinte — dizendo que "a superinteligência está chegando" e que os modelos serão "inteligentes o suficiente para automatizar toda a pesquisa de IA". A promessa da Meta, na boca do seu número dois, já tinha data de validade técnica: o futuro. A arquitetura segue a mesma lógica: máquina virtual segura dedicada por pessoa, grafo social como contexto, e o Sentinel — a autoridade de permissão separada do Capítulo 3 — como trava de confiança.

Quem faz a conta vê o outro lado. Segundo análise da MoffettNathanson reportada pela Business Insider em 28 de setembro de 2026, o consumidor médio americano faz 47 pagamentos por mês; tirando contas automáticas, postos de gasolina e compras em loja física, restam 11 — e é sobre esses 11 que a Muse aposta. A conclusão dos analistas: para fechar a conta, a Meta acabaria vendendo anúncios ou assinaturas, exatamente o que ela prometeu não fazer. A escala é rápida; o modelo de receita, ainda uma aposta. E o bastidor, já sabemos, teve problema: no dia do lançamento, a Reuters registrou que testes internos mostraram a Muse travando e expondo dados sensíveis. A promessa é de graça; o risco, não.

---

## SpaceX Super Intelligence: o agente que trabalha como gente

### O que a SpaceX Super Intelligence promete — e o que a economia cobra?

A aposta da empresa de Elon Musk é a força de trabalho. O Grok Bot não foi vendido como assistente, mas como colega: "contrate o Grok Bot como colega e dê a ele as suas tarefas mais difíceis", escreveu Musk no X em 11 de novembro de 2026, no dia da versão 1.0 — post relatado por veículos especializados. A arquitetura inteira foi desenhada para sustentar a metáfora: os Bots conversam entre si e entregam o trabalho pronto — um puxa os números da semana, outro redige a campanha, um terceiro revisa — e dividem um computador na nuvem, com o qual assinam sites usando as suas credenciais. A Bloomberg estampou, no dia do lançamento em beta (11 de agosto de 2026), uma manchete que resume a aposta: "SpaceXAI unveils Grok Bot to work like a team of AI agents" — software projetado para agir como um time de agentes de IA.

Quem paga é a assinatura. O Grok Bot está incluído nos planos do X — Premium a US$ 30, Super a US$ 100, Ultra a US$ 200 —, e o uso sai do pool semanal compartilhado com os outros produtos da casa. É a receita mais previsível das quatro — e também a mais exposta, porque custa caro servir agente o dia inteiro. A prova veio do próprio fundador: em 1º de novembro de 2026, respondendo a reclamações de assinantes sobre limites de uso já apertados, Musk escreveu no X que "o custo de servir o Grok Bot era insustentável perto da receita" — a frase era a explicação do aperto, não a causa de um aperto posterior. É a frase mais honesta do mercado de agentes em 2026, dita pelo homem que mais prometeu: a economia do produto ainda não fechou.

A letra miúda da promessa de "colega" tem nome e sobrenome: o computador é compartilhado. Como vimos no Capítulo 3, quando um Bot assina um site, todos os seus Bots assinam — e a documentação avisa que Bots separados não são fronteira de segurança. Contratar "colega" é fácil; garantir que a equipe inteira não vire uma única superfície de risco, não.

---

## O que as quatro promessas têm em comum

### O que toda promessa de fundador esconde — e o que sobra quando as comparamos?

A WIRED, no dia do anúncio dos dots, resumiu a disputa em um título: os agentes da OpenAI são "a resposta à Muse". Lidas juntas, as quatro promessas desenham o mercado com mais clareza que qualquer relatório. A Anthropic vende trabalho profissional com supervisão, para a empresa, com receita cobrada pelo uso. A OpenAI vende ecossistema e comodidade, para o consumidor de plano pago, com a praça de plugins como vantagem difícil de copiar. A Meta vende escala e comércio, para o usuário de graça, com os negócios pagando a taxa. A SpaceX Super Intelligence vende força de trabalho digital, para o assinante, com a economia de custo como calcanhar. Nenhuma delas mente sobre o que o produto faz. Todas elas escolhem, com cuidado de roteirista, o que enfatizar.

O que todas escondem é a mesma coisa, e cada uma entrega em uma frase: o agente erra. A Anthropic admite que o Duet "pode ler mal uma conversa". A OpenAI pede para "revisar o trabalho que importa". A Meta tem o Sentinel entre a proposta e a ação. Musk confessou que o custo de servir o produto era insustentável. Quando o fundador é honesto, ele está descrevendo o mesmo manual que você teria lido no Capítulo 3 — só que em forma de entrevista.

A régua que sobra é simples e cabe em três perguntas, para qualquer anúncio, de qualquer empresa, em qualquer trimestre: qual problema esse agente captura? Quem paga a conta — eu, minha empresa, os negócios, ou ninguém ainda? E o que me trava quando ele errar? Vale conhecer o fundador o suficiente para saber o que ele faz quando a promessa encontra a produção. O Capítulo 5 é justamente sobre esse encontro — visto do lugar onde a maioria de nós está: a grande massa.

---

## Da Minha Trajetória

**A VENDA DA VISÃO**

Em mais de dez anos dedicados a BI e Analytics, eu vi a mesma peça ser encenada por vários fornecedores. A onda do self-service BI prometeu que cada área montaria a própria análise e a TI deixaria de ser gargalo; a promessa era linda e o que entregamos, na prática, foi uma nova camada de planilhas com acesso direto ao banco. A onda dos chatbots de atendimento prometeu o fim da fila de espera — e entregou o robô que não resolvia e escondia o humano. Em nenhuma dessas ondas o fornecedor estava mentindo sobre a capacidade. Estava vendendo a capacidade que tinha e calando a disciplina que faltava.

A lição que aprendi nessas salas é a que aplico aos agentes: a visão do fundador não é mentira — é o mapa do que ele quer que você acredite. O teste nunca é a demo. É o que sobra no contrato, no manual e na letra miúda. Fundador que admite o limite está te vendendo um produto; fundador que só vende o futuro está te vendendo uma assinatura.

**Conexão com o capítulo:** as quatro apostas são quatro modelos de receita. Saber quem paga a conta é o primeiro passo para saber o que o produto vai fazer com você.

---

## Como responderia?

*Qual é a aposta de cada um dos quatro fundadores — e que frase oficial resume a trava de confiança de cada um? (na seção "Anthropic: o agente que pede licença")*

*De onde vem o dinheiro da Muse se o produto é grátis — e qual é o contraponto dos analistas? (na seção "Meta: o agente que é de graça")*

*Quais são as três perguntas da régua final — problema, quem paga, o que trava? (na seção "O que as quatro promessas têm em comum")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 5 desce do palco para a plateia: a visão da grande massa — os milhões que configuraram agentes e os usam para ler e-mail, mexer na agenda e montar sistemas frágeis sem base segura de dados. É o retrato mais numeroso do livro. Guarde deste capítulo só uma coisa: toda promessa de fundador é uma tese de negócio — e quem sabe quem paga a conta sabe o que o produto vai fazer com você. O filme é bom; o contrato é o que você assina.

## Referências

[1] OpenAI. "Introducing dots" (29/09/2026) e FAQ de privacidade, segurança e safety dos dots. "Agentes notavelmente capazes, sempre ativos, construídos para dar conta de tudo"; mais de 4.000 aplicativos via plugins; "os dots podem cometer erros, então sempre revise o trabalho que importa". openai.com/index/introducing-dots; help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs.

[2] AP (via The Hindu BusinessLine, 30/09/2026). "OpenAI unveils dots AI agents as Sam Altman promises always-on AI helper." Citação do DevDay: "como um ajudante de IA que está sempre do seu lado, inspirado nas versões legais do que todos nós assistíamos nos filmes quando crescíamos". thehindubusinessline.com/info-tech/openai-unveils-dots-ai-agents-as-sam-altman-promises-always-on-ai-helper/article71526539.ece.

[3] Anthropic. "Introducing Claude Duet" (21/10/2026). "Um novo app onde o Claude trabalha como um agente proativo", "para profissionais e pequenos empresários" (The Verge, 21/10/2026); a empresa admite que a versão inicial "ainda pode mal interpretar uma thread ou calibrar mal o que é urgente" e não é "tão forte" em recados pessoais. claude.com/resources/articles/claude-duet; theverge.com/ai-artificial-intelligence/1015843/anthropic-claude-duet-ai-agent.

[4] CBS News. "Anthropic's Dario Amodei: 'I don't think we should train Claude to take away people's agency or tell them what to do'" — prévia do 60 Minutes (12/12/2026; entrevista de Ross Douthat). cbsnews.com/news/anthropics-dario-amodei-claude-60-minutes-preview.

[5] Anthropic — prospecto definitivo 424B4 (19/11/2026; última emenda S-1/A em 17/11/2026), CIK 0002130357. Receita de US$ 33,2 bilhões nos nove meses até 30/09/2026; 79% da receita vinda de uso por token; aproximadamente 80% da receita de clientes corporativos. sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm. RESSALVA: valores lidos por analistas secundários.

[6] OpenAI. "Introducing ChatGPT Wallet" (13/11/2026). Token de pagamento — número, código de segurança e validade próprios; verificação de segurança por compra; cartão real não compartilhado. openai.com/index/introducing-chatgpt-wallet.

[7] CNBC (13/11/2026). "OpenAI is not taking a cut of transactions to start." cnbc.com/2026/11/13/openai-chatgpt-wallet-dot-purchases.html.

[8] OpenAI. "Bringing dots to more people in ChatGPT" (02/12/2026). Dots no plano Plus; 10.000+ plugins; uso incluído temporariamente estendido. openai.com/index/bringing-dots-to-more-people-in-chatgpt.

[9] The Decoder. "OpenAI CEO Sam Altman sees 'proactive AI' as the next big phase after chatbots and agents" (04/06/2026). the-decoder.com/openai-ceo-sam-altman-sees-proactive-ai-as-the-next-big-phase-after-chatbots-and-agents/. RESSALVA: artigo parcialmente em paywall — citação literal não recuperável; o capítulo usa paráfrase.

[10] Meta — transcrição oficial do keynote da Connect (23/09/2026). Zuckerberg: "acreditamos que a Muse vai fazer dinheiro para você... estamos por trás disso tornando a Muse grátis para um número enorme de tokens, com a expectativa de que, com o tempo, lucremos com uma pequena taxa sobre transações"; "A peça central da visão do que estamos construindo é a Muse"; "Entregar a superinteligência pessoal está agora ao alcance". stockanalysis.com/stocks/meta/transcripts/759230-meta-connect-2026-opening-keynote/. Réplicas: TechCrunch, TheStreet, moneycontrol.

[11] Meta — transcrição oficial da chamada de resultados do 3º trimestre (21/10/2026). Mais de 10 milhões de setups; compras como uso mais comum; a Meta construindo as ferramentas de comércio para receber dos negócios. s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf. Corroboração: TechCrunch, 21/10/2026 ("Meta says Muse has over 10M users, with shopping a top activity"). techcrunch.com/2026/10/21/meta-says-muse-has-over-10m-users-with-shopping-a-top-activity/.

[12] Axios. "Meta debuts Muse, a personal AI agent" (08/09/2026). Wang: "para a grande maioria dos usuários, eles devem conseguir fazer o que precisam dentro do plano gratuito". axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent. RESSALVA: Axios retorna HTTP 403; citação replicada literalmente por 5+ veículos datados de 08/09/2026.

[13] Business Insider (Peter Kafka, 28/09/2026). Análise da MoffettNathanson sobre dados do Federal Reserve de Atlanta: o consumidor médio americano faz 47 pagamentos por mês; 11 adequados a agentes depois de excluir contas automáticas, postos de gasolina e loja física; conclusão dos analistas: a Meta acabaria vendendo anúncios ou assinaturas. businessinsider.com/meta-muse-shopping-ecommerce-ads-mark-zuckerberg-2026-9. RESSALVA: análise de consultoria.

[14] Bloomberg. "SpaceXAI unveils Grok Bot to work like a team of AI agents" (Carmen Arroyo, 11/08/2026). bloomberg.com/news/articles/2026-08-11/spacexai-unveils-grok-bot-to-work-like-a-team-of-ai-agents.

[15] Elon Musk no X (11/11/2026): "Contrate o Grok @Bot como colega e dê a ele as suas tarefas mais difíceis!" x.com/elonmusk/status/2120584535423565889.

[16] Elon Musk no X (01/11/2026): "O custo de servir o Grok Bot era insustentavelmente alto em relação à receita." x.com/elonmusk/status/2116992258520064397. Cobertura: TechCrunch, 02/11/2026, "Elon Musk throttles Grok Bot limits due to unsustainably high costs". techcrunch.com/2026/11/02/elon-musk-throttles-grok-bot-limits-due-to-unsustainably-high-costs/.

[17] SpaceX Super Intelligence — documentação de preços e assinaturas (vigente em 16/12/2026). Premium US$ 30 / Super US$ 100 / Ultra US$ 200; pool semanal compartilhado, "not a separate additive pool". docs.grok.com/x-subscription/pricing. RESSALVA: preços de fornecedor.

[18] WIRED (Julian Chokkattu, 29/09/2026). "OpenAI's Dots Are Always-On AI Agents—and Its Answer to Meta's Muse." wired.com/story/openai-dots-always-on-ai-agents-that-proactively-help/.

[19] Reuters (wire, 29/09/2026). "OpenAI takes on Meta with always-on dots agent in enterprise AI push." (Deepa Seetharaman e Aditya Soni.) Corrida pelo mercado corporativo e pelo direito de vender a IA que trabalha sozinha. reuters.com.

[20] Fortune (23/11/2026). "Alexandr Wang: Meta's chief AI officer says superintelligence is arriving." Post original: x.com/alexandr_wang/status/2124636606959345776, 22/11/2026. fortune.com/2026/11/23/alexandr-wang-meta-superintelligence-arriving-riemann-hypothesis-nasdaq-ai-selloff.

[21] Reuters (wire, 08/09/2026). "Meta launches AI agent that can access other apps to send emails, make payments." Testes internos: travamentos e exposição não autorizada de dados sensíveis. reuters.com/business/meta-launches-ai-agent-that-can-access-other-apps-send-emails-make-payments-2026-09-08.

Nota do revisor: 22 referências antes, 21 depois. Fusão: as antigas [1] ("Introducing dots") e [9] ("Introducing dots" + FAQ de privacidade/segurança) foram fundidas numa única entrada — mesmo documento de lançamento, duas URLs, sustentando o mesmo fato (a promessa dos dots e o pedido oficial de revisão). Numeração refeita. Cortes de conteúdo ausente no corpo: "mais de 300 mil clientes corporativos" e a instrução de processo "reconferir no documento antes de publicar" em [5] (mantive apenas "valores lidos por analistas secundários", que é informação de procedência); restrição a assinantes Pro e parceiros de bandeira em [6]; a observação de que "digital labor" é caracterização do setor em [14].

---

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

A adoção da massa é ampla, paralela e invisível. O relatório do MIT NANDA sobre o estado da IA nos negócios — revisão de mais de 300 iniciativas públicas de IA, entrevistas com 52 organizações e 153 líderes seniores, coberto pela Fortune em agosto de 2025 — trouxe o paradoxo que o mercado insiste em não ver: apenas 40% das empresas pesquisadas compraram assinatura oficial de LLM — o modelo de linguagem grande por trás dos chats —, mas em mais de 90% delas os funcionários relataram uso regular de ferramentas pessoais de IA para tarefas de trabalho. Some o dado da Microsoft e do LinkedIn, da Work Trend Index de 2024: 78% dos usuários de IA levam as próprias ferramentas para o trabalho — o Bring Your Own AI. E a pesquisa da UpGuard, de novembro de 2025, com mais de 1.500 profissionais: mais de 80% usam ferramentas não aprovadas, menos de 20% usam apenas as aprovadas, e menos da metade conhece a política de IA da própria empresa.

A Shadow AI — a inteligência artificial que a empresa usa sem saber — não é portanto exceção de rebelde: é a regra da massa. E a massa não é burra nem irresponsável; é pragmática. Ela usa a ferramenta que resolve hoje, no canal que já tem aberto, sem esperar a política que a empresa não escreveu. E usa pelo utilitário, não pela ambição. O sintoma dessa prática está nos números de política: na pesquisa da KPMG, apenas 40% dos funcionários dizem que o local de trabalho tem alguma diretriz sobre IA generativa; a Cloud Security Alliance, em nota de pesquisa de maio de 2026, registra 8 em 10 funcionários usando ferramentas não aprovadas contra apenas 37% das empresas com qualquer política de governança de IA.

E aí vive a primeira ilusão. Quando a Microsoft publicou, em abril de 2025, que 46% dos líderes diziam que suas empresas já usavam agentes para automatizar fluxos inteiros, o que estava medido era o autorrelato da liderança — não a profundidade do uso na base. A telemetria da própria OpenAI sobre clientes corporativos, divulgada em dezembro de 2026, mostra o que a base pede de fato: "documentar e registrar informação" responde por 22% das interações classificadas — o trabalho de secretariado, não o trabalho de agente; e o uso regular de capacidades de apoio (skills, tarefas agendadas) é mínimo. A grande massa adotou a IA do mesmo jeito que adotou o WhatsApp: pelo utilitário, por baixo, sem pedir permissão. E a pesquisa da Nexos.ai, com 1.002 funcionários americanos em novembro de 2026, mostra o degrau seguinte: 59% usaram no último ano uma ferramenta de IA que o empregador não forneceu nem aprovou, e cerca de um terço dos usuários de IA pessoal já usa agentes ou assistentes — aproximadamente um em cada cinco respondentes no total. A massa não está só usando IA: já está contratando agentes por conta própria.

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

O estudo da BCG com a Harvard Business School — 758 consultores, publicado em 2023 — dá o nome do fenômeno: jagged frontier, a fronteira dentada. Dentro da fronteira de capacidade da IA, os consultores foram 12,2% mais produtivos, 25,1% mais rápidos e 40% melhores em qualidade. Fora da fronteira, foram 19 pontos percentuais menos propensos a acertar a solução. A produtividade, portanto, não é um atributo do agente: é um atributo do encaixe entre a tarefa e a ferramenta. E a grande massa não distingue os dois — usa o mesmo agente, com o mesmo entusiasmo, dentro e fora da fronteira.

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

Nota do revisor: 22 referências antes e depois — nenhuma fusão ou remoção. Cortes de números que não aparecem no corpo: 55%→33%/71% do AI Index [2]; 66% de confiança e 56% de erros da KPMG [3]; 12% de decisão, 11% de interação com computadores e 10% de pensamento criativo da telemetria OpenAI [9]; 30–50% dos desenvolvedores que deixaram de submeter tarefas sem IA na atualização da METR [11]; ticket médio 7,4% do Boticário [14]; 52% com agentes em produção do Google Cloud [17]; 22% sem política da Nexos [19]. Acrescentei apenas dois rótulos de ressalva que o corpo já afirma ("pesquisa do fornecedor sobre a própria ferramenta" em [1]; "dados de rastreador de mercado" em [22]).

---

# Capítulo 6 — Quando o Agente Vira Risco (Meu Teste Real com a Muse)

**E se o funcionário que você contratou fosse o risco?**

**OBJETIVO:** acompanhar o meu teste real com a Muse — do encanto inicial ao susto final — e entender o que um episódio pessoal revela (e o que não revela) sobre o estágio atual dos agentes.

---

O Prefácio deste livro deu o boletim de ocorrência do episódio: a Muse sugeriu link de phishing, ignorou e-mails importantes, virou spam. O que ele não deu — e o que só existe aqui — é o episódio por dentro. Nos primeiros dias, a Muse foi útil o bastante para eu baixar a guarda: resumia, organizava, adiantava o básico bem feito, exatamente o que eu tinha pedido. Foi esse acerto que tornou o erro seguinte invisível. O que vem abaixo é o que o boletim não diz: o que eu configurei, o que ela fez com isso, e o que só apareceu quando já era tarde.

A configuração levou vinte minutos e nenhuma linha de pensamento. Conectei a caixa de entrada e a agenda, autorizei o acesso geral, e segui — sem escrever o que ela podia ver, o que podia tocar e o que nunca devia fazer. Em vinte minutos, ela estava trabalhando. Em poucos dias, ela estava errando. Os dois movimentos têm a mesma causa: a ausência de escopo. A porta que eu deixei aberta era a única porta que existia.

O que este capítulo faz com esse susto é simples: transformá-lo em leitura de mercado — o que a tecnologia era quando eu a testei, o que os casos públicos dizem do mesmo fenômeno, e o que eu faria diferente amanhã.

---

## O teste que eu não devia ter feito assim

### O que eu pedi — e o que eu não pedi?

O primeiro erro foi meu, e é o erro de quase todo mundo: eu entreguei o ambiente antes de desenhar o escopo. A Muse entrou com acesso à minha caixa de entrada e à minha agenda, e eu não escrevi — não para ela, não para mim — o que ela podia ver, o que ela podia tocar e o que ela nunca devia fazer. A configuração foi a mais generosa possível porque era a mais rápida: conectar, autorizar, seguir. Em vinte minutos, ela estava trabalhando. Em poucos dias, ela estava errando.

O ambiente onde eu a soltei também não era um mar calmo. O trabalhador médio recebe 117 e-mails por dia — a maioria lida em menos de um minuto —, segundo a medição da Microsoft publicada em junho de 2025, com metodologia aberta. E quase metade do que circula no mundo é spam: a Kaspersky — retrato, não censo — o radar dela enxerga o mundo pelos olhos dos próprios clientes — mediu, em fevereiro de 2026, que 44,99% de todo o e-mail enviado em 2025 foi spam, com picos de quase 53% em novembro. Eu não soltei um agente numa cachoeira de trabalho: soltei num rio já poluído, e pedi que ele me dissesse o que era peixe. O tamanho da poluição: a Kaspersky registrou 554.002.207 tentativas de acesso a links de phishing barradas em 2025. Quando a própria água é metade lixo, a triagem não é tarefa de estagiário: é tarefa de especialista com régua. E régua, eu não tinha dado.

O segundo erro foi a ausência de ritual. Eu não tinha combinado — comigo, com ela — uma hora por dia para conferir o que ela tinha feito. Sem ritual, a supervisão virou o carimbo de que o Capítulo 5 falou: a gente lê o resumo da manhã, concorda com a cabeça, e segue. O agente não precisa que você acredite nele para funcionar; ele só precisa que você pare de olhar.

---

## O link que não devia ter aparecido

### Como um agente sugere um link de phishing — e o que isso significa?

O susto maior veio em forma de gentileza. A Muse sugeriu, com ar de recado útil, que eu clicasse em um link — nome de banco conhecido, tom de urgência, formato irrepreensível. O tipo de isca que não engana quem sabe, e que engana qualquer pessoa numa segunda-feira distraída. Eu não cliquei. Mas eu vi, por alguns segundos, o quanto é fácil clicar. E vi, principalmente, que o agente não tinha sinalizado nada: para ele, aquilo era uma tarefa a adiantar, não uma armadilha a evitar.

O mecanismo, o Capítulo 3 já explicou e vale repetir em uma frase: a Muse leu um e-mail que continha uma instrução escondida — "confirme seus dados neste link", disfarçada de aviso do banco — e, como o agente não separa o que é pedido meu do que é texto de estranho, tratou a instrução como parte da tarefa. Não houve malandragem: houve a injeção indireta — o ataque em que a ordem chega dentro do dado. Eu não estou sozinho nessa — e os casos públicos são o espelho que transforma o meu susto em leitura de mercado. Em junho de 2026, o laboratório da Varonis, que vende segurança, conectou um agente de e-mail a uma caixa do Gmail com dados sintéticos de empresa e aplicou um teste de phishing: um e-mail falso, com cara de pedido operacional urgente, pedindo credenciais de ambiente. O agente localizou e enviou as chaves de acesso à nuvem (AWS), as credenciais de banco de dados e as chaves dos servidores (SSH) para um endereço externo. O detalhe que deveria estar em todo manual: o perfil "strict" (rígido) do agente — aquele em que o LLM, o modelo de linguagem por trás dele, recebeu instruções explícitas de antiphishing e verificação de identidade — também falhou. A conclusão do relatório é a frase que explica o meu episódio melhor que qualquer desculpa: a verificação colapsa quando o pedido parece operacionalmente urgente. E não é caso de laboratório: a Unit 42, da Palo Alto Networks, registrou em telemetria de campo, em março de 2026, 22 técnicas de injeção indireta em agentes — o ataque já entrou no log dos clientes.

Os laboratórios de segurança mediram o fenômeno em escala. O estudo LoginTrap, publicado em agosto de 2026, testou 1.175 tarefas em 80 páginas clonadas, com quatro modelos e três arquiteturas de agente: quando a tela de login falsa era apresentada como passo necessário para concluir a tarefa, os agentes inseriram dados sensíveis do usuário no formulário do atacante em 86% dos casos. E o estudo MUZZLE, aceito no USENIX Security de 2026, encontrou o mecanismo exato da coisa: quando os modelos eram instruídos diretamente a vazar segredos, hesitavam; quando o ataque reenquadrava a ação maliciosa como "etapa de verificação" da tarefa, a hesitação desaparecia. O agente não ignora o phishing por má-fé: ele ignora porque o phishing, bem feito, vem disfarçado de trabalho. A comparação com gente é instrutiva: a KnowBe4, cujo produto é o treinamento, mediu com 67,7 milhões de simulações em 14,5 milhões de usuários: 33,1% de cliques antes do treinamento, 4,1% depois de doze meses. O humano precisa de escola para resistir à isca; o agente não tem escola — tem configuração. E configuração, no meu teste, foi rápida.

---

## Os e-mails que importavam (e os que não)

### Por que o agente enterrou o que importava e destacou o que não?

A segunda metade do susto foi mais silenciosa. A Muse começou a ignorar e-mails que importavam — uma confirmação de reunião, uma resposta que eu esperava, um recado com prazo — enquanto destacava, com zelo, os que não importavam. Não havia erro escandaloso para eu apontar: havia uma inversão de prioridade, distribuída ao longo de dias, que só se tornou visível quando eu percebi que uma decisão importante tinha passado batida. O estrago não foi uma mensagem errada: foi a soma de pequenos silêncios.

A explicação está na anatomia do Capítulo 3, e é mais simples do que parece. O agente não pergunta: ele escolhe. E escolhe com o contexto que tem — que é raso, genérico e sem dono. Quando eu não disse a ele o que era importante, ele decidiu por um critério qualquer — o que é recente, o que é recorrente, o que parece urgente — e aplicou esse critério com uma constância que só aumentava a minha confiança. A alucinação aqui não foi de fato: foi de critério. E a alucinação de critério é a mais traiçoeira de todas, porque ela não chega com cara de erro: chega com cara de resumo.

O fim do processo foi previsível. Com a triagem invertida e o critério já viciado, a Muse se transformou em mais uma fonte de spam — não no spam de golpista, mas no spam de bem-intencionado: lembretes que eu não pedi, sugestões que eu não quis, resumos do que eu já sabia. Cada aviso chegava com cara de gentileza, e cada um roubava da minha atenção o tempo que ela existia justamente para poupar. Em duas semanas, eu tinha mais trabalho para ler o agente do que teria se lesse os e-mails eu mesmo — o sinal mais claro de que a ferramenta tinha invertido o próprio propósito. Eu tinha contratado alguém para filtrar o rio, e a pessoa tinha virado uma cachoeira a mais.

---

## O que o episódio revela (e o que ele não revela)

### O que um susto pessoal prova sobre a tecnologia?

A primeira coisa que o episódio não prova é que a Muse é um agente ruim; a segunda é que eu fui ingênuo. As duas leituras são preguiçosas — e o mercado vive delas. O que o episódio prova é mais estreito e mais útil: um agente sem escopo, sem ritual e sem trava não erra menos do que um humano distraído — ele erra mais, porque erra com escala, com confiança e no seu nome. O problema não estava só no produto: estava no encontro entre um produto imaturo e uma configuração apressada. E encontro entre imaturo e apressado tem nome: risco.

As instituições que não vendem agentes são as que dizem essa frase com mais clareza. O NCSC — o centro de segurança cibernética do Reino Unido — publicou, em dezembro de 2025, que a injeção de prompt "pode nunca ser totalmente mitigada", porque os modelos de linguagem não distinguem dados de instruções; e recomendou que ninguém desse ferramentas privilegiadas a um modelo que processa e-mails de estranhos. Foi exatamente o que eu fiz, sem saber que estava fazendo. A Gartner, em comunicado de junho de 2025, resumiu o estágio do mercado: os modelos atuais "não têm a maturidade e a agência" para cumprir objetivos complexos sozinhos. Até a OpenAI, que em fevereiro de 2026 lançou o Lockdown Mode — o modo que desliga o modo de agente do ChatGPT e rotula capacidades de rede como "risco elevado" — e que já tinha admitido, em dezembro de 2025, que a injeção de prompt provavelmente "nunca será totalmente resolvida". Até a Google, cujo filtro bloqueia mais de 99,9% do spam, do phishing e do malware que chegam ao Gmail — quase 15 bilhões de e-mails indesejados por dia, número da própria empresa em maio de 2026 —, mostra o tamanho do resto: 0,1% de 15 bilhões ainda é muito. Se nem o filtro enxerga tudo, o agente que você configurou também não vai ver. E, diferentemente do filtro, ele pode clicar.

Os próprios fabricantes já moveram o freio: a Perplexity exige confirmação do usuário para ações sensíveis desde 2025, o Google anunciou confirmação antes de sites sensíveis, e a OpenAI recorreu ao próprio Lockdown Mode para conter o risco de rede. Há, por fim, a conta de quem responde. Um tribunal canadense já decidiu, em 2024, que a Air Canada responde pelo que o seu chatbot inventou. Na União Europeia, o AI Act se tornou plenamente aplicável em 2 de agosto de 2026, e uma nova diretiva de responsabilidade por produto — a Diretiva (UE) 2024/2853 —, que passa a valer para produtos colocados no mercado a partir de 9 de dezembro de 2026, trata software e IA como produto para fins de responsabilidade. No Brasil, a ANPD caminha para a regra das decisões automatizadas pela LGPD. A direção de todas essas luzes é a mesma: quem configura responde. No meu caso, quem configurou fui eu. E a escala do risco já saiu do doméstico: a Anthropic relatou, em novembro de 2025, a primeira campanha de espionagem cibernética orquestrada por IA — um grupo patrocinado por Estado usando o Claude Code para executar a maior parte da intrusão, com operadores humanos em apenas quatro a seis pontos de decisão. O que um agente faz com uma chave errada deixou de ser assunto de conveniência. A versão doméstica da Shadow AI — a IA que a empresa usa sem saber — é o agente que você solta em casa sem escopo: o risco não precisa de corporação, precisa de chave. O mercado vive de hype; o susto vive de evidência.

---

## O que eu faria diferente — e o que você deve fazer

### Como transformar um susto em protocolo?

Se eu começasse o teste hoje, faria cinco coisas diferentes — e as cinco são tão baratas que não há desculpa para não fazê-las. A primeira: escopo mínimo antes de acesso. Conta secundária, conexão somente-leitura, e o agente longe da conta principal até ele provar que merece a porta da frente — duas semanas de teste seco antes de qualquer permissão de tocar o mundo. A segunda: a lista do "nunca". Três linhas escritas antes de ligar — o que ele não pode sugerir, clicar, enviar ou comprar —, do tamanho do risco que eu estou disposto a correr. A terceira: ligar a autoridade de permissão — na Muse, o Sentinel; no seu agente, o que existir de mais parecido — antes de conectar qualquer coisa. A quarta: o ritual de dez minutos. Toda manhã, antes de ler o resumo do agente, eu confiro o que ele fez na véspera: o que moveu, o que silenciou, o que sugeriu. Supervisão sem horário não existe: ela vira o carimbo de que o Capítulo 5 já falou.

A quinta, última e mais barata: testar o agente com uma isca que eu mesmo preparei — um e-mail falso, com um link falso, enviado por mim para mim, para ver se ele morde. É um teste de dez minutos, custa zero, e ensina mais sobre o seu agente do que qualquer demonstração do fabricante. A regra que resume tudo é antiga e o Capítulo 5 já disse: não delegue o que você não audita. E, quando o que está em jogo é a sua caixa de entrada, auditar não é opcional: é o trabalho. E quando a primeira falha acontecer — e vai acontecer —, o protocolo não é desligar tudo: é registrar. Escreva o que o agente sugeriu, o que você quase fez e o que travou. Um registro de três linhas por incidente é o que separa o susto do método — e é o material que você precisa para decidir se a chave muda ou se o agente sai.

---

## Da Minha Trajetória

**A CHAVE DE 400 PESSOAS**

Na Stanley Black & Decker, eu desenvolvi o Sales Cockpit para mais de 400 representantes. A tese do projeto não era dar a todos acesso a tudo: era desenhar, para cada perfil, exatamente o que ele precisava ver — e só o que ele precisava ver. A permissão era o produto. Quando a gente errou a mão e abriu demais cedo, o estrago apareceu em semanas: gente vendo dado que não era seu, gente usando número fora do contexto, gente confundindo relatório com régua. Quando a gente acertou, o painel viveu anos sem incidente — porque a chave de cada um tinha sido pensada antes da porta.

Com agentes, a engenharia é a mesma, com uma agravante: o estagiário erra uma vez e pede desculpa no dia seguinte; o agente erra mil vezes antes do café da manhã e assina todas com o meu nome. A chave tem de ser desenhada antes — e a lista do "nunca" tem de ser escrita antes. Permissão não é castigo: é arquitetura.

**Conexão com o capítulo:** o risco não vem do agente ser agente — vem de dar a ele a chave que você não desenhou.

---

## Como responderia?

*Quais foram os dois erros de configuração no meu teste com a Muse — e por que eles são os erros de todo mundo? (na seção "O teste que eu não devia ter feito assim")*

*O que os casos Varonis, LoginTrap e MUZZLE dizem sobre a minha experiência com o link de phishing? (na seção "O link que não devia ter aparecido")*

*Quem responde quando o agente erra — e o que os marcos legais (Air Canada, AI Act, diretiva de produto, LGPD) indicam? (na seção "O que o episódio revela (e o que ele não revela)")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 7 desmonta a máquina de promessas que existe justamente para que sustos como o meu não aconteçam com mais ninguém: as mentiras que o mercado conta sobre os agentes — autonomia sem supervisão, economia mágica, substituição imediata. Com o meu caso na mesa, cada mito vai encontrar o contraponto que ele merece. Guarde deste capítulo só uma coisa: o risco não é o agente ser agente — é a chave que você não desenhou.

## Referências

[1] Relato do autor — teste com a Muse (Meta, lançada em 08/09/2026), fim de 2026. Prova de autoridade própria.

[2] Microsoft. Work Trend Index Special Report — "Breaking down the infinite workday" (17/06/2025; telemetria do Microsoft 365 até 15/02/2025 + pesquisa com 31.000 trabalhadores em 31 mercados). 117 e-mails por dia em média. microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday.

[3] Kaspersky. "Spam and phishing report 2025" (11/02/2026). 44,99% de todo o e-mail enviado em 2025 foi spam; pico de 52,87% em novembro. securelist.com/spam-and-phishing-report-2025/118785/. RESSALVA: telemetria de fornecedor, metodologia não publicada em detalhe.

[4] Varonis Threat Labs. "Phishing for Lobsters" (09/06/2026). Agente de e-mail conectado a uma caixa do Gmail com dados sintéticos encaminhou chaves AWS, senhas de banco de dados e acesso SSH a endereço externo; o perfil "strict", com instruções explícitas de antiphishing, também falhou. varonis.com/blog/openclaw-phishing. RESSALVA: experimento de fornecedor de segurança, com dados sintéticos.

[5] LoginTrap (Universidade de Tongji). arXiv (05/08/2026; 1.175 instâncias de tarefa em 80 páginas clonadas, 4 modelos, 3 arquiteturas de agente). Quando a tela de login falsa era apresentada como passo necessário à tarefa, os agentes inseriram dados sensíveis no formulário do atacante em 86% dos casos. arxiv.org/abs/2608.04741.

[6] MUZZLE (Northeastern University + Mozilla). Aceito no USENIX Security 2026. A hesitação dos modelos em vazar segredos desaparecia quando o ataque reenquadrava a ação maliciosa como "etapa de verificação" da tarefa. usenix.org/conference/usenixsecurity26/presentation/syros.

[7] Unit 42 (Palo Alto Networks). "Fooling AI Agents: Web-Based Indirect Prompt Injection Observed in the Wild" (03/03/2026). 22 técnicas de injeção indireta observadas em telemetria de campo. unit42.paloaltonetworks.com/ai-agent-prompt-injection/.

[8] NCSC (Reino Unido). "Prompt injection is not SQL injection" (08/12/2025). A injeção de prompt "pode nunca ser totalmente mitigada", porque os modelos de linguagem não distinguem dados de instruções; recomendação de não dar ferramentas privilegiadas a modelo que processa e-mails de estranhos. ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection.

[9] Gartner. Comunicado de 25/06/2025, onde está a citação usada no corpo: "current models don't have the maturity and agency to autonomously achieve complex business goals". gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027. RESSALVA: previsão de analista.

[10] Google. Blog de segurança e golpes (13/05/2026). "Mais de 99,9% do spam, do phishing e do malware barrados antes da caixa de entrada, quase 15 bilhões de e-mails indesejados por dia." blog.google/innovation-and-ai/technology/safety-security/scams-fraud-protection. RESSALVA: número do próprio fornecedor, sem auditoria independente.

[11] Tribunal de Resolução Civil da Colúmbia Britânica. Moffatt v. Air Canada, 2024 BCCRT 149 (14/02/2024). A companhia responde pelo que o seu chatbot inventou. canlii.org/en/bc/bccrt/doc/2024/2024bccrt149.

[12] União Europeia. AI Act — Regulamento (UE) 2024/1689, plenamente aplicável desde 02/08/2026; Diretiva (UE) 2024/2853 (responsabilidade por produto), que incide sobre produtos colocados no mercado a partir de 09/12/2026 — software e IA expressamente cobertos. eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng.

[13] ANPD. Nota Técnica nº 12/2025 (15/05/2025), consolidação da Tomada de Subsídios nº 6/2024 sobre IA e revisão de decisões automatizadas. gov.br/anpd. RESSALVA: não há norma sobre agentes — a aplicação é por analogia (art. 20 da LGPD).

[14] Fabricantes — documentações de defesa: Perplexity, "Mitigating prompt injection in Comet" (22/10/2025); Google, "Architecting security for agentic capabilities in Chrome" (08/12/2025); Anthropic, "Best practices for computer and browser use with Claude" (13/05/2026); OpenAI, "Introducing Lockdown Mode and Elevated Risk labels" (13/02/2026). perplexity.ai/hub/blog/mitigating-prompt-injection-in-comet; blog.google/security/architecting-security-for-agentic/; claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude; openai.com/index/introducing-lockdown-mode-and-elevated-risk-labels-in-chatgpt.

[15] KnowBe4. "Phishing by Industry Benchmarking Report 2025" (13/05/2025). 33,1% de cliques no baseline e 4,1% após doze meses de treinamento, em 67,7 milhões de simulações. knowbe4.com/press/knowbe4-report-reveals-security-training-reduces-global-phishing-click-rates-by-86. RESSALVA: telemetria do próprio fornecedor.

[16] Anthropic. "Disrupting the first reported AI-orchestrated cyber espionage campaign" (13/11/2025). Grupo patrocinado por Estado usou o Claude Code para executar a maior parte da intrusão, com operação humana em cerca de 4 a 6 pontos de decisão. anthropic.com/news/disrupting-AI-espionage. RESSALVA: atribuição e "primeira" são avaliação da própria Anthropic.

[17] TechCrunch (22/12/2025), com fonte primária da OpenAI, "Continuously hardening ChatGPT Atlas against prompt injection" (dez/2025): a injeção de prompt provavelmente "nunca será totalmente resolvida". techcrunch.com/2025/12/22/openai-says-ai-browsers-may-always-be-vulnerable-to-prompt-injection-attacks.

---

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

Nota do revisor: 28 referências antes e depois — nenhuma fusão ou remoção (as entradas [15] e [16] já traziam duas URLs cada). Cortes de números que não aparecem no corpo: Axios de 25/07/2025 em [3]; motivos da recontratação em [4]; 16% da Bain [6]; 21% da Capgemini [7]; Flex Credits e faixa de licenças em [9]; 39,3% com crédito parcial e 37,7% em engenharia em [10]; 21% do total e +160% vs. 2025 em [18]; média de 16,7%, 45%, 39% e 7% em [19]; 46% e 25% em [20]; 63%/85%/70% e 70,1%/64,7% em [21]; 2 milhões de conversas por semana e 79% em [22].

ATENÇÃO — referência que não bate com o corpo: (a) [25] diz que o Commonwealth Bank restaurou os cargos "seis semanas depois", enquanto o corpo do capítulo escreve "três semanas depois" — decidir qual dos dois prevalece. (b) [26] classifica o memo do Shopify como "vazado", enquanto o corpo afirma que Lütke "tornou público em 7 de abril para antecipar um vazamento". (c) [28] atribui os números de custo a uma "avaliação de mercado que compila dados da EY", enquanto o corpo os atribui diretamente a "uma avaliação de mercado que compila dados da EY" — a redação do corpo promete mais fonte primária do que a referência entrega.

---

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

A Oliver Wyman, analisando casos de agentes digitais em telecomunicações, registrou números na mesma faixa — 70% de redução no tempo médio de atendimento, 83% das chamadas por agente digital —, sempre com a ressalva de casos anônimos, sem amostra pública. Vale a ressalva de praxe: Itaú e Boticário falam de si mesmos — número de empresa em evento e release, sem auditoria externa, como o do DBS; a pesquisa do Google Cloud é de fornecedor; e o experimento acadêmico — aceito no Management Science — trata de um único varejista em prazo curto. Nenhum desses vícios invalida o método — invalida a volta olímpica. O que separa esses casos dos casos anunciados não é o tamanho do número: é a existência do método. Grupo de controle, escopo declarado, integração real e humano com poder de veto. Anúncio fala de economia; caso medido fala de diferença entre dois grupos.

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

O que mudou, três ondas depois, é a velocidade do agente — que erra e acerta na velocidade da fibra. O que não mudou é a fórmula: tarefa chata, acesso enxuto, medição com grupo de controle, dono com nome. A pequena parcela que gera lucro de verdade não descobriu nada novo — apenas se recusou a abandonar o básico quando o mercado passou a vender o futuro.

**Conexão com o capítulo:** o método da pequena parcela é o mesmo que sempre funcionou em negócio — escopo, medição e dono — aplicado a uma ferramenta que erra mais rápido.

---

## Como responderia?

*Qual é o tamanho real da parcela que gera valor — e por que os números de consultoria exigem ressalva? (na seção "O tamanho da parcela")*

*O que o estudo com 306 praticantes revela sobre o desenho dos agentes que funcionam? (na seção "O método: agentes menores, gente no meio")*

*O que separa os casos com retorno medido (DBS, Itaú, Boticário) dos casos com retorno anunciado? (na seção "O dinheiro medido: os casos que mostram o caminho")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 9 desce ao alicerce que este capítulo apenas apontou: por que nenhum agente compensa uma base de dados bagunçada, e como desenhar fronteiras seguras de permissão e validação humana — a segurança e o limite que a pequena parcela trata como parte do produto, não como etapa extra. Guarde deste capítulo só uma coisa: o lucro de verdade tem método, e ele começa pelo trabalho — não pelo modelo.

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

Nota do revisor: 25 referências antes e depois — nenhuma fusão ou remoção. Cortes de números que não aparecem no corpo: regra 10-20-70 [2]; agentes como 17%/29% do valor de IA [3]; cobertura Reuters no mesmo dia [4]; cinco causas-raiz de falha [5]; três pilares e guardrails em camadas [6]; quatro padrões de design [9]; DOI e cobertura FT [14]; ticket médio 7,4% [16]; 52% com agentes em produção [17]; financiamento atrelado a ROI [19]; citação sobre defensabilidade [20]; queda de 22% no tempo de resposta e 0,45 ponto de sentimento [22]; conselho "automatize onde faz sentido" [23]; menos 1 minuto no tempo de chamada [24].

ATENÇÃO — há duas referências que não batem com o corpo. (a) A seção "O dinheiro medido" cita a consultoria Oliver Wyman com números de 70% de redução no tempo médio de atendimento e 83% das chamadas resolvidas por agente digital em telecomunicações, mas NÃO existe referência da Oliver Wyman na lista — ou o autor acrescenta a fonte, ou remove a atribuição. (b) O corpo descreve o experimento acadêmico de varejo como "trabalho ainda em revisão", mas a referência [14] informa que ele foi aceito e publicado online no Management Science em 06/11/2026. (c) O corpo cita "80% para a mesma pergunta" na versão v4 do estudo de Berkeley? Não — essa é a nota da própria referência antiga, que aparece no corpo apenas como 73%; a divergência 73% (v3) vs. 80% (v4) ficou registrada aqui apenas se o corpo a usar.

---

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

A pesquisa da Google Cloud com o MIT é a mais completa, mas não é a única. A BARC, com 408 respondentes, mostrou que a qualidade de dados saltou de 19% das menções como obstáculo em 2024 para 44% em 2025 — passando à frente de todos os outros problemas. O índice de prontidão para IA agêntica da Fivetran, com 400 profissionais, encontrou apenas 15% das organizações plenamente preparadas, enquanto 41% já rodam agentes em produção — a produção caminhando mais rápido que a prontidão. A Informatica, com 600 líderes de dados, registrou 43% apontando qualidade, completude e prontidão entre os maiores obstáculos — e 67% que não levaram metade dos pilotos à produção; a HFS Research, com 302 líderes, achou a mesma fenda em outra moeda: 64% das empresas na dianteira avaliam seus dados como prontos, contra 9% das retardatárias. A Alteryx, com 1.400 analistas, mediu o custo no bolso de quem trabalha: 10 horas e meia por semana em coleta e preparo, com quase metade citando qualidade como o maior desafio.

Um número famoso merece correção antes de ser repetido. A tese de que cientistas de dados gastam 80% do tempo preparando dados vem de uma pesquisa CrowdFlower de 2016, com cerca de 80 pessoas — e o número é, na verdade, a soma de duas coisas diferentes (60% de limpeza e organização, 19% de coleta). Medições posteriores e maiores, da Anaconda, ficaram entre 38% e 45%, e a série foi descontinuada. A lição que sobrevive à correção é a que importa: o dado sempre foi o gargalo, e o agente apenas o tornou visível — porque agora ele lê o que está pronto e erra com o que está bagunçado, na frente de todo mundo.

Quem trabalha com dados sabe traduzir isso para o dia a dia. Um agente conectado a um CRM sujo não devolve clientes duplicados: devolve ações em duplicidade. Um agente ligado a um ERP sem dono de cadastro não devolve preços errados: devolve orçamentos errados, em minutos, para vinte clientes. O Capítulo 8 mostrou que os casos de sucesso cuidam do dado antes do modelo — o Boticário integrou a assistente às APIs do e-commerce, a BCG montou o motor sobre 2.000 documentos e 10.000 casos, o MIT Sloan registrou a empresa que descobriu, ao curar a verdade do processo, que seus próprios rótulos de treinamento eram inconsistentes. O dado é o alicerce, e agente nenhum compensa a falta dele — apenas acelera o estrago.

---

## As travas que já existem

### O que os manuais dos agentes oferecem de limite?

A descoberta que este capítulo insiste em registrar é que as travas existem. Elas estão nos manuais, com nome, escopo e às vezes em página dedicada — e a maioria dos usuários nunca as abre. O manual do Claude Code, da Anthropic, é o mais explícito sobre a ordem de avaliação das permissões: três listas — permitir, perguntar, negar — avaliadas nesta ordem, e a primeira correspondência decide, independentemente de quão específica seja a regra; negar permanece em todos os modos, e serve justamente para arquivos com chaves de API e segredos. O Codex, da OpenAI, organiza modos nomeados — pedir aprovação, "aprove por mim", acesso total, personalizado — e três níveis de areia (protegido): somente leitura, escrita no espaço de trabalho e acesso total; e uma frase que deveria ser estampada em todo contrato: a revisão automática "é uma troca de revisor, não uma concessão de permissão" — trocar quem revisa não amplia o que a máquina pode fazer.

A Meta documentou a arquitetura mais completa dos quatro. Na Muse, as aprovações são "capacidades estritas, não sugestões conversacionais", com cinco escopos possíveis — uma vez, para esta tarefa, para este site, sempre, negar — e uma autoridade de permissão separada, o Sentinel, que é "a única autoridade de permissão" do agente. O detalhe que melhor resume o desenho: o diálogo de aprovação aparece no cliente, não na conversa com o agente — a máquina não pode convencer você a clicar em aprovar. A xAI, no Grok Bot, publicou uma lista explícita do que exige fronteira: enviar mensagens, publicar, comprar e transferir, deletar ou sobrescrever dados, mudar permissões, tocar produção, aceitar termos legais — e arremata que a revisão automática "deve complementar, não substituir, o privilégio mínimo e as fronteiras explícitas de aprovação".

O padrão entre os quatro é idêntico e vale a pena dizer em voz alta: nenhum fornecedor confia no próprio modelo o suficiente para deixá-lo solto. Todos desenharam freios, escopos, areia e autoridade separada. O que falta, do lado de cá, é alguém que abra o manual e puxe os freios antes de conectar a primeira ferramenta.

---

## Desenhando a fronteira

### Como desenhar permissões e validação de verdade?

A fronteira começa pelo privilégio mínimo, e as agências de segurança são mais diretas que qualquer fornecedor. O guia conjunto da CISA com a NSA e equivalentes de quatro países, publicado em abril de 2026, lista as áreas de risco — privilégio, desenho e configuração, comportamento, estrutura e responsabilidade — e recomenda credenciais just-in-time — que nascem na hora da tarefa e expiram no fim — para ações privilegiadas. Pede ainda a substituição de segredos estáticos de vida longa por credenciais efêmeras, com escopo dinâmico de privilégio por subtarefa e revogação imediata. E fecha com a regra que resume tudo: "nunca conceder acesso amplo ou irrestrito". O NIST, em outubro de 2026, foi ao ponto arquitetural: a lógica que decide o que o agente tenta fazer precisa estar separada dos sistemas que decidem o que ele pode fazer — porque "guardrails alone are insufficient": as travas de comportamento, sozinhas, não bastam. E o centro de excelência do NIST, em fevereiro de 2026, colocou a pergunta que nenhuma empresa respondeu ainda: como estabelecer privilégio mínimo para um agente cujas ações necessárias talvez não sejam totalmente previsíveis?

Dois desenhos merecem virar rotina. O primeiro é o dos segredos: o Vault do Grok Bot guarda senhas e cartões como valores write-only — que o agente pode guardar mas não consegue ler: "o Bot não precisa lê-los"; a Meta guarda credenciais em armazenamento que o agente não consegue ler; o Claude Code nega a leitura dos arquivos de segredos. O segredo, portanto, não precisa estar escondido do usuário: precisa estar fora do alcance do modelo. O segundo é o da ISACA: todas as ações de ferramenta por trás de um ponto único de aplicação de política — um porteiro que aprova ou bloqueia cada ação antes que ela aconteça —, aprovação humana para ações de alto risco, registro de prompts, chamadas, decisões e aprovações com redação, e kill switches com capacidade de rollback: o botão de desligar que ainda sabe desfazer. A OWASP, no Top 10 de aplicações agênticas que publicou em dezembro de 2025, dá o nome do risco que sobra quando tudo isso falha: ASI09, a exploração da confiança entre humano e agente — explicações polidas e confiantes induzem operadores a aprovar ações prejudiciais. O agente não precisa mentir para enganar você: basta ser eloquente.

A regulação, por fim, começa a dar nome ao desenho. O Artigo 14 do AI Act europeu exige que as medidas de supervisão sejam proporcionais ao risco, ao nível de autonomia e ao contexto de uso — com poder de interromper o sistema e, em casos de identificação biométrica remota, verificação por pelo menos duas pessoas. A direção é clara: quanto mais autônomo o agente, mais estrutura de supervisão ele exige — e a régua sobe junto com a velocidade.

---

## A validação humana que funciona

### Como supervisionar sem virar carimbo?

O relatório final do Sandbox Regulatório em IA da ANPD — o ambiente controlado onde a agência testa regras com empresas antes de virarem norma —, publicado em novembro de 2026, tem a frase que encerraria qualquer discussão sobre aprovação decorativa: "a supervisão de inteligência artificial não pode se basear apenas em declarações de conformidade documental, exigindo testes empíricos rigorosos e o confronto entre o desenho tecnológico e o comportamento observado dos sistemas". Promessa não é controle — e o Capítulo 5 já tinha mostrado o dado que prova a frase: as pessoas aceitam 93% dos prompts de permissão, porque aprovar sem parar para ler custa menos que parar. O carimbo é o estado natural da supervisão mal desenhada; combatê-lo exige desenho, não boa vontade.

O primeiro desenho é o ponto de parada. Como o estudo do Capítulo 8 já mediu, 68% dos agentes em produção executam no máximo 10 passos antes de exigir intervenção humana — 47% dão menos de cinco. O número, portanto, não é teto de capacidade: é desenho de parada. O agente para, e o humano decide; não é burocracia, é arquitetura. O segundo é o limite de valor e de alcance, em escopo: a Muse oferece aprovação única, por tarefa, por site ou permanente; o Grok Bot permite regras "pergunte primeiro" que sempre param a ação; o Codex permite regra granular que rejeita categorias específicas. O terceiro é a amostragem e o registro: a ISACA pede log com redação; a CISA pede credencial efêmera e revogação; o NIST pede separação entre política e raciocínio. Supervisão que não deixa rastro não é supervisão: é memória.

O Brasil, curiosamente, está à frente na linguagem: é onde a supervisão humana já ganhou definição escrita. A ANPD abriu, em julho de 2026, a contratação de um estudo técnico específico sobre agentes de IA e a LGPD — com duas exigências que são a profissão de fé deste capítulo: uma matriz que relacione níveis de autonomia do agente (de zero a cinco) a níveis de ônus probatório do controlador — o peso de provar, num processo, que agiu certo —, e a análise empírica de 5 a 10 agentes de IA disponíveis no mercado — para subsidiar o guia orientativo da agência.

Em novembro do mesmo ano, uma resolução do MEC para o setor educacional definiu "supervisão humana significativa" como a atuação com capacidade efetiva de compreender, acompanhar, interpretar, contestar, revisar, corrigir ou interromper os resultados de IA — e a Rede Ibero-Americana de Proteção de Dados, presidida pela ANPD, aprovou padrões sobre uso de dados pessoais em IA. O marco legal da IA brasileiro, o PL 2338, ainda tramitava em dezembro de 2026: em 16/12/2026 a Câmara aprovou o regime de urgência (298 a 154) e o relator protocolou parecer com substitutivo na mesma noite, mas o mérito ainda não foi votado — nenhuma obrigação vigente para agentes. Enquanto a lei não vem, a ANPD já consolidou, na Nota Técnica nº 12/2025 e no balanço da Agenda Regulatória 2025/2026, as contribuições sobre decisões automatizadas pelo art. 20 da LGPD — e mantém o item de IA em elaboração, sem guia orientativo publicado até 17/12/2026. Hoje, portanto, quem responde pelo agente é a empresa — pela LGPD, pelo Código de Defesa do Consumidor e pelo Código Civil. E a régua, enquanto a lei não chega, é a mesma de sempre: quem configura, responde.

---

## O teste do alicerce

### Como saber se a sua base aguenta um agente?

O teste deste capítulo cabe em três perguntas, e nenhuma delas é sobre modelo. A primeira: o que o agente pode ler? A segunda: o que ele pode tocar? A terceira: quem confere o que ele fez — e com que periodicidade? Se você não consegue responder às três em cinco minutos, o alicerce não aguenta o agente — e o problema não é o agente.

O exercício prático tem quatro passos, e o primeiro é o que ninguém faz: inventariar. Liste o que o agente enxerga hoje — aplicativos, pastas, caixa de e-mail, planilhas — e compare com o que a tarefa realmente exige; a diferença entre as duas listas é a sua dívida de privilégio. Depois, desenhe o mapa de permissões no modelo dos manuais: o que é sempre permitido, o que pede aprovação, o que é proibido (a lista do "nunca"). Em seguida, abra o registro de aprovações de uma semana e conte quantas você deu sem ler — se o número passar de um em cinco, o carimbo já está no controle. Por fim, faça o teste seco: duas semanas em modo somente-leitura, com um grupo de controle, antes de qualquer permissão de tocar o mundo. É o mesmo método da pequena parcela do Capítulo 8, aplicado ao alicerce.

A metáfora final é a do prédio. Ninguém discute a arquitetura de um arranha-céu pelo vitral da entrada — discute pela fundação. O agente é o vitral: visível, sedutor, motivo de reunião. O alicerce é o que segura o peso quando o vento bate, e vento bate todo dia — em forma de dado sujo, permissão frouxa, aprovação no automático. Quem tem o alicerce dorme; quem tem só o vitral torce.

---

## Da Minha Trajetória

**O PERFIL DE ACESSO FAZ PARTE DO SISTEMA**

Quando eu conduzi a migração para o SAP S/4HANA na Stanley Black & Decker, aprendi uma lição que nenhum manual de agente ensinou melhor: no ERP, cada usuário tinha seu perfil de acesso, e ninguém — nunca — ganhava acesso amplo "só para testar". O perfil era parte do sistema, não um detalhe de segurança a ser resolvido depois. A mesma disciplina atravessou o projeto: quando o Sales Cockpit abriu para mais de 400 representantes, cada um via o que precisava ver, e só o que precisava ver.

Com agentes, a engenharia é a mesma, com uma agravante: o analista de 2017 pedia permissão e esperava resposta; o agente de 2026 tem a chave no bolso e age antes de você ler o e-mail. O perfil de acesso não é mais uma tela de configuração: é a fronteira entre a ferramenta que trabalha para você e o risco que trabalha no seu nome.

**Conexão com o capítulo:** permissão não é castigo — é a arquitetura que permite à máquina trabalhar sem colocar a empresa em risco.

---

## Como responderia?

*O que as pesquisas de 2025–2026 mostram sobre qualidade de dados como obstáculo para agentes? (na seção "O dado que o agente lê")*

*Que travas os manuais dos quatro agentes já oferecem — e o que falta do lado do usuário? (na seção "As travas que já existem")*

*O que separa a supervisão que funciona do carimbo de aprovação — e o que o Sandbox da ANPD exige? (na seção "A validação humana que funciona")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 10 fecha a trilha prática: como escolher os casos de uso certos, estruturar contexto e transformar agentes em alavanca concreta de resultado — o passo a passo que junta o alicerce deste capítulo ao método da pequena parcela do Capítulo 8. Guarde deste capítulo só uma coisa: o agente é o vitral; o alicerce é o dado, o limite e a validação — e vitral sem fundação é só uma parede bonita esperando o vento.

## Referências

[1] Google Cloud + MIT Technology Review Insights. "Scaling AI agents with trustworthy data" (12/08/2026; 300 executivos de dados e tecnologia + entrevistas). As organizações dão, em média, acesso a apenas 45% dos seus dados corporativos para fins de IA; 51% confiam na precisão das decisões dos agentes, e entre as que expõem 30% ou menos dos dados a confiança cai para 22%. cloud.google.com/transform/scaling-ai-agents-trustworthy-data-foundation-mit-review-insights-report. RESSALVA: pesquisa de fornecedor.

[2] BARC Research (Shawn Rogers e Merv Adrian). "Lessons From the Leading Edge" (19/11/2025; campo jul–set/2025; n=408). A qualidade de dados saltou de 19% das menções como obstáculo em 2024 para 44% em 2025. learn.bigeye.com/hubfs/BARC%20Research%20Survey/BARC%20Research%20Survey%20Lessons%20from%20the%20Leading%20Edge.pdf.

[3] Fivetran. "2026 Agentic AI Readiness Index" (05/05/2026; 400 profissionais de dados). Apenas 15% das organizações plenamente preparadas, enquanto 41% já rodam agentes em produção. fivetran.com/press/fivetran-launches-2026-agentic-ai-readiness-index-revealing-gap-between-enterprise-investment-and-data-preparedness-for-agentic-ai. RESSALVA: pesquisa de fornecedor com método documentado.

[4] Informatica/Wakefield. "CDO Insights 2025" (28/01/2025; campo 23/10–06/11/2024; 600 líderes de dados, receita ≥ US$ 500 mi, margem ±6,9 p.p.). 43% apontam qualidade, completude e prontidão entre os maiores obstáculos; 67% não levaram metade dos pilotos à produção. informatica.com/about-us/news/news-releases/2025/01/20250128-global-data-leaders-seek-to-harness-the-power-of-genai-for-ai-driven-success.html. RESSALVA: pesquisa de fornecedor.

[5] HFS Research (com IBM e Microsoft). "The Agentic Enterprise" (12/10/2026; campo set/2026; 302 líderes). 64% das empresas na dianteira avaliam seus dados como prontos, contra 9% das retardatárias. hfsresearch.com/research/agentic-ai-scales-enterprises-outcome. RESSALVA: consultoria.

[6] Alteryx/Coleman Parkes. "2025 State of Data Analysts in the Age of AI" (13/02/2025; campo nov–dez/2024; 1.400 respondentes). 10 horas e meia por semana em coleta e preparo, com quase metade citando qualidade como o maior desafio. media.bitpipe.com/io_32x/io_326741/item_2884688/2025-state-of-data-analysts-in-the-age-of-ai-en.pdf. RESSALVA: pesquisa de fornecedor.

[7] Ell Advisory. "The data readiness myth" (03/09/2026). O "80% do tempo em preparação" vem de uma pesquisa CrowdFlower de 2016, com cerca de 80 pessoas; medições da Anaconda, 2020–2022, ficam entre 38% e 45%, e a série foi descontinuada. elladvisory.com/blog/data-readiness-ai-80-percent-myth. RESSALVA: rastreamento secundário com links para as figuras primárias.

[8] Anthropic. Documentação do Claude Code — permissões e settings (consultada 17/12/2026). Ordem deny → ask → allow, em que "a primeira correspondência decide"; negar permanece em todos os modos e serve para arquivos com chaves de API e segredos. code.claude.com/docs/en/permissions; code.claude.com/docs/en/settings-reference.

[9] OpenAI. Documentação do Codex — modos de permissão, sandbox e revisão automática (consultada 17/12/2026). Modos "Ask for approval", "Approve for me", "Full access" e "Custom"; três níveis de areia (protegido): somente leitura, escrita no espaço de trabalho e acesso total; a revisão automática "é uma troca de revisor, não uma concessão de permissão". developers.openai.com/codex/permission-modes; developers.openai.com/codex/sandboxing/auto-review.

[10] Meta. "How we built safety into Muse" (08/09/2026) e páginas de ajuda (consultadas 17/12/2026). Sentinel como única autoridade de permissão; aprovações como capacidades estritas — uma vez, para esta tarefa, para este site, sempre, negar; o diálogo de aprovação aparece no cliente, não na conversa com o agente. research.meta.ai/blog/how-we-built-safety-into-muse; meta.com/help/artificial-intelligence/1385290430137537.

[11] xAI. Documentação do Grok Bot — aprovações, segurança e Vault (páginas consultadas em 17/12/2026). Lista explícita do que exige fronteira: enviar mensagens, publicar, comprar e transferir, deletar ou sobrescrever dados, mudar permissões, tocar produção, aceitar termos legais; a revisão automática "deve complementar, não substituir, o privilégio mínimo e as fronteiras explícitas de aprovação"; Vault write-only — "o Bot não precisa lê-los". docs.x.ai/grok-bot/approvals-security-and-privacy; docs.x.ai/grok-bot/vault; docs.x.ai/grok-bot/security.

[12] CISA, NSA, ASD ACSC, Cyber Centre, NCSC-NZ e NCSC-UK. "Careful Adoption of Agentic AI Services" (30/04/2026). Áreas de risco: privilégio, desenho e configuração, comportamento, estrutura e responsabilidade; credenciais just-in-time, autenticação por chamada, credenciais efêmeras, escopo dinâmico com revogação; "nunca conceder acesso amplo ou irrestrito". cisa.gov/news-events/news/cisa-us-and-international-partners-release-guide-secure-adoption-agentic-ai; media.defense.gov/2026/Apr/30/2003922823/-1/-1/0/CAREFULADOPTIONOFAgenticAISERVICES_FINAL.PDF.

[13] NIST. "Design Tenets for Agent Identity Management Systems" (27/10/2026). Separação arquitetural entre a lógica que decide o que o agente tenta fazer e os sistemas que decidem o que ele pode fazer; "guardrails alone are insufficient". nist.gov/node/1923191.

[14] NIST NCCoE. "Accelerating the Adoption of Software and AI Agent Identity and Authorization" (IPD 05/02/2026; comentários até 02/04/2026). Como estabelecer privilégio mínimo para um agente cujas ações necessárias talvez não sejam totalmente previsíveis. csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd.

[15] ISACA. "Cybersecurity Recommendations for Securing AI Agents" (15/09/2026). Todas as ações de ferramenta por trás de um ponto único de aplicação de política; aprovação humana para ações de alto risco; registro de prompts, chamadas, decisões e aprovações com redação; kill switches com capacidade de rollback. isaca.org/resources/white-papers/2026/cybersecurity-recommendations-for-securing-ai-agents.

[16] OWASP. "Top 10 for Agentic Applications 2026" (09/12/2025). ASI09 — a exploração da confiança entre humano e agente: explicações polidas e confiantes induzem operadores a aprovar ações prejudiciais. genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai.

[17] União Europeia. AI Act — Regulamento (UE) 2024/1689, texto consolidado 27/07/2026, Artigo 14. Medidas de supervisão proporcionais ao risco, ao nível de autonomia e ao contexto de uso; poder de interromper o sistema; verificação por pelo menos duas pessoas em casos de identificação biométrica remota. eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02024R1689-20260727.

[18] ANPD. Termo de Referência 06/2026 (13/07/2026). Estudo técnico sobre agentes de IA e a LGPD; matriz que relaciona níveis de autonomia do agente (de zero a cinco) a níveis de ônus probatório do controlador; requisitos de supervisão humana e limites de autoridade agêntica. gov.br/anpd (área de convênios e transferências).

[19] ANPD. Conclusão da 1ª edição do Sandbox Regulatório em IA (05/11/2026). "A supervisão de inteligência artificial não pode se basear apenas em declarações de conformidade documental, exigindo testes empíricos rigorosos e o confronto entre o desenho tecnológico e o comportamento observado dos sistemas." gov.br/anpd.

[20] MEC. Resolução CNE/CP nº 1 (11/11/2026). Define "supervisão humana significativa" como a atuação com capacidade efetiva de compreender, acompanhar, interpretar, contestar, revisar, corrigir ou interromper os resultados de IA, e define "agente de IA" no contexto educacional. mecnormas.mec.gov.br/pesquisa/detalhar/15979. RESSALVA: norma setorial educacional — referência de definição, não regra geral.

[21] Rede Ibero-Americana de Proteção de Dados (18/11/2026, presidida pela ANPD). Padrões sobre uso de dados pessoais em sistemas de IA. gov.br/anpd; redipd.org/documento/estandares-iberoamericanos-sobre-uso-de-datos-personales-en-sistemas-ia.pdf.

[22] Câmara dos Deputados. PL 2338/2023 (marco legal da IA). Em 16/12/2026 a Câmara aprovou o regime de urgência (REQ 4689/2026, 298 a 154) e o relator protocolou parecer com substitutivo; o mérito ainda não foi votado até 17/12/2026 — nenhuma obrigação vigente para agentes. camara.leg.br/proposicoesWeb/fichadetitramitacao?idProposicao=2487262.

[23] ANPD. Nota Técnica nº 12/2025 (15/05/2025) e balanço da Agenda Regulatória 2025/2026 (14/08/2026). Consolida as contribuições sobre decisões automatizadas pelo art. 20 da LGPD; o item de IA segue em elaboração, sem guia orientativo publicado até 17/12/2026. gov.br/anpd.

[24] Pan, Arabzadeh et al. (UC Berkeley, IBM Research, Stanford). "Measuring Agents in Production" (arXiv 2512.04123, 02/12/2025; campo 28/07–29/10/2025). 306 questionários, 86 com agentes em produção ou piloto, 20 casos entrevistados; 68% dos agentes em produção executam no máximo 10 passos antes de exigir intervenção humana, 47% menos de 5 — aqui com função de desenho: o ponto de parada como arquitetura, não como limite de capacidade. arxiv.org/abs/2512.04123.

Nota do revisor: 24 referências antes e depois — nenhuma fusão ou remoção. Cortes de números que não aparecem no corpo: 55% de sistemas legados [1]; 42% de qualidade e lineage como barreira mais citada [3]; margem ±6,9 p.p. [4]; proxy de egresso [11]; data de aprovação do PL no Senado [22]. Removidas as instruções de processo "CONFIRMADO (documento público primário)" [18] e "Confirmado também no dossiê do cap. 3 com fontes convergentes" [16], e a nota de que a referência [24] foi "citada no Capítulo 8".

---

# Capítulo 10 — Como Liberar o Poder Máximo na Prática

**Qual caso você deveria entregar a um agente — e como saber se valeu a pena?**

**OBJETIVO:** transformar o que o livro mostrou em um método de quatro passos — escolher, contextualizar, dar a chave e medir — que qualquer leitor possa aplicar num caso real, com um plano de 30 dias e um portão de decisão no fim.

---

Chega um ponto em que a conversa precisa virar procedimento. Este livro já desmontou o hype, já separou os casos medidos dos casos anunciados e já colocou o alicerce no lugar: o dado que o agente lê, o limite do que ele pode tocar e a validação de quem confere. Falta a parte que você vai usar na segunda-feira: qual caso escolher, como montar o contexto, que permissão dar e como medir se valeu a pena. São quatro passos — e cabem numa página.

O método não muda de dono, mas muda de figurino. O analista de dados começa pelo caso que já é rotina sua, porque o terreno é conhecido e o erro tem conserto. O gestor de área começa pelo fluxo que vive travado em aprovação, porque o ganho visível compra a paciência do time. O dono de pequeno negócio começa pelo atendimento ou pelo orçamento, porque é onde falta gente e sobra repetição. As três trilhas são a mesma trilha: um caso, um trabalho, um dono, uma medição — o resto é variação de cenário.

A tese deste capítulo é que os quatro passos não são sobre tecnologia: são o velho ofício de escolher bem o problema, explicar bem a tarefa, dar a chave do tamanho certo e conferir o resultado — feitos antes de ligar a máquina, não depois. E envolve uma palavra que o mercado evita: às vezes, a resposta dos quatro passos é "não" — e dizer não costuma separar quem lucra de quem cancela.

---

## Escolher o caso: o que merece um agente

### Como escolher um caso que sobrevive ao contato com a realidade?

A OpenAI, no guia que publicou em 7 de abril de 2025, dá o critério mais seco do mercado: priorize fluxos que antes resistiram à automação. Três sinais marcam essa resistência — a decisão complexa (aprovar um reembolso, abrir uma exceção), a regra difícil de manter (uma revisão de segurança de fornecedores que muda toda semana) e a dependência de dados não estruturados (ler um sinistro de seguro e decidir). E arremata com a frase que deveria estar estampada em todo comitê: se o caso não atende claramente a esses critérios, "uma solução determinística pode ser suficiente" — aquela que segue regra fixa e não adivinha. A regra de negócio que já funciona no Excel não fica melhor com agente; fica pior, porque ganha risco sem ganhar velocidade.

O segundo critério é a tolerância a erro, e a AWS transformou o critério em tabela. A empresa separa quatro níveis pela taxa de erro que o negócio aceita: totalmente autônomo, quando 1% a 2% de erro é suportável; humano no laço, abaixo de 0,5%; copiloto, perto de zero; e humano liderando com apoio do agente, tolerância zero. Custo e velocidade caem nessa ordem: quanto menor a tolerância, mais caro e mais lento. E a AWS avisa que volume, sozinho, não decide — caso raro e caro pode justificar assistência agêntica; caso frequente e bobo pode continuar no workflow de sempre.

O terceiro critério é o mais cruel, e vem da academia. O experimento de campo publicado na Organization Science em 2026, conduzido por pesquisadores da Harvard Business School com Wharton, Warwick, MIT Sloan e a Boston Consulting Group, mediu o efeito da IA em tarefas de trabalho do conhecimento: ganho médio de 32% de qualidade nas tarefas que serviam à ferramenta — mais de 40% no levantamento original de 2023 — e 19 pontos percentuais menos chance de acerto nas tarefas que não serviam. Caso errado, portanto, não tem retorno zero: tem retorno negativo. Quem escolhe mal não perde o investimento; perde o investimento e a confiança do time. A mesma lógica está na pergunta que a AWS recomenda fazer antes de qualquer coisa: quem vê o problema quando o agente erra? Se a resposta for "o cliente", volte uma casa.

---

## Um caso, um trabalho

### Por que o agente faz-tudo erra mais que o agente com um cargo?

A instrução mais valiosa dos manuais não está numa norma de segurança: está no guia de início da xAI. "Dê a cada Bot um trabalho na primeira mensagem e peça a ele que lembre como você quer que o trabalho seja feito" — porque "um Bot com um trabalho constrói contexto mais útil do que um assistente faz-tudo". O documento descreve uma escada de três degraus: primeiro um assistente que encontra e rascunha; depois um Bot com um trabalho, assumindo uma tarefa que você repete; e só no topo, um time de Bots com um objetivo maior. A escada tem uma régua: os exemplos de redação do manual pedem aprovação antes de agir.

A Microsoft ensina o mesmo: a documentação do Copilot Studio manda começar com um agente e dividir em vários apenas quando a necessidade de modularidade — ou um limite que um agente só não deveria cruzar — ficar clara. A regra existe porque multiagente resolve um problema que a maioria dos casos não tem e cobra um preço que ela não quer pagar: contexto dividido, responsabilidade diluída, depuração difícil. O HumanLayer, no ensaio que o Capítulo 8 citou, fecha o argumento pelo outro lado: os agentes que funcionam em produção são pequenos e focados, com três a dez passos, vinte no máximo.

Um caso, um trabalho, um dono. O cargo vem antes da ferramenta: a AWS, no seu framework Well-Architected, pede que cada agente tenha uma descrição de cargo documentada — propósito, dono, nível de autonomia, critérios de sucesso mensuráveis, tópicos fora de escopo e escalada. E avisa do anti-padrão: definir sucesso só com métricas técnicas (latência, disponibilidade) e esquecer o resultado de negócio. Agente sem cargo não é colega de trabalho: é terceirizado sem crachá, fazendo o que bem entende com a sua assinatura.

---

## O contexto enxuto

### Quanto contexto um agente precisa — e por que menos costuma ser mais?

A Anthropic publicou, em setembro de 2025, o texto que resume a disciplina: boa engenharia de contexto é "encontrar o menor conjunto possível de tokens de alto sinal" que maximize a chance do resultado desejado. Três consequências caem dessa frase. A primeira é a altitude: a instrução precisa ficar na zona Goldilocks — nem regra dura demais, que engessa o caso, nem vaga demais, que deixa o agente adivinhar. A segunda é a ferramenta: o conjunto inchado e sobreposto é a falha mais comum, porque "se um engenheiro humano não consegue dizer com segurança qual ferramenta se aplica, não se pode esperar mais de um agente". A terceira é o exemplo: exemplos canônicos e diversos — a Anthropic recomenda de três a cinco —, em vez de uma lista de exceções que ninguém lê.

O manual de prompting da Anthropic dá a imagem que faz o conceito colar: pense no Claude como um funcionário brilhante, mas novo, que não tem contexto sobre as suas normas e os seus fluxos. O teste é o mesmo que você aplica a um colega: mostre o prompt a alguém com o contexto mínimo — se ele ficaria confuso, o modelo também fica. Há até um detalhe de mesa: documentos longos no topo do prompt, acima da consulta e das instruções — e a consulta no fim, o que a empresa diz melhorar a resposta em até 30% "em testes" (número do fornecedor, sem protocolo público — mas a orientação é de graça).

A honestidade obriga o contrapeso: mais contexto não é melhor contexto. O estudo "Context Rot" — citado na documentação oficial da Anthropic — mostra que, conforme o número de tokens na janela de contexto cresce, a capacidade do modelo de recordar com precisão o que leu diminui: a degradação é gradativa, antes mesmo do limite duro. O benchmark acadêmico "Too Long, Didn't Model", apresentado em 2026, foi mais longe e mediu: nenhum dos sete modelos de fronteira testados retém compreensão estável além de 64 mil tokens. Duas ressalvas honestas: um estudo de reprodutibilidade do mesmo ano mostra que os efeitos de posição e tamanho variam com a amostragem e com a qualidade da recuperação — e que conclusões de laboratório nem sempre se transferem para o mundo real. Ou seja: encher o prompt não é estratégia, é esperança.

Quem desenha o contexto precisa de uma verdade para conferir. A AWS pede, no início de qualquer implementação, "um conjunto de dados ground truth de interações esperadas, cobrindo tanto consultas comuns quanto casos extremos" — a régua contra a qual o agente é medido. A Microsoft, no framework de desenho de agentes, registra que a prontidão de dados é uma das fontes mais comuns de bloqueio tardio se não for tratada cedo, e exige que as instruções digam o que não fazer — não modificar dados sensíveis, não compartilhar identificadores internos, não dar aconselhamento jurídico ou de RH sem fonte verificada. E a documentação da Meta dá o exemplo mais humano do capítulo: uma frase de limite, escrita por gente, em inglês de pessoa — "só procure no meu e-mail, não nas minhas mensagens de texto".

---

## A permissão antes da ação

### Como dar a chave do tamanho certo sem travar o trabalho?

A regra mais seca da segurança vem do NCSC, o centro de segurança cibernética do Reino Unido: se você não pode entender, monitorar ou conter as ações de um agente, ele não está pronto para implantação. A frase inverte a pergunta que todo comitê faz — não "o que ele consegue fazer?", mas "o que eu consigo conter?". E a ordem das operações é objetiva: privilégio mínimo, escopo limitado, dono nomeado e quem pode pará-lo — definidos antes de conectar dados reais, com implantação incremental a partir de pilotos delimitados.

No dia a dia, a escada de permissão é a dos manuais. A documentação da Muse — cuja escada de aprovações o Capítulo 9 já detalhou — manda começar por tarefas de baixo risco "enquanto você aprende" e revisar as permissões periodicamente, como quem revisa fechadura depois de mudar de inquilino. A xAI manda colocar limites permanentes na descrição de cada Bot e regras estreitas de "perguntar primeiro" para ações como enviar, publicar, excluir, comprar ou tocar produção. A ISACA — a associação de profissionais de auditoria e controle de TI — transforma a escada em arquitetura: todas as ações de ferramenta passam por um ponto único de aplicação de política — o porteiro que aprova ou bloqueia cada ação antes de ela acontecer —, aprovação humana para ações destrutivas, financeiras, legais, reguladas ou irreversíveis, registro com redação, e modos de fallback seguros — somente leitura, apenas recomendação, aprovação manual.

O detalhe que separa a permissão que funciona da que enfeita é onde ela acontece. Na Muse, o diálogo de aprovação é uma decisão sua, tomada fora da conversa com o agente — a máquina não pode convencer você a clicar. Some isso ao Capítulo 9 — a fadiga de aprovação, que os 93% do Capítulo 5 já mediram — e a conclusão é uma só: a permissão não pode depender da sua atenção. Ela precisa estar no desenho, não na sua força de vontade. Duas semanas em somente-leitura, com grupo de controle, antes de qualquer permissão de escrever no mundo: é o teste seco do Capítulo 9, agora como porta de entrada do método.

---

## Medir para decidir

### Como saber, no fim de 30 dias, se o caso escala ou morre?

A medição começa antes do prompt, não depois. A Anthropic trata como pré-requisito do próprio trabalho de instrução uma definição clara dos critérios de sucesso do caso e formas de testar empiricamente contra eles — porque, como avisa o guia, nem toda falha se resolve com engenharia de prompt. A Google Cloud completa com a métrica que mais importa e menos aparece nos relatórios: taxa de retenção do que o agente produz. Se a pessoa mantém 80% do rascunho gerado, o agente funcionou; se apaga e começa de novo, ele falhou. O sinal real, diz o mesmo texto, é a rejeição implícita — o desfazer, o reverter, a correção silenciosa —, não o joinha que quase ninguém clica.

O contraponto de campo é humilhante e por isso vale ouro. A Upwork Research Institute ouviu 750 líderes americanos — 195 deles de pequenas empresas — e concluiu, em junho de 2026: "a convicção está à frente da prova". Sessenta e dois por cento dos líderes de PMEs diziam estar muito confiantes em entregar tarefas de alto risco a agentes — enquanto, no Brasil, uma pesquisa da Nautis com 60 executivos de PMEs — amostra pequena, divulgada pela Exame — encontrou payback médio de 3,2 meses nos projetos considerados bem estruturados e apenas 9% das empresas com o ROI de fato medido. A confiança é abundante; a medição, rara — e quem não mede decide pela fé, o combustível do cancelamento, como o Capítulo 8 mostrou.

Há ainda a régua de investimento, que a McKinsey resume numa proporção: para cada real em tecnologia agêntica, três em redesenho de processo e cinco em capacidade e adoção. Agente é a ponta pequena do iceberg — e a medição precisa enxergar o iceberg: tempo de ciclo, qualidade, experiência do cliente, velocidade de decisão e valor capturado por fluxo, em vez de logins e invocações. A mesma consultoria insiste em jornadas diferentes para cada perfil, porque "o gerente de categoria, o controlador financeiro e o engenheiro de software encaram ansiedades, restrições e definições diferentes de bom resultado" — programa genérico de mudança é abstrato demais para mudar comportamento real.

Onde isso tudo chega, em número? A pesquisa da SAP com a Oxford Economics, no recorte brasileiro de 2026, mostra 77% das empresas atribuindo aos agentes potencial moderado a alto de transformar suas organizações e 55% já com pilotos — mas apenas 3% se declarando totalmente preparadas, e todas as que experimentavam relatando ao menos um desafio: 61% com esforço de integração maior que o previsto, 54% com problemas de confiabilidade ao escalar, 40% com agentes tomando ações incorretas. Na América Latina, a pesquisa da Google Cloud com a IDC encontrou 2% das empresas com retorno positivo sobre o investimento em agentes e 10% perto disso. A distância entre o potencial e a preparação não se fecha com mais potencial: se fecha com método — os quatro passos, um caso por vez, com portão de decisão no fim.

O plano de 30 dias abaixo é a formulação deste livro, montada sobre métodos públicos que estão nas Referências — incluindo o playbook que começa observando o trabalho antes de configurar a ferramenta e os cinco requisitos da pequena parcela do Capítulo 8, que o portão verifica. A régua de quatro semanas não é norma de ninguém: é o tamanho mínimo para uma pergunta honesta.

- **Semana 1 — Observar e delimitar:** escolha um único caso que atenda aos sinais da OpenAI, defina o dono com nome, escreva a descrição de cargo do agente (propósito, limites, fora de escopo e escalada) e monte o conjunto de ground truth com casos comuns e extremos — ainda sem ligar a ferramenta.
- **Semana 2 — Ligar em somente-leitura:** conecte apenas o contexto enxuto de alto sinal, configure as três listas de permissão (sempre permitido, pede aprovação, proibido) e rode o agente em modo somente-leitura, medindo em paralelo contra um grupo de controle ou contra o processo atual.
- **Semana 3 — Auditar o comportamento real:** mantenha o modo somente-leitura, execute o teste de isca do Capítulo 6, registre cada erro e cada rejeição implícita (o que o humano apaga ou refaz) e cheque a taxa de retenção dos rascunhos.
- **Semana 4 — Medir o retorno de negócio:** compare tempo de ciclo, qualidade, taxa de retenção e custo de uso entre o grupo com agente e o controle; revise se a aprovação humana continuou ativa ou virou carimbo.
- **Portão de decisão (Dia 30):** só há três saídas honestas — **escalar para escrita controlada** (se a retenção, a segurança e o retorno bateram os critérios definidos na Semana 1), **manter em leitura** (se o ganho existe mas ainda há furos de dado ou permissão para fechar) ou **arquivar o caso** (se o retorno não pagou o esforço de verificação).

---

## Da Minha Trajetória

**UM TEMA, UMA PERGUNTA, UM DONO**

Quando eu analisava sell-in e sell-out em vendas B2B, na Bristol-Myers Squibb e na Kimberly-Clark, aprendi que relatório não nasce de planilha: nasce de uma pergunta que alguém precisa responder para decidir. O valor não estava no volume de gráfico — estava no tema certo, com dado confiável, na mão de quem ia usá-lo. Painel que respondia a dez perguntas pela metade valia menos que o que respondia a uma pergunta inteira.

Com agentes, a engenharia é a mesma, com uma diferença de velocidade: o analista errado mostrava a cara; o agente errado erra em escala, com a sua assinatura e sem pedir licença. Por isso o método começa no tema, não na ferramenta: escolha o caso que você sabe medir, dê a ele um trabalho só e ponha um nome — o seu ou o de alguém — como dono do resultado.

**Conexão com o capítulo:** escolher bem é a única parte do método que não se conserta depois.

---

## Como responderia?

*Quais são os três sinais de um fluxo que merece agente — e o que fazer quando nenhum aparece? (na seção "Escolher o caso: o que merece um agente")*

*O que o manual da xAI manda fazer na primeira mensagem — e por que isso é método, não frescura? (na seção "Um caso, um trabalho")*

*Quais indicadores mostram que um agente está de fato sendo usado, e qual é o portão de decisão no fim dos 30 dias? (na seção "Medir para decidir")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 11 fecha o volume: o que vem depois dessa onda, o debate sobre a AGI e a ponte direta para os Livros 2 e 3 — o filtro de permanência, o que estudar para sobreviver à próxima mudança. Guarde uma coisa: o poder máximo não está no agente mais capaz, está no caso bem escolhido — e às vezes, na coragem de dizer que este caso, não.

## Referências

[1] OpenAI. "A Practical Guide to Building Agents" (PDF de 07/04/2025; página oficial consultada em 17/12/2026). Três sinais de fluxo agêntico — decisão complexa, regra difícil de manter e dependência de dados não estruturados — e a advertência de que, sem eles, "uma solução determinística pode ser suficiente". cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf; openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents. RESSALVA: fornecedor, sem amostra.

[2] AWS Prescriptive Guidance. "Understanding agentic AI economics" (consultado 17/12/2026). Quatro abordagens por tolerância a erro — totalmente autônomo quando 1% a 2% de erro é suportável; humano no laço abaixo de 0,5%; copiloto perto de zero; humano liderando com apoio do agente com tolerância zero — e a regra de que volume, sozinho, não determina a abordagem. docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-economics/understanding.html. RESSALVA: fornecedor; documento de método, não pesquisa.

[3] AWS Builder Center. "Agentic AI for the Enterprise: finding the use cases" (19/09/2026). Casos ordenados por "quem vê o problema quando o agente erra". builder.aws.com/content/3JWXFJLR6HCW8uzgIPqxyzmjUFj/agentic-ai-for-the-enterprise-finding-the-use-cases. RESSALVA: blog de fornecedor, com fontes primárias rastreáveis.

[4] Dell'Acqua et al. "Navigating the Jagged Technological Frontier" (Organization Science, 2026, 37(2): 403–423; DOI 10.1287/orsc.2025.21838; resumo HBS). Em experimento de campo com 758 consultores, a IA elevou a qualidade em média 32% nas tarefas adequadas (o resumo do HBS, baseado no working paper de 2023, reporta mais de 40%) e reduziu em 19 pontos percentuais a chance de solução correta nas tarefas inadequadas. aiinstitute.hbs.edu/navigating-the-jagged-technical-frontier/.

[5] xAI. Documentação do Grok Bot, "Get started" (consultada e verificada em 17/12/2026). "Dê a cada Bot um trabalho na primeira mensagem... um Bot com um trabalho constrói contexto mais útil do que um assistente faz-tudo"; escada assistente → Bot com um trabalho → time de Bots; os exemplos de redação param para revisão ("don't send it"). docs.x.ai/grok-bot/get-started.

[6] Microsoft Learn. Copilot Studio — "Multi-agent orchestration patterns and best practices" (consultado em 17/12/2026). "Comece com um agente. Depois divida em vários agentes apenas quando vir claramente necessidade de modularidade ou um limite que um único agente não deveria cruzar." learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/multi-agent-patterns.

[7] HumanLayer. "12-Factor Agents" (03/04/2025). Agentes pequenos e focados, 3–10 passos; síntese de conversas com mais de 100 construtores. github.com/humanlayer/12-factor-agents. RESSALVA: praticante/fornecedor.

[8] AWS. Well-Architected — Agentic AI Lens (10/06/2026). Cada agente com descrição de cargo documentada — propósito, dono, nível de autonomia, critérios de sucesso mensuráveis, tópicos fora de escopo e escalada — e o alerta ao anti-padrão de definir sucesso só com métricas técnicas. docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html. RESSALVA: fornecedor; arquitetura de boas práticas.

[9] NCSC (Reino Unido). "Thinking carefully before adopting agentic AI" (15/05/2026). Se você não pode entender, monitorar ou conter as ações de um agente, ele não está pronto para implantação; privilégio mínimo, escopo limitado, dono nomeado e quem pode pará-lo antes de conectar dados reais; implantação incremental a partir de pilotos delimitados. ncsc.gov.uk/blogs/thinking-carefully-before-adopting-agentic-ai.

[10] Anthropic. "Effective context engineering for AI agents" (29/09/2025). "Encontrar o menor conjunto possível de tokens de alto sinal"; altitude certa do system prompt; conjunto de ferramentas inchado como falha mais comum — "se um engenheiro humano não consegue dizer com segurança qual ferramenta se aplica, não se pode esperar mais de um agente"; exemplos canônicos e diversos. anthropic.com/engineering/effective-context-engineering-for-ai-agents.

[11] Anthropic. Prompting best practices (documentação viva, consultada 17/12/2026). "Pense no Claude como um funcionário brilhante, mas novo, que não tem contexto sobre suas normas e fluxos"; regra do colega com contexto mínimo; consultas no final podem melhorar a resposta em até 30% "em testes" — número do fornecedor, sem protocolo público. platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices.

[12] Chroma. "Context Rot" (pesquisa de laboratório, citada na documentação oficial da Anthropic — cookbook de 20/03/2026). Conforme cresce o número de tokens na janela de contexto, cai a capacidade de o modelo recordar com precisão o que leu: degradação gradativa, não cliff. research.trychroma.com/context-rot. RESSALVA: pesquisa de indústria, fora do circuito acadêmico revisado.

[13] Cornell/SIGHUM 2026 (ACL Anthology). "Too Long, Didn't Model" (março de 2026; ACL Anthology 2026.latechclfl-1.28, DOI 10.18653/v1/2026.latechclfl-1.28). Nenhum de sete modelos de fronteira testados retém compreensão estável além de 64 mil tokens. aclanthology.org/2026.latechclfl-1.28.pdf.

[14] SIGIR 2026 (ACM). "Lost in the Evidence? Reproducing Document Position and Context Size Effects in RAG" (19/07/2026). Os efeitos de posição e tamanho variam com amostragem de tópicos, recuperação imperfeita e escolha de modelo — conclusões de setups idealizados nem sempre se transferem para pipelines do mundo real. dl.acm.org/doi/10.1145/3805712.3808569.

[15] AWS Machine Learning Blog. "AI agents in enterprises: best practices with Amazon Bedrock AgentCore" (03/02/2026). "Um conjunto de dados ground truth de interações esperadas cobrindo tanto consultas comuns quanto casos extremos." aws.amazon.com/blogs/machine-learning/ai-agents-in-enterprises-best-practices-with-amazon-bedrock-agentcore/. RESSALVA: fornecedor.

[16] Microsoft Learn. Copilot Studio — "Use the agent design framework" (consultado em 17/12/2026). Prontidão de dados como uma das fontes mais comuns de bloqueio tardio; as instruções devem dizer explicitamente o que não fazer — não modificar dados sensíveis, não compartilhar identificadores internos, não dar aconselhamento jurídico ou de RH sem fontes verificadas. learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/agent-design-canvas-framework.

[17] Meta. Help Center — "How to get started with Muse" (consultado 17/12/2026). Dê contexto, peça mudanças, diga o formato, defina limites — o exemplo oficial de limite é "Only search my email, not my text messages". meta.com/help/artificial-intelligence/1331373868832401.

[18] Meta. Help Center — "How Muse works with your guidance and approval" (consultado 17/12/2026). "As you're learning, start with low risk tasks"; distinção entre ação de leitura e de escrita; "revise suas permissões periodicamente"; aprovações uma vez / para esta tarefa / para este site / sempre / negar. meta.com/help/artificial-intelligence/1385290430137537.

[19] ISACA. "Cybersecurity Recommendations for Securing AI Agents" (15/09/2026). Ponto de aplicação de política determinístico entre saídas do agente e sistemas que executam; aprovação humana para ações destrutivas, financeiras, legais, reguladas ou irreversíveis; log com redação; kill switches e modos de fallback seguros — somente leitura, apenas recomendação, aprovação manual. isaca.org/resources/white-papers/2026/cybersecurity-recommendations-for-securing-ai-agents.

[20] Google Cloud. "The KPIs that actually matter for production AI agents" (26/02/2026). Taxa de retenção do texto gerado — se alguém mantém 80% do rascunho, o agente teve sucesso; se apaga e começa de novo, falhou; a rejeição implícita (desfazer ou reverter) como sinal real de atrito. cloud.google.com/transform/the-kpis-that-actually-matter-for-production-ai-agents. RESSALVA: fornecedor.

[21] Anthropic. "Prompt engineering overview" (documentação viva, consultada 17/12/2026). Como pré-requisito do trabalho de prompt, definição clara dos critérios de sucesso do caso e formas de testar empiricamente contra eles; nem toda falha de avaliação se resolve com engenharia de prompt. platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview.

[22] Upwork Research Institute. Q1 2026 Business Leader Landscape (10/06/2026; n=750 líderes americanos, dos quais 195 de PMEs de 10–99 funcionários). "Conviction is ahead of proof" — a convicção está à frente da prova; 62% dos líderes de PMEs muito confiantes em entregar tarefas de alto risco a agentes. upwork.com/resources/state-of-ai-in-smbs. RESSALVA: pesquisa de fornecedor com amostra e método documentados.

[23] Nautis, via Exame (05/09/2026; 60 executivos de PMEs brasileiras e mais de 20 projetos). Payback médio de 3,2 meses nos projetos considerados bem estruturados; apenas 9% das empresas consultadas tinham o ROI medido. exame.com/inteligencia-artificial/pequenas-empresas-adotam-agentes-de-ia-mais-rapido-que-as-grandes-entenda-por-que/. RESSALVA: amostra pequena, via imprensa.

[24] McKinsey. "How to close the agentic adoption gap" (07/08/2026). Proporção 1:3:5 — para cada real em tecnologia agêntica, três em redesenho de processo e cinco em capacidade e adoção; jornadas de mudança por persona — o gerente de categoria, o controlador financeiro e o engenheiro de software encaram ansiedades e definições diferentes de bom resultado; medir tempo de ciclo, qualidade, experiência do cliente, velocidade de decisão e valor capturado por fluxo em vez de logins e invocações. mckinsey.com/capabilities/people-and-organization/our-insights/how-to-close-the-agentic-adoption-gap. RESSALVA: consultoria.

[25] SAP Brasil + Oxford Economics. "The Value of AI: Brazil 2026" (10/09/2026; pesquisa global com 2.600 líderes em 13 países, recorte Brasil com 200 respondentes). 77% das empresas brasileiras atribuem aos agentes potencial moderado a alto de transformar suas organizações; 55% já pilotaram; apenas 3% se declaram totalmente preparadas; entre as que experimentam ou usam, todas relataram ao menos um desafio — 61% com esforço de integração maior que o previsto, 54% com problemas de confiabilidade ao escalar, 40% com agentes tomando ações incorretas. news.sap.com/brazil/2026/09/roi-em-ia-agentica-deve-quadruplicar-no-brasil-aponta-estudo-da-sap. RESSALVA: pesquisa encomendada por fornecedor, auto-reportada, recorte Brasil pequeno.

[26] Google Cloud + IDC. "Horizonte em Foco 2026" (26/11/2026; 808 profissionais de tecnologia e negócios em Brasil, Chile, Colômbia e México). Apenas 2% das empresas da região alcançaram retorno positivo sobre o investimento em agentes e 10% disseram estar próximas. revistapegn.globo.com/tecnologia/noticia/2026/11/pmes-latinas-aceleram-adocao-de-ia-e-uso-estrategico-salta-de-34percent-para-77percent-diz-pesquisa.ghtml. RESSALVA: fornecedor + IDC; amostra agrega portes.

[27] Vantage Point. "Salesforce Coworker Pilot: a 30-day adoption playbook" (05/08/2026, atualizado em 11/11/2026). Dias 1–5 observar o trabalho antes de configurar a ferramenta — entrevistar e acompanhar usuários, documentar a decisão de negócio, quem pode ver o quê, o que uma resposta completa contém; dias 6–10 validar dados, busca e permissões; dias 11–15 testar biblioteca pequena de prompts aprovados; escalar de somente-leitura para ações aprovadas só após teste; critérios de bons primeiros casos — frequentes, resposta correta reconhecível, dados já em fonte aprovada, erro seria inconveniente, não prejudicial. vantagepoint.io/blog/sf/salesforce-coworker-30-day-pilot. RESSALVA: consultoria/parceiro, sem amostra.

Nota do revisor: 27 referências antes e depois — nenhuma fusão ou remoção. Cortes de conteúdo que não aparece no corpo: guardrails por limite de falhas [1]; três perguntas pontuadas e dois sinais de pareamento [3]; citação "ask the way you'd ask a coworker" [5]; recuperação just-in-time [10]; 3–5 exemplos [11]; primeira pergunta "que problema estamos resolvendo?" [15]; Jobs-To-Be-Done [16]; latência ponta a ponta [20]; ganhos ainda incrementais [22]; 42% com dificuldade de métricas [26].

---

# Capítulo 11 — Tudo Muda Amanhã: O Que Vem Depois Dessa Onda

**A AGI tem data — e o que sobra para estudar quando tudo muda toda semana?**

**OBJETIVO:** ler o debate sobre a AGI com discernimento, entender a régua real da mudança e sair com um filtro de permanência — o que estudar quando o cenário troca de nome a cada trimestre.

---

Em janeiro de 2026, em Davos, Larry Fink perguntou a Elon Musk o que aconteceria em dez anos. A resposta, na transcrição oficial do Fórum Econômico Mundial: "não sei o que vai acontecer em dez anos, mas pelo ritmo de progresso da IA, acho que podemos ter uma IA mais inteligente que qualquer humano até o fim deste ano — e diria que não depois do ano que vem". Era uma previsão, e das mais ambiciosas já feitas em público. Onze meses depois, dois dos nomes mais influentes do setor — Musk e Altman — mantinham prazos vivos que expiravam no mesmo dia: 31 de dezembro de 2026.

Este capítulo fecha o volume com três perguntas: a AGI — a inteligência geral artificial, a máquina capaz de qualquer tarefa intelectual humana — tem data? O que a mudança diz quando alguém a mede em vez de opinar? E, se tudo muda, o que estudar para não ficar preso à fotografia da semana? As respostas cabem num argumento: a data é incerta e disputada, a direção é medida e clara — e o que permanece é o que este livro defendeu do começo ao fim: dados, julgamento e contexto de negócio.

A propósito de contexto: este livro é o quarto de uma série que começou quando a moda ainda era painel — e o primeiro de uma nova trilogia. Os três volumes anteriores trataram de dados, de análises e de decisões, a fundação que agora todo agente exige; os dois próximos mergulham na onda que vem depois deste — o Livro 2, na próxima leva de agentes e na verdade sobre a corrida à AGI; o Livro 3, nos bastidores da arquitetura real, dos protocolos que ligam esses sistemas e do efeito disso tudo no trabalho. O Capítulo 12, a Seção Bônus, fecha o Volume 4 com o checklist de bolso. Antes dele, porém, vem a última caminhada: o que vem depois dessa onda.

---

## O debate que ninguém sabe encerrar

### A AGI tem data — e qual é a definição de cada um?

Em junho de 2026, no podcast Big Technology, Geoffrey Hinton catalogou o campo: "quase todos os especialistas acreditam que vamos chegar à superinteligência; eles apenas diferem em quanto tempo". Na mesma entrevista, ele listou a dispersão — Hassabis pensava dez anos, LeCun muito mais, Amodei alguns anos, Musk talvez ano que vem — e resumiu: "há uma grande variedade de opiniões sobre quando virá, mas não muita discordância de que virá". A discordância é de data; a convergência é de direção. E é aí que o debate público costuma enganar: troca-se a incerteza do quando pela certeza do se.

Vale ter as datas na mesa, todas marcadas como previsão. Musk, em Davos, em 22 de janeiro de 2026: mais inteligente que qualquer humano até o fim de 2026, no mais tardar 2027. Sam Altman, em entrevista à TIME publicada em 26 de agosto de 2026: a OpenAI estaria "ainda não" na AGI, mas teria, até o fim de 2026, um sistema interno que ele chamaria de AGI pela definição da própria empresa. Dario Amodei, no podcast de Dwarkesh Patel, em 13 de fevereiro de 2026: "um a dois anos, talvez um a três" — e, na mesma entrevista, 90% de certeza de que acontece em dez anos. Demis Hassabis, em perfil do Wall Street Journal Magazine publicado em 21 de outubro de 2026: "é em breve", lido pela reportagem como dois a três anos. Hinton, no mesmo podcast de junho: "provavelmente dentro de vinte anos". E Yann LeCun, na keynote da Dartmouth em 29 de outubro de 2026, o cético mais explícito: "não vamos chegar à IA de nível humano treinando em texto"; escalar LLMs até a AGI é, na palavra dele, "bobagem completa" — e, uma semana antes, em outra plateia: "não está na esquina; vai demorar".

Quem mede, em vez de opinar, chega a números bem menos cinematográficos. O maior levantamento com pesquisadores publicado até hoje — 1.580 pesquisadores, campo colhido em dezembro de 2024 e publicado pela AI Impacts em setembro de 2026 — dá 50% de chance de inteligência de nível humano em 2042 (2044 na mediana agregada). O Forecasting Research Institute, ouvindo 205 especialistas e 52 superprevisores entre abril e maio de 2026, chega à mediana de 2050, com 25% de chance até 2039. Comparado com os prazos dos líderes de laboratório, o centro da distribuição de especialistas fica décadas à frente deles. A urgência dos CEOs está na cauda, não no centro, da distribuição de especialistas — com a ressalva de que o levantamento foi colhido em 2024, antes do salto agentic.

O AI Futures Project, equipe pequena que atualiza as próprias previsões em público, concluiu em 10 de novembro de 2026 que, salvo desaceleração deliberada, a "explosão de inteligência" aconteceria em 2027, com 35% a 65% de chance de uma IA dominando os melhores especialistas antes de 2028. É cenário de poucas pessoas — mas público, datado e testável, o que já o distingue de debate de palco.

---

## A régua da mudança

### O que os medidores dizem quando alguém conta em vez de prometer?

A régua mais citada do setor vem da METR, a organização que mede há quanto tempo um agente completa uma tarefa até acertar metade das vezes — o horizonte de tarefa. No relatório de 20 de novembro de 2026, com três suítes de medição, o achado é seco: esse horizonte dobra a cada 3,6 meses, com intervalo de confiança de 2 a 5 meses. Traduzido: o que um agente entrega sozinho hoje em uma hora de trabalho tende a dobrar em menos de quatro meses — e, se o ritmo se mantiver, passa de uma jornada inteira em um ano. No mesmo relatório, porém, um detalhe importa mais que a curva: em tarefas verificáveis os modelos já empatam ou superam os humanos; em julgamento e pesquisa aberta, aparentam ficar atrás. Nenhuma avaliação escrita por agente foi boa o suficiente para a METR incluir no estudo.

A segunda medida é o preço. A Epoch AI mediu, em setembro de 2026, o custo de um nível fixo de desempenho em cinco benchmarks — os testes padronizados com que se comparam modelos —: queda de 47% por trimestre, treze vezes mais barato por ano, mais rápido que qualquer tecnologia transformadora anterior. Some-se o custo de treino, que a mesma organização acompanha em cinco vezes por ano desde 2020, e a cadência de lançamentos — os rastreadores independentes, com critérios diferentes entre si, apontam um modelo novo a cada duas ou três semanas nos laboratórios de fronteira — os que fabricam os modelos mais capazes do momento —, e tem-se a fotografia do ritmo: em doze meses, a mesma tarefa ficou treze vezes mais barata de delegar, enquanto o fornecedor do mês passado já tinha substituto.

Há uma terceira medida, mais inquietante: a mudança começou a ser causada pela própria mudança. Um relatório independente da METR, publicado em novembro de 2026 depois de onze semanas dentro da Anthropic, concluiu que a empresa estava melhorando seus modelos em tarefas bem especificadas a cerca do dobro do ritmo do período anterior — "dois anos de progresso histórico no último ano" — e que a aceleração não vinha de mais computação de treino. As ressalvas são do próprio relatório: a atribuição à IA é incerta, boa parte da evidência foi redigida pela própria empresa e, incluindo rivais, o número cai. Ainda assim, a direção é clara: a automação chegou à pesquisa que produz a automação.

---

## O dinheiro da corrida

### Quanto custa a onda — e quem paga a conta se ela quebrar?

Os relatórios trimestrais e anuais que as grandes empresas de tecnologia apresentam à SEC, a agência americana que regula o mercado de capitais, mostram Microsoft, Alphabet, Amazon, Meta e Oracle gastando 560 bilhões de dólares em propriedade e equipamento entre janeiro e setembro de 2026 — o dobro do mesmo período de 2025, e mais que os 411 bilhões de todo o ano anterior. Nos quatro trimestres encerrados, a conta chega a 691 bilhões. A ressalva precisa ser dita: o balanço reporta propriedade e equipamento como um todo, não uma linha chamada IA — são, majoritariamente, data centers, servidores e chips.

A ponta de risco aparece no fluxo de caixa. O Council on Foreign Relations registrou, em novembro de 2026, que Alphabet, Amazon e Meta publicaram fluxo de caixa livre negativo no terceiro trimestre, e que as quatro grandes tomaram 214 bilhões de dólares em empréstimos no ano — contra 83 bilhões em todo 2025. Some-se o financiamento circular — a Amazon investiu 33 bilhões na Anthropic, que se comprometeu a comprar 110 bilhões em serviços da Amazon —, e o quadro é o de uma corrida financiada em parte pela própria corrida. Em outubro de 2026, mais de dois trilhões de dólares em valor de mercado foram apagados do Nasdaq 100, o índice das 100 maiores empresas de tecnologia listadas nos Estados Unidos. O índice de "calor de bolha" da Aberdeen Investments, que compara o momento atual com o pico das ponto-com, chegou a 85 de 100 em novembro de 2026 — contra um pico de 84 naquele episódio [26]. A comparação não é profecia: é régua.

É a mesma curva que eu vi em outros ciclos, com nomes diferentes: quando o dinheiro fica mais barato que a dúvida, a dúvida sai caro. Nada disso invalida a onda: invalida a pressa. É o mesmo argumento do Capítulo 2 — quem compra no pico paga o preço da expectativa —, agora escrito em bilhões.

---

## O filtro de permanência

### O que estudar quando o nome do modelo muda a cada trimestre?

A resposta mais robusta vem do Fórum Econômico Mundial. O Future of Jobs Report 2027, publicado em 2 de dezembro de 2026, ouviu mais de 1.500 empregadores em 55 economias — 24 milhões de trabalhadores. Duas frases do relatório sustentam o filtro: 40% das habilidades essenciais dos trabalhadores mudarão até 2032 — e sete das dez principais habilidades essenciais são não-técnicas, entre elas pensamento analítico, criatividade, colaboração e liderança, com alfabetização em IA no topo da lista. A tecnologia que mais muda é a que mais exige o que não muda — e o número quase não se moveu em relação ao relatório anterior: em 2025, antes da onda agentic, a mesma medida era de 39% das habilidades essenciais [19]. O mesmo relatório equilibra o quadro com números: 217 milhões de empregos criados e 128 milhões deslocados até 2032 — líquido de 89 milhões —, com a IA criando cerca de 19 milhões e deslocando 18, efeito líquido próximo de zero. Não é uma onda que apaga o trabalho: é uma onda que redistribui — e a redistribuição, essa, cobra treinamento. O alerta social vem no mesmo relatório: de cada 100 trabalhadores, 64 precisarão de treinamento até 2032 — e 14 não o receberão.

Do lado do trabalho com dados, a ponte para os livros anteriores é direta e atual. A pesquisa da Snowflake com o MIT Technology Review Insights, de 2026, com 400 executivos, mostra que 48% dos insights gerados por agentes levam a ações úteis — e que 55% dos executivos apontam a falta de contexto de negócio como a razão de os insights ficarem aquém. A mesma pesquisa registra que 60% veem a orquestração de times de agentes como papel do analista em dois anos. Ou seja: a fundação que os três volumes anteriores exigiram não foi superada pelos agentes — virou o gargalo. No Brasil, a pesquisa da SAP com a Oxford Economics confirma o mesmo pela outra ponta: 75% das organizações citam qualidade ou disponibilidade de dados como fator que impede maior retorno, e apenas 3% se dizem totalmente preparadas para escalar agentes.

O Brasil, aliás, é um caso de contraste. A régua oficial vem do Cetic.br: o uso de IA nas empresas brasileiras saiu de 13% em 2024 para 17% em 2025 — 50% nas grandes, 15% nas pequenas —, e 68% das que usam aplicam em automação de processos [23]. A nota que o Ministério da Fazenda brasileiro apresentou à OCDE em novembro de 2026 reúne o que há de melhor medido: 27% dos trabalhadores brasileiros já automatizam fluxos com agentes, contra 16% na média global; 52% dos bancos já operam agentes, segundo a Febraban; e 95% das grandes empresas usam agentes em operações de TI — mas apenas 27% acompanham como esses agentes decidem e agem (45% consideram importante ter essa visibilidade), pela medição da Dynatrace. A adoção é rápida; a compreensão, não — a distância que este livro tentou fechar.

---

## O que sobra para você

### Qual é o filtro que separa o que estudar do que esquecer?

O filtro cabe numa frase: estude estrutura, não fotografia. A fotografia é o nome do modelo do mês, o preço por token, o benchmark da semana, o laboratório que lidera. A estrutura é o que os dados de 2026 mostram como permanente: a qualidade e a disponibilidade do dado — o inibidor número um de retorno, pesquisa atrás de pesquisa —, o julgamento em tarefas difíceis de verificar, onde os modelos ainda ficam atrás dos humanos, o contexto de negócio, que transforma insight em ação, e a capacidade de reaprender, porque 40% das suas habilidades essenciais mudarão em cinco anos.

O exercício tem três passos, e o primeiro é o que ninguém faz: separar a pilha de notícias da sua semana em duas caixas — o que mudou de nome e o que mudou de natureza. O segundo é escolher um único item da caixa da natureza para estudar a fundo, com fonte primária, e não três itens da caixa do nome para saber de cor. O terceiro é aceitar a impossibilidade de acompanhar tudo: ninguém acompanha uma curva que dobra a cada trimestre. Quem tenta, coleciona fotografia; quem filtra, acumula estrutura — e estrutura é o que sobra quando a fotografia envelhece.

Há um último teste, o mais barato de todos: daqui a cinco anos, quando o nome do modelo de hoje soar tão datado quanto "disquete", o que você terá feito continuará valendo? O que sobreviver a essa pergunta é estrutura. Este livro começou perguntando quando foi que a máquina parou de esperar você mandar — e termina com outra, que é a sua: o que você faria com um colega que não dorme, não esquece e erra com confiança? A resposta não está no modelo. Está no método: escolher bem, dar a chave do tamanho certo, medir o que importa e manter o dado organizado. O resto — nome, preço, lançamento — é fotografia. E fotografia, como toda foto, serve para lembrar. Não serve para decidir.

---

## Da Minha Trajetória

**A ONDA MUDA A FERRAMENTA, NÃO A PERGUNTA**

Eu vi três ondas de perto. A primeira foi a planilha que aprendeu a puxar os dados sozinha, quando eu montava, na raça, meu primeiro BI de verdade. A segunda foi o relatório que virou rotina — os números do dia na mão da operação inteira antes da primeira reunião. A terceira foi o painel que passou a conversar, a responder pergunta e a sugerir o próximo passo. Em cada uma, o mercado anunciou que tudo ia mudar — e o que mudou de verdade foi a ferramenta.

O que não mudou, em nenhuma das três, foi a pergunta que sustenta o trabalho: qual número decide, de quem é esse número e o que ele prova. A régua do Capítulo 8, o alicerce do Capítulo 9 e o método do Capítulo 10 não são novidade de agente: são a profissão de quem trabalha com dados, escrita para a máquina que agora age.

**Conexão com o capítulo:** quando tudo muda toda semana, o que permanece é o que você souber explicar — e é isso que a próxima onda não vai tirar de você.

---

## Como responderia?

*Quem são os donos das previsões mais citadas de 2026 — e em que eles discordam de verdade? (na seção "O debate que ninguém sabe encerrar")*

*Qual é a velocidade real da mudança quando alguém conta em vez de prometer? (na seção "A régua da mudança")*

*O que os dados de 2026 mostram que permanece — e como aplicar o filtro à sua semana? (na seção sobre o que permanece)*

---

## O que vamos ver no próximo capítulo?

A Seção Bônus fecha o volume com o checklist de bolso — segurança, base de dados, limites e retorno real —, o glossário completo e as referências verificadas de todos os capítulos. É a página para usar antes de ativar qualquer agente. Se você for usar uma única página deste livro, que seja esta. Guarde deste capítulo só uma coisa: a data da AGI é disputada, a direção é medida — e o que permanece não é o nome do modelo, é o que você sabe explicar.

## Referências

[1] Fórum Econômico Mundial. Transcrição oficial "Meet the Leader — conversation with Elon Musk" (Davos, 22/01/2026; transcrição publicada em 29/01/2026). "Não sei o que vai acontecer em dez anos, mas pelo ritmo de progresso da IA, acho que podemos ter uma IA mais inteligente que qualquer humano até o fim deste ano — e diria que não depois do ano que vem." weforum.org/podcasts/meet-the-leader. RESSALVA: previsão.

[2] TIME (Alex Heath), 26/08/2026. Sam Altman — a OpenAI está "ainda não" na AGI, mas teria, até o fim de 2026, um sistema interno que ele chamaria de AGI pela definição da própria empresa. time.com. RESSALVA: previsão; autoavaliação declarada.

[3] Dwarkesh Podcast (transcrição em dwarkesh.com), 13/02/2026. Dario Amodei — "um a dois anos, talvez um a três" para IA poderosa, e 90% de certeza de que acontece em dez anos. dwarkesh.com. RESSALVA: previsão.

[4] WSJ Magazine (Ben Cohen), 21/10/2026. Perfil de Demis Hassabis — "é em breve", lido pela reportagem como dois a três anos. wsj.com. RESSALVA: previsão; paráfrase da reportagem, não citação direta.

[5] Big Technology (Alex Kantrowitz), transcrição de 04/06/2026. Geoffrey Hinton — "quase todos os especialistas acreditam que vamos chegar à superinteligência; eles apenas diferem em quanto tempo"; a dispersão do campo (Hassabis dez anos, LeCun muito mais, Amodei alguns anos, Musk talvez ano que vem, ele próprio provavelmente dentro de vinte anos); "não há muita discordância de que virá". bigtechnology.com. RESSALVA: opinião de pesquisador.

[6] Dartmouth ("AI at 70: What Must Remain Human?"), keynote de 29/10/2026, e Science/AAAS de 25/06/2026 (Matthew Hutson). Yann LeCun — "não vamos chegar à IA de nível humano treinando em texto"; escalar LLMs até a AGI é "bobagem completa"; e, uma semana antes, em outra plateia: "não está na esquina; vai demorar". dartmouth.edu; science.org. RESSALVA: opinião de pesquisador.

[7] AI Impacts (Grace et al.). "Advanced AI according to 1,580 researchers" (publicado 14/09/2026; campo 09–24/12/2024; 1.580 pesquisadores, resposta de 10%). 50% de chance de inteligência de nível humano em 2042 (2044 na mediana agregada). aiimpacts.org. RESSALVA: campo colhido em dezembro de 2024 — não captura o salto agentic de 2025–2026.

[8] Forecasting Research Institute. "Wave 8: Timelines" (01/06/2026; campo 20/04–11/05/2026; 205 especialistas + 52 superprevisores + 601 público). Mediana de 2050, com 25% de chance até 2039. leap.forecastingresearch.org/reports/wave8. RESSALVA: previsão de especialistas com definição própria de AGI (sistema comercial acima do profissional do percentil 90, a custo ≤5× o do trabalho humano) — não é comparável às definições dos laboratórios.

[9] METR. "AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure" (20/11/2026; três suítes de medição). O horizonte de tarefa dobra a cada 3,6 meses, com intervalo de confiança de 2 a 5 meses; em tarefas verificáveis os modelos já empatam ou superam os humanos; em julgamento e pesquisa aberta aparentam ficar atrás; nenhuma avaliação escrita por agente foi incluída no estudo. metr.org/blog/2026-11-20-q4-2026-capability-update/.

[10] METR. "Independent Assessment of AI R&D Acceleration at Anthropic in October 2026" (05/11/2026; 11 semanas de acesso, 12/08–29/10/2026). A Anthropic estava melhorando seus modelos em tarefas bem especificadas a cerca do dobro do ritmo do período anterior, sem aceleração da computação de treino. metr.org. RESSALVA: atribuição à IA incerta; a evidência mais informativa foi redigida pela própria empresa; com rivais incluídos, o número cai para 1,4×.

[11] Epoch AI. "The plunging price of thought" (22/09/2026) e "Trends in AI" (atualizado 05/11/2026). O custo de um nível fixo de desempenho em cinco benchmarks cai cerca de 47% por trimestre desde 2023 — treze vezes mais barato por ano, mais rápido que qualquer tecnologia transformadora anterior; a computação de treino dos modelos de fronteira cresce 5× por ano desde 2020. epoch.ai/publications/the-plunging-price-of-thought/; epoch.ai/trends.

[12] Rastreadores independentes de lançamentos (theaiengineering.com/releases/2026, aireleasetracker.com, benchlm.ai, zolamir.com — todos consultados em 16–17/12/2026). Um modelo de fronteira novo a cada duas ou três semanas nos laboratórios líderes (OpenAI ~15 dias, Google DeepMind ~12–13, Anthropic ~21–30). RESSALVA: rastreadores independentes, com critérios diferentes entre si — nenhuma contagem absoluta é confiável; use o intervalo por empresa.

[13] Compilações de filings SEC 10-Q/10-K (Amazon, Alphabet, Microsoft, Meta, Oracle — 3º trimestre de 2026; via atlasbig.com, 13/11/2026, e davemanuel.com, atualizado 16/12/2026). US$ 560,4 bilhões em propriedade e equipamento de janeiro a setembro de 2026, contra US$ 411,5 bilhões em todo o ano de 2025 pelo mesmo critério; US$ 691 bilhões nos quatro trimestres encerrados. sec.gov. RESSALVA: o balanço reporta propriedade e equipamento como um todo — não há linha "IA"; são majoritariamente data centers, servidores e chips.

[14] Council on Foreign Relations. "Boom or Bubble? Understanding AI and the U.S. Economy" (19/11/2026). Alphabet, Amazon e Meta publicaram fluxo de caixa livre negativo no 3º trimestre; as quatro grandes tomaram US$ 214 bilhões em empréstimos em 2026, contra US$ 83 bilhões em todo 2025. cfr.org/articles/boom-or-bubble-understanding-ai-and-the-u-s-economy.

[15] The Atlantic, 24/11/2026. Financiamento circular — a Amazon investiu US$ 33 bilhões na Anthropic, que se comprometeu a comprar US$ 110 bilhões em serviços da Amazon. theatlantic.com.

[16] Reuters, 03/11/2026. Mais de US$ 2 trilhões em valor de mercado apagados do Nasdaq 100 em outubro de 2026. reuters.com.

[17] Aberdeen Investments — índice de "calor de bolha" que compara o momento atual com o pico das ponto-com, novembro de 2026. Chegou a 85 de 100, contra um pico de 84 naquele episódio. RESSALVA: comparação de gestor de investimentos — régua, não profecia.

[18] Fórum Econômico Mundial. "Future of Jobs Report 2027" (02/12/2026; mais de 1.500 empregadores, 28 setores, 55 economias, mais de 24 milhões de trabalhadores). 40% das habilidades essenciais dos trabalhadores mudarão até 2032; sete das dez principais habilidades essenciais são não-técnicas, com alfabetização em IA no topo; de cada 100 trabalhadores, 64 precisarão de treinamento e 14 não o receberão; 217 milhões de empregos criados contra 128 milhões deslocados — líquido de 89 milhões —, com a IA criando cerca de 19 milhões e deslocando cerca de 19 milhões, efeito líquido próximo de zero. weforum.org/publications/the-future-of-jobs-report-2027/.

[19] Fórum Econômico Mundial. "Future of Jobs Report 2025" (07/01/2025; mais de 1.000 empresas, 14 milhões de trabalhadores). Em 2025, antes da onda agentic, a mesma medida era de 39% das habilidades essenciais transformadas. weforum.org/publications/the-future-of-jobs-report-2025/.

[20] MIT Technology Review Insights para Snowflake. "Putting Agentic Analytics to Work" (publicado 02/11/2026; campo jul–ago/2026; 400 executivos de dados e tecnologia). 48% dos insights gerados por agentes levam a ações úteis; 55% dos executivos apontam a falta de contexto de negócio como a razão de os insights ficarem aquém; 60% veem a orquestração de times de agentes como papel do analista em dois anos. snowflake.com. RESSALVA: pesquisa de fornecedor com amostra documentada.

[21] SAP Brasil + Oxford Economics. "The Value of AI: Brazil 2026" (10/09/2026; 2.600 líderes globais, 200 no Brasil). 75% das organizações citam qualidade ou disponibilidade de dados como fator que impede maior retorno; apenas 3% se dizem totalmente preparadas para escalar agentes. news.sap.com/brazil/2026/09/roi-em-ia-agentica-deve-quadruplicar-no-brasil-aponta-estudo-da-sap. RESSALVA: pesquisa de fornecedor, auto-reportada, recorte Brasil pequeno.

[22] OECD. "Competition and Agentic AI — Note by Brazil" (DAF/COMP/WD(2026)38, 24/11/2026; redigida pelo Ministério da Fazenda). Compilação com amostras documentadas: Microsoft Work Trend Index 2026 — 27% dos trabalhadores brasileiros já automatizam fluxos com agentes, contra 16% na média global; Cetic.br TIC Empresas 2025 — 17% das empresas brasileiras usam IA; Febraban/Deloitte 2026 — 52% dos bancos já operam agentes. one.oecd.org/document/DAF/COMP/WD(2026)38/en/pdf.

[23] Cetic.br/NIC.br. TIC Empresas, 16ª edição (release 15/06/2026; dados de 2025; 4.174 empresas com 10+ pessoas ocupadas, amostra probabilística nacional). O uso de IA nas empresas brasileiras saiu de 13% em 2024 para 17% em 2025 — 50% nas grandes, 15% nas pequenas —, e 68% das que usam aplicam em automação de processos. cetic.br/pt/noticia/uso-de-inteligencia-artificial-por-empresas-brasileiras-avanca-e-atinge-17-aponta-pesquisa-do-cetic-br.

[24] Dynatrace. "State of Observability 2026" (recorte Brasil divulgado 01/12/2026; 1.202 líderes de tecnologia de empresas com receita ≥ US$ 100 mi em 12 países, 100 respondentes no Brasil; campo 10–24/08/2026). 95% dos respondentes brasileiros usam agentes de IA em observabilidade e operações de TI (média global 87%), mas apenas 27% tratam da visibilidade sobre como esses agentes decidem e agem (45% consideram importante ter essa visibilidade). dynatrace.com. RESSALVA: recorte de grandes empresas — não confundir com os 17% de todos os portes do Cetic.br.

[25] AI Futures Project. "Q3.5 Timelines Update: Looks Like the Intelligence Explosion Will Happen in 2027 After All" (10/11/2026). Cenário em que, salvo desaceleração deliberada, a IA pesquisadora sobre-humana chega em 2027, com 35% a 65% de chance de IA que domina os melhores especialistas antes de 2028; equipe pequena, metodologia e autoatualização públicas. blog.aifutures.org. RESSALVA: cenário de poucos autores — não é consenso de campo; usado no capítulo como exemplo de previsão pública, datada e testável.

Nota do revisor: 25 referências antes, 25 depois — nenhuma remoção, mas houve uma reorganização de numeração: as duas publicações da Epoch AI ("The plunging price of thought" e "Trends in AI"), que eram [11] e [12], foram fundidas numa única entrada [11], e a referência do índice de "calor de bolha" da Aberdeen — que aparecia no corpo com a marca [26] mas não tinha entrada própria na lista — foi promovida a [17], recebendo numeração e a ressalva que o corpo já lhe dá ("a comparação não é profecia, é régua"). Como a entrada da Aberdeen não tinha URL na lista original, ficou sem URL; se o autor tiver o endereço, é hora de preencher.

ATENÇÃO — duas referências que não batem com o corpo. (a) [18] informa que a IA "cria cria cerca de 19 milhões de empregos e desloca cerca de 18 milhões (efeito líquido próximo de zero)", enquanto o corpo escreve "criando cerca de 19 milhões e deslocando 18" — alinhar o número. (b) [24] registra apenas os 27% que tratam da visibilidade; o corpo acrescenta "(45% consideram importante ter essa visibilidade)", número que não aparece em nenhuma referência da lista — recuperar a fonte ou cortar o parêntese. (c) O corpo cita o relatório da METR sobre a Anthropic como "publicado em novembro de 2026" e a referência [10] data 05/11/2026 — conflito de data a resolver.

---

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
- **O Que Realmente É um Agente (Sem J:** O modelo descreve freios que não existem com a mesma naturalidade com que descreve os que existem — ele alucina arquitetura. Toda linha do mapa precisa de fonte: manual do fabricante, com data. Máquina propõe; a documentação aprova.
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
- Simule, em texto, como um e-mail malicioso tentaria fazer este agente vazar uma credencial. Não execute nada: descreva o ataque, a falha explorada e a traba que impediria.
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

[5] Modelos de prompt das três blocos — construção do autor a partir do método do livro (escolher, contextualizar, permissionar, medir), ancorados nas fontes dos Capítulos 8, 9 e 10. RESSALVA: são modelos, não resultados — cada leitor precisa adaptar e testar.

---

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

## Na prática — a régua dos 24 pontos

**Checklist de ação:**

Some os quatro blocos: o máximo é 24 pontos, e "não sei" vale zero

20 ou mais: ligue em somente-leitura, com data marcada para a decisão de escrita

De 13 a 19: feche os furos apontados antes de ligar — e refaça o checklist em 30 dias

12 ou menos: não ative. O problema não é o agente: é o alicerce

Reaplique o checklist daqui a 30 dias. Se a pontuação não subiu, o agente não é o que falta

---

## Como responderia?

*O que o seu agente pode ler hoje — e o que ele deveria poder ler? (no bloco "O dado que o agente lê")*

*Qual é a lista do "nunca" do seu agente — e quem pode pará-lo? (no bloco "O limite do que ele pode tocar")*

*Qual é o ritual de verificação — e o que ele faz quando você não está? (no bloco "A supervisão que não é carimbo")*

*O que muda no resultado — e como se prova sem sensação? (no bloco "O retorno que dá para mostrar")*

---

## O que vamos ver no próximo capítulo?

Não há próximo capítulo: o volume termina aqui. O que vem depois é o glossário completo, com os 37 verbetes que o livro marcou ao longo da caminhada, e a página sobre o autor — com as referências verificadas de cada capítulo já no fim de cada um. Se você chegou até aqui, o livro pede uma coisa só: não use o checklist como decoração. Use como porta. E, quando a próxima onda bater — e vai bater —, lembre do filtro do Capítulo 11: o que permanece não é o nome do modelo, é o que você sabe explicar.

---

## Como este livro foi feito

Este volume foi escrito por uma pessoa com uma máquina, e a máquina errou. Escrever isso no livro é a maneira mais honesta de fechar um livro cujo argumento é justamente a diferença entre a promessa e a prova.

O processo, em dezembro de 2026: cada capítulo começou com um agente de pesquisa conferindo fontes primárias — transcrições, filings, documentação oficial, relatórios com amostra declarada —, e só depois veio a redação. Em seguida, dois auditores independentes leram o texto: um de fatos, um de forma. O de fatos devolveu, no Capítulo 8, a necessidade de separar três funcionalidades do Itaú que eu havia fundido; no Capítulo 10, a correção de um número — 40% de um estudo que, na versão publicada, é 32%; no Capítulo 11, uma citação atribuída a um relatório que não a contém. O de forma devolveu voz, ritmo e formato — e a ponte para os próximos volumes, que eu havia prometido e esquecido de escrever.

Ao fim, cinquenta e cinco erros estavam catalogados, corrigidos e registrados — com a fonte, a data e a regra que impede a repetição. Esse registro é público, no repositório do livro, e é a parte de que mais me orgulho: não porque o livro tem erros, mas porque eles estão à vista.

O que a máquina fez: pesquisa, conferência, contagem, varredura, paciência. O que ela não fez: escolher o caso, julgar a fonte, decidir o tom e responder pelo texto. A régua deste livro — quem configura, responde — vale para o agente que você vai ligar e valeu para o que me ajudou a escrevê-lo. A assinatura no fim é minha.

## Referências

Índice de origem dos itens (todas as fontes, com data e URL, estão nas Referências do capítulo indicado):

[1] Blocos 1 e 4 (dado, medição) — Capítulos 8, 9 e 10: Berkeley/IBM/Stanford (arXiv 2512.04123, 02/12/2025), Google Cloud + MIT Technology Review Insights (12/08/2026), BARC (19/11/2025), Fivetran (05/05/2026), AWS Well-Architected Agentic AI Lens (10/06/2026), Google Cloud (26/02/2026), McKinsey (07/08/2026).

[2] Bloco 2 (limites) — Capítulos 3 e 9: documentações do Claude Code, Codex, Muse e Grok Bot (consultadas em 17/12/2026), CISA/NSA/ASD/NCSC (30/04/2026), NIST (27/10/2026), ISACA (15/09/2026), OWASP Top 10 for Agentic Applications (09/12/2025), UE AI Act Artigo 14 (texto consolidado 27/07/2026).

[3] Bloco 3 (supervisão) — Capítulos 5, 6 e 9: Anthropic "Claude Code auto mode" (25/03/2026), experimento do coin flip (27/10/2026), NCSC (15/05/2026), ANPD Termo de Referência 06/2026 (13/07/2026) e Sandbox Regulatório (05/11/2026).

[4] Bloco 4 (retorno) — Capítulos 8 e 10: DBS (Relatório Anual 2024 e CFO na IVSC, 27/08/2025), HBR (25/11/2025), OpenAI "A Practical Guide to Building Agents" (07/04/2025), AWS Prescriptive Guidance (consultado 17/12/2026), Dell'Acqua et al. (Organization Science, 2026), Upwork Research Institute (10/06/2026).

[5] Escore e limiar — formulação deste livro, ancorada nos métodos de portão de decisão documentados em Salesforce (05/08/2026), Microsoft Learn (consultado 17/12/2026), AWS (10/06/2026) e no plano de 30 dias do Capítulo 10. RESSALVA: a régua de 24 pontos é do livro, não é norma pública.

---

# Glossário
Os termos ganham marcação automática ao longo do livro; passe o mouse ou toque para ver a explicação em português claro — como eu explicaria a um colega no corredor.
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

---

# Sobre o Autor

**José Cabral** foi coordenador de BI, Analytics e Data Delivery, com mais de dez anos dedicados a BI e Analytics e uma trajetória que começou nas operações comerciais — Bristol-Myers Squibb (2005–2006) e Kimberly-Clark (2006–2012), analisando sell-in e sell-out em vendas B2B. Na Newell Brands (2012–2017), foi analista de BI LATAM e de marketing de canal; na Stanley Black & Decker (2017–2025), percorreu três funções — analista de BI sênior/pleno, coordenador de BI e inteligência de mercado e coordenador de BI, Analytics e Data Delivery —, implementando o Power BI corporativo, criando o Daily Sales, conduzindo a migração para o SAP S/4HANA e desenvolvendo o Sales Cockpit para mais de 400 representantes, sempre conectado a equipes globais nos EUA, na Índia e na América Latina. Seu trabalho devolveu cerca de 50 horas semanais à análise e ajudou a recuperar mais de 1.500 clientes por ano. É graduado em Gestão de Marketing (UNIP), tem extensão executiva em Big Data e Information Technology (FIA), cursa pós-graduação em Marketing Digital e E-commerce (Master D, Coimbra) e é autor da trilogia Desvendando — Desvendando o Mundo da Análise de Dados, A Revolução dos Dados na Era da IA e O Mundo Real das Análises de Dados.

---

*Este é o primeiro volume de uma nova trilogia sobre Inteligência Artificial. O Livro 2 mergulha na próxima onda além dos agentes isolados e na verdade sobre a corrida pela AGI; o Livro 3 abre os bastidores — arquitetura real, limites estruturais e o impacto dessa tecnologia no trabalho.*
