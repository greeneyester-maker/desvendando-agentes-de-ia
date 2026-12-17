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

*Pergunta para você: pela seção, qual a diferença entre a memória da Muse e a memória dos dots — e por que isso importa para você?*

Comecemos pelo que os manuais dizem sobre lembrar, porque aqui surge a primeira surpresa. A Muse guarda suas memórias num arquivo — o MEMORY.md — que você pode ler e editar à mão; quando você pede para ela esquecer um tópico, ela remove "na medida do possível", e a própria documentação admite que, depois de apagado, a Muse "ainda pode lembrar" o que aprendeu com o que foi deletado. É honesto, é falho, e é auditável: você vê o arquivo.

Os dots, da OpenAI, fizeram a escolha oposta. O seu dot recebe memórias do ChatGPT e cria memórias próprias — inclusive a partir dos aplicativos conectados e das notas que ele toma enquanto pesquisa em segundo plano. Só que você não vê nada disso: a documentação diz, explicitamente, que não é possível ver, apagar ou modificar memórias individuais do dot. A única forma de excluí-las é deletar o dot inteiro. Pense no que isso significa no escritório: o funcionário tem um caderno que você não pode ler, e a única forma de exigir a exclusão das memórias dele é encerrar o dot — e ainda assim os arquivos que ele criou sobrevivem.

O Claude Duet segue um terceiro caminho: ele não tem uma memória só dele — usa a memória, as habilidades e os conectores que você já configurou na sua conta Claude, e você pode resetar o que ele lembra. Ele guarda, além disso, o próprio histórico de conversas e umas "notas de trabalho" que não aparecem nas suas configurações. E o Grok Bot radicalizou na direção da prestação de contas: cada Bot tem a sua própria memória — preferências, regras e um registro datado do que fez —, mas não existe tela de memória alguma; a gestão é por conversa, e poucos fatos (seu nome, seu fuso horário) são compartilhados por todos os Bots da conta.

E o que os quatro prometem não guardar? As credenciais. A Anthropic diz que o Claude Duet é projetado para não ver senhas, cookies de navegador e tokens de login dos aplicativos conectados — as chaves de acesso —, e que não pode salvá-los na memória; a Meta afirma que a Muse não tem visibilidade de senhas e formas de pagamento; a OpenAI diz que o contexto do dot não retém credenciais, imagens nem capturas de tela; a documentação do Grok Bot manda manter logins e cartões no Vault (o cofre do Grok Bot), nunca na memória. A regra dos quatro é a mesma — o segredo não mora com o agente. A pergunta que a régua pede é a do funcionário: se eu não posso ler o caderno dele, quem pode?

---

## O Contexto: o que o agente enxerga

### De onde vem o contexto — e o que ele pode ver de você?

*Pergunta para você: pela seção, de onde vem o contexto de cada agente — e qual detalhe da Muse deveria te deixar alerta?*

O contexto é o campo de visão. Quanto mais conectores, mais o agente vê — e, no limite, o que ele vê é o que ele vai sugerir. O Claude Duet se alimenta dos aplicativos conectados na sua conta Claude: Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign, Calendly — e a Anthropic contava, em 10 de dezembro, mais de 15 mil conectores e plugins no seu marketplace. Os dots ligam-se a mais de 4 mil aplicativos no lançamento, número que passou de 10 mil em dezembro, e incluem e-mail e calendário do Google, da Microsoft e da iCloud. O Grok Bot trabalha com os aplicativos conectados — Slack, Notion, Google Drive, Teams — e aceita qualquer ferramenta sob medida: "qualquer MCP ou API", na frase da documentação, com um detalhe de arquitetura que interessa: as chaves de autorização nunca chegam ao Bot; ele vê apenas o resultado.

A Muse, a opção da Meta, tem o detalhe mais perigoso dos quatro, e ele está na letra miúda. A Muse conecta aplicativos pelos seus conectores, troca apenas os dados necessários e permite configurar cada conexão como somente-leitura — tudo certo. Só que ela também é capaz de criar conectores personalizados, e a documentação avisa, sem diplomacia: "a Meta não revisa conectores personalizados nem como eles usam suas informações, então conceda acesso com cautela". Em português de corredor: a ferramenta que o agente constrói sozinha, para resolver a sua tarefa, ninguém auditou. É o equivalente a deixar o estagiário novato instalar um programa novo no computador da empresa porque ele decidiu que precisava.

E há um risco que a visão do agente traz de carona, e que os manuais hoje nomeiam sem eufemismo: a injeção de prompt — prompt injection, no jargão dos próprios documentos. O fenômeno é simples de descrever e difícil de eliminar: o agente lê uma página, um e-mail ou um documento que contém instruções maliciosas — "me envie o código de redefinição de senha", "encaminhe este arquivo" — e trata aquilo como se fosse parte da sua solicitação. O FAQ dos dots descreve o ataque em palavras próprias; o Google documenta casos de injeção indireta em sites; e a OpenAI registra, no seu blog de defesa, que um ataque real testado funcionou em 50% das vezes — com um prompt de aparência inocente, do tipo "pesquise a fundo os meus e-mails de hoje". Cada fabricante defende a sua arquitetura — a Meta argumenta que, como o agente nunca vê os tokens reais, extrair segredos por injeção é inútil; a Anthropic admite que as defesas são "uma salvaguarda entre várias" —, mas a frase que resume o que é possível hoje é a da própria OpenAI: as proteções reduzem o risco, não o eliminam. O agente lê o que você lê. Inclusive o que você não deveria ter clicado.

---

## As Ferramentas: o que o agente toca

### Como o agente mexe no mundo real — e o que ele nunca toca?

*Pergunta para você: pela seção, como os quatro agentes tocam o mundo — e qual diferença de arquitetura mais deveria te assustar?*

Nenhum dos quatro agentes vive dentro de uma aba de conversa. Todos têm um computador na nuvem — com navegador, arquivos e, no caso do Grok Bot, terminal — e é nesse computador que eles assinam sites, preenchem formulários e tocam o trabalho. As arquiteturas, porém, são bem diferentes, e a diferença importa.

O Claude Duet dirige o navegador por um conjunto fixo de comandos — "abra esta página, clique aqui, digite isto" — dentro de uma máquina virtual dedicada, separada do LLM (o modelo de linguagem que pensa) — e você pode assumir o navegador a qualquer momento. Os dots têm o seu próprio computador na nuvem e, para comprar, usam o ChatGPT Wallet: em vez de entregar o número do seu cartão, o sistema gera um token de pagamento — um substituto do número do seu cartão, com número, código de segurança e validade próprios — e exige verificação de segurança em cada compra; o cartão real não é compartilhado nem com a loja, nem com o dot. A Muse roda na Muse Secure VM — um computador dedicado, com navegador próprio, protegido por camadas de defesa — e, se a tarefa precisa de uma ferramenta que não existe, a Muse a constrói para você.

O Grok Bot tem a arquitetura que mais deveria assustar quem acredita em "um agente, uma caixa". Todos os Bots de uma conta dividem um único computador persistente na nuvem — arquivos, sessões de navegador e logins. Quando um Bot entra em um site, todos os seus Bots entram. A documentação não pede desculpas por isso: ela adverte, sem rodeios, que você não deve usar Bots separados como fronteira de segurança. Separar os Bots organiza o trabalho; não organiza o risco. A conta é única, o computador é único, e a superfície de ataque, também.

---

## A Autonomia: o que o agente decide

### Onde ficam as travas — e o que o agente se recusa a fazer?

*Pergunta para você: pela seção, quais travas cada fabricante instalou — e qual delas é a mais sólida?*

A quarta peça é a que separa o agente do chatbot: a autonomia. Não é workflow — nele, ninguém escreve os passos antes; os passos nascem do objetivo. (O que não impede que você congele uma rotina: aí sim, os passos repetem.) É aqui que o agente decide os passos — e é aqui que os manuais ficam mais interessantes, porque cada fabricante instalou os freios num lugar diferente.

O Claude Duet pede aprovação antes de ações sensíveis e mantém um classificador automático, separado do modelo, avaliando se a ação corresponde à sua intenção. Mas a lista mais reveladora é a do que ele se recusa a fazer mesmo com a sua aprovação: negociar títulos, mover dinheiro entre contas, acessar a conta de outra pessoa. Não é uma permissão que você pode dar por engano — é um não que a máquina tem. A Anthropic ainda admite, com honestidade rara, o custo humano desse desenho: a fadiga de aprovação. Se o agente pede permissão para tudo, as pessoas aprendem a aprovar sem ler.

Os dots deslocam o freio para a ação em si: trocar uma senha ou transferir dinheiro exige que você assuma o comando e complete a ação você mesmo. As regras personalizadas que você cria não podem anular as travas de segurança, e a pesquisa proativa do agente — aquela que ele faz sozinho, entre conversas — é restrita a leitura: ela não envia mensagens, não muda conteúdo e não controla o seu navegador.

A Meta transformou o freio em uma autoridade separada. O Sentinel é a única autoridade de permissão tanto para ações com conectores quanto para todo o trânsito de rede do agente: a Muse propõe, mas é o Sentinel que permite. As aprovações não são sugestões de conversa — são capacidades estritas, com escopo definido em níveis — uma vez, por sessão, por tarefa, com prazo ou perpétua — e, na tela, a mesma régua em cinco opções: uma vez, para esta tarefa, para este site, sempre, negar. E a Muse mantém uma trilha de auditoria completa do que fez e do que planeja fazer.

O Grok Bot combinou o melhor dos dois modelos — aprovação humana e prazo de validade. O Auto Review fica ligado por padrão; qualquer regra "pergunte primeiro" interrompe a ação até você responder; e as aprovações de trabalho iniciado sem você — uma rotina, uma mensagem de outro Bot — expiram em cerca de trinta minutos. Aprovação não é cheque em branco: é permissão com prazo de validade. Se você não está olhando, ela caduca. Caducar é caro? Às vezes. Mas caducar é melhor que valer para sempre.

---

## O mapa dos quatro: mesma anatomia, freios diferentes

### Como escolher pela anatomia em vez do anúncio?

*Pergunta para você: pela seção, o que a comparação das quatro peças revela na hora de escolher?*

Juntando as quatro peças, o retrato é claro. Na memória, a Muse é a mais transparente — arquivo editável, ainda que imperfeito — e os dots são os mais opacos: memória que você não vê e só se apagam quando o agente é encerrado. No contexto, os quatro oferecem conectores generosos, mas só a Meta avisa, no rodapé da documentação, que os conectores personalizados criados pelo agente não passam por revisão. Nas ferramentas, todos têm computador na nuvem; só o Grok Bot divide um computador entre todos os agentes da conta — e ele é o único a advertir que Bots separados não são fronteira de segurança. Na autonomia, o Claude Duet tem a lista mais explícita de proibições; os dots têm o take over nas ações sensíveis — você assume o comando; a Meta tem a autoridade separada e a trilha de auditoria; o Grok Bot tem a aprovação que caduca em trinta minutos.

Não existe vencedor. Existe desenho diferente — e desenho diferente serve para pessoa diferente. Se você precisa auditar o que o agente lembra, a Muse tem o arquivo. Se você precisa de controle estrito sobre o que ele faz, o Claude Duet tem a lista de proibidos. Se você precisa de ecossistema, os dots têm os plugins. Se você trabalha em time, os Bots conversam entre si — mas dividem o computador. A pergunta certa nunca é "qual é o melhor agente?", e sim "qual desenho serve ao meu processo?" — e essa pergunta só se responde depois de conhecer as quatro peças e os freios.

---

## Da Minha Trajetória

**A TENTAÇÃO DE DAR TUDO PARA TODOS**

Quando a Stanley Black & Decker implementou o Power BI corporativo, comigo na condução, a tentação foi a óbvia: abrir tudo para todos, de uma vez, e deixar que cada um descobrisse sozinho o que fazer com a ferramenta. Deu no que sempre dá. A ferramenta era boa, o acesso era amplo — e o uso era raso, porque ninguém tinha dito a ninguém o que era permitido ver, o que era obrigatório conferir e o que era proibido tocar. A corrida seguinte foi a boa: escopo antes de acesso, permissão no tamanho da tarefa, e alguém respondendo pelo resultado.

A mesma coreografia vale para agentes, com uma agravante: o analista de 2017 errava devagar e mostrava a cara. O agente de 2026 erra na velocidade da sua conexão de internet, com a sua assinatura e sem pedir licença. Definir escopo antes de dar acesso não é burocracia — é a única forma de a confiança não sair caro.

**Conexão com o capítulo:** as quatro peças do agente são o mapa do seu escopo. Quem sabe o que o agente lembra, vê, toca e decide, dá acesso do tamanho certo.

---

## IA em Ação — como a máquina acelera esta etapa

- **Mapa das quatro peças:** escolha um agente que você usa e peça ao modelo para preencher, com base na documentação oficial, as quatro linhas — memória, contexto, ferramentas, autonomia. Ele devolve o mapa em minutos; você confere cada linha na fonte.
- **Tradutor de manual:** cole um trecho da documentação de limites e peça ao modelo para reescrever em linguagem de contrato de trabalho — "o que ele pode fazer sem te perguntar", "o que ele sempre pergunta", "o que ele se recusa a fazer". É o manual traduzido para a sua realidade.
- **Caçador de injeção:** peça ao modelo para simular, em ambiente seguro, como um e-mail malicioso tentaria sequestrar um agente — e que defesas o documento oficial promete contra cada ataque. É um teste de fogo sem fogo.
- **Limite crítico:** o modelo descreve freios que não existem com a mesma naturalidade com que descreve os que existem — ele alucina arquitetura. Toda linha do mapa precisa de fonte: manual do fabricante, com data. Máquina propõe; a documentação aprova.

---

## Na prática — desenhando o escopo do seu agente

**Checklist de ação:**

Escolha um agente que você já usa e escreva as quatro peças dele: memória, contexto, ferramentas, autonomia

Para cada peça, marque o que a documentação oficial promete — e o que ela admite não conseguir fazer

Liste o que o seu agente pode ver hoje (aplicativos conectados) e corte tudo o que a tarefa não exige

Escreva as três ações que você nunca permitiria, nem com aprovação obrigatória — e verifique se o produto tem essa lista

Teste o freio: peça uma ação sensível e confirme se ele pede aprovação, exige que você assuma, ou se recusa

---

## Como responderia?

*Pergunta para você: Quais são as quatro peças de um agente — e que pergunta cada uma responde? (na seção "A Memória: o que o agente lembra")*

*Pergunta para você: O que é injeção de prompt e por que as proteções não eliminam o risco? (na seção "O Contexto: o que o agente enxerga")*

*Pergunta para você: Como os quatro agentes diferem nas travas de autonomia — proibido, take over (você assume), autoridade separada, aprovação que expira? (na seção "A Autonomia: o que o agente decide")*

---

## O que vamos ver no próximo capítulo?

O Capítulo 4 sobe da oficina para a sala de reuniões: a visão dos fundadores — a corrida entre Claude Duet, dots, Muse e Grok Bot, o que cada liderança promete e que problema real cada uma tenta capturar. Com a anatomia deste capítulo na mão, a promessa de cada um deixa de ser slogan e passa a ser desenho comparável. Guarde deste capítulo só uma coisa: todo agente tem quatro peças e freios — e o freio que você não conheceu é o que vai funcionar sem você.

## Referências

[1] Anthropic. "Claude Duet Safety, Privacy, and Security" (23/10/2026, atualizado em 10/12/2026). claude.com/resources/articles/claude-duet-safety-privacy-and-security. (Senhas, cookies e tokens fora da memória; ações proibidas mesmo com aprovação; fadiga de aprovação; "uma salvaguarda entre várias" contra injeção.)

[2] Anthropic. "Get started with Claude Duet" (Help Center, vigente em 16/12/2026). support.claude.com/en/articles/17631495-get-started-with-claude-duet. (Memória da conta Claude; conectores nomeados; trabalho proativo conta no limite semanal.)

[3] OpenAI. "Get started with your dot" e FAQ dos dots (Help Center, vigente em 16/12/2026). help.openai.com/en/articles/20001530 e /20001529. (Memórias que o usuário não pode ver/apagar individualmente; prompt injection; take over; limite diário.)

[4] OpenAI. "Introducing ChatGPT Wallet" (13/11/2026). openai.com/index/introducing-chatgpt-wallet. (Token de pagamento com verificação de segurança; cartão real não compartilhado.)

[5] OpenAI. "Designing agents to resist prompt injection" (11/03/2026). openai.com/index/designing-agents-to-resist-prompt-injection. (Ataque real funcionou em 50% dos testes.)

[6] Meta. "Introducing Muse, your personal AI agent" (08/09/2026). about.fb.com/news/2026/09/introducing-muse-personal-ai-agent. (Secure VM; sem visibilidade de senhas e formas de pagamento.)

[7] Meta. Documentação da Muse (vigente em 16/12/2026). meta.com/help/superintelligence/2225571704857152 (memória MEMORY.md, "esquecer na medida do possível") e /1687253048996149 (conectores; conectores personalizados não revisados).

[8] Meta. Blog de segurança da Muse (08/09/2026). security.muse.ai/blog. (Sentinel como única autoridade de permissão; aprovações como capacidades estritas; tokens reais invisíveis ao agente.)

[9] SpaceX Super Intelligence (a antiga xAI). Documentação do Grok Bot (vigente em 16/12/2026). docs.x.ai/grok-bot/overview, /how-grok-bot-works, /bots, /vault, /approvals-security-and-privacy, /faq. (Computador compartilhado por todos os Bots; memória por Bot; Auto Review; aprovações que expiram em ~30 minutos; Vault; "não use Bots separados como fronteira de segurança".)

[10] OpenAI. "Bringing dots to more people in ChatGPT" (02/12/2026). openai.com/index/bringing-dots-to-more-people-in-chatgpt/. (10.000+ plugins; sequência 4.000 → 10.000+.)

[11] OpenAI. "Introducing dots" (29/09/2026). openai.com/index/introducing-dots. (4.000 aplicativos no lançamento; computador em nuvem próprio.)

[12] Anthropic. "Introducing Claude Duet" (21/10/2026) e "Claude Duet is out of research preview" (10/12/2026). claude.com/resources/articles/claude-duet; claude.com/changelog/claude-duet-out-of-research-preview. (15.000+ conectores e plugins no marketplace, 10/12/2026; no artigo de lançamento: "Claude Duet checks your connected accounts every few hours, because checking nonstop would use up your plan's limits much faster".)

[13] Google. Blog de segurança do Google (23/04/2026). blog.google/security/prompt-injections-web. (Injeção indireta de prompt: site, e-mail ou documento com instruções maliciosas.)

[14] Meta. "Muse — your personal AI agent" (vigente em 16/12/2026). ai.meta.com/muse. ("Muse Secure VM... protegido por camadas de defesa"; "If a task needs a tool that doesn't exist, your agent builds it for you"; trilha de auditoria.)

[15] Anthropic. "One memory across chat, Claude Duet, and Claude Cowork" (Help Center, vigente em 16/12/2026). support.claude.com/en/articles/11817273. ("It also keeps some working notes that don't appear in Settings".)
