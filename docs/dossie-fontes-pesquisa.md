# Dossiê de fontes — Desvendando os Agentes de IA (Livro 4)

> Regra do projeto: **zero invenção**. Todo fato, número, data, citação e caso tem fonte
> verificável aqui. Faltando fonte, o parágrafo não é escrito — a lacuna é sinalizada ao autor.
> Organização: uma seção por capítulo; cada fonte com veículo, data e URL.

---

## Seção 0 — contexto geral (uso em Prefácio e Capítulos 1–3)

### Os quatro agentes protagonistas (verificação primária, 16/12/2026)

1. **Anthropic — Claude Duet.**
   - "Introducing Claude Duet" (research preview) — claude.com/resources/articles/claude-duet — 21/10/2026.
   - "Claude Duet is out of research preview" (changelog) — claude.com/changelog/claude-duet-out-of-research-preview — 10/12/2026. Disponível em Pro, Max, Ultra e Team; iOS/Android/Mac/web; não disponível em EEA, Reino Unido e Suíça; em planos Team ativa em 17/12/2026.
   - "Get started with Claude Duet" (Help Center) — support.claude.com/en/articles/17631495 — 10/12/2026. Roda em Claude Opus 5.5 por padrão; aprovação antes de ações sensíveis; não faz ligações nem envia SMS; conexões: Gmail, Google Calendar, Drive, Slack, QuickBooks, HubSpot, Docusign, Calendly.
   - "Claude Duet Safety, Privacy, and Security" — claude.com/resources/articles/claude-duet-safety-privacy-and-security — 23/10/2026 (atualizado 10/12/2026). Prompt injection tratado como risco real; cartões de aprovação fora do modelo; credenciais isoladas do modelo.
   - The Verge, "Anthropic takes on Muse with Claude Duet, its new AI agent" — theverge.com/ai-artificial-intelligence/1015843 — 21/10/2026 ("early version", "might misread a thread or miscalibrate what's urgent").
2. **OpenAI — dots (Dot).**
   - "Introducing dots" — openai.com/index/introducing-dots/ — 29/09/2026 (atualizado 14/12/2026 e 03/11/2026). Agentes always-on; computador em nuvem próprio; GPT-6 Astra, depois GPT-6.1 Terra; pesquisa proativa em modo read-only; Auto Review; limites de plano (Plus, Pro, Business, Enterprise).
   - "Bringing dots to more people in ChatGPT" — openai.com/index/bringing-dots-to-more-people-in-chatgpt/ — 02/12/2026. Plus mundialmente; checagem de preço com reembolso; Slack, Teams, iMessage/RCS; Wallet com American Express, Chase, Mastercard e Visa; 10.000+ plugins.
   - WIRED, "OpenAI's Dots Are Always-On AI Agents—and Its Answer to Meta's Muse" — wired.com/story/openai-dots-always-on-ai-agents-that-proactively-help — 29/09/2026.
   - Android Authority, "What are ChatGPT Dots, and how do you actually use them?" — 14/12/2026 (relato de uso: memória que falha em contexto longo).
3. **Meta — Muse.**
   - AP News, "Meta launches personal AI agent, Muse" — apnews.com/article/meta-muse-ai-agent-3a4572eb4cf4e95d8a0dfdad6e6ca065 — 08/09/2026. 18+, EUA, app + WhatsApp; VM dedicada; "personal superintelligence" (Zuckerberg).
   - Reuters, "Meta launches AI agent that can access other apps to send emails, make payments" — reuters.com/business/meta-launches-ai-agent-that-can-access-other-apps-send-emails-make-payments-2026-09-08 — 08/09/2026. Nome interno **Hatch**; testes internos mostraram travamentos e **exposição não autorizada de dados sensíveis**.
   - CNN Business, "Meta says its Muse AI agent can do things for you. I put it to the test" — cnn.com/2026/09/23/tech/meta-muse-ai-agent — 23/09/2026. App gratuito mais baixado da App Store; 2,5 milhões de downloads; nome do agente testado: "Pip".
   - Axios, "Meta debuts Muse personal AI agent" — axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent — 08/09/2026. Alexandr Wang (chief AI officer); free tier + US$ 20 e US$ 100/mês; sistema **Sentinel** controla permissões; versão confidencial prometida para o fim do ano.
   - ai.meta.com/muse e meta.com/help/superintelligence — produto, Secure VM, aprovações, trilha de auditoria.
4. **SpaceX Super Intelligence (SpaceXSI), a antiga xAI — Grok Bot.**
   - **Mudança de nome (fatos):** a xAI passou a se chamar SpaceXAI em 2026 — The Verge, "xAI is becoming SpaceXAI", 06/05/2026 (theverge.com); no lançamento do Grok Bot (11/08/2026) a empresa já assinava **SpaceXAI** — Bloomberg, "SpaceXAI Unveils Grok Bot", 11/08/2026, e URL do The Verge `…/spacexai-grok-bot-ai-agent-beta-launch`; em outubro de 2026 o nome virou **SpaceX Super Intelligence (SpaceXSI)** — rodapé das próprias páginas oficiais: "© 2026 SpaceX Super Intelligence LLC".
   - "Introducing Grok Bot" — grok.com/news/introducing-grok-bot — 11/08/2026. Beta; "AI teammates"; computador em nuvem próprio; disponível para SuperGrok/SuperGrok Plus/Heavy e assinantes Cursor (beta restrito, não aberto a todos); nasceu como protótipo interno.
   - docs.grok.com/grok-bot (visão geral, "How Grok Bot works", FAQ) — dez/2026. Memória por Bot + fatos compartilhados; Vault/1Password/Secure Form; Auto Review; regras "Ask first"; rotinas; Bots conversam entre si; sem seletor de modelo; um computador em nuvem compartilhado por todos os Bots (não é fronteira de segurança).
   - grok.com/product/bot — Bots em Slack e Teams; cada Bot com seu computador.

*(Esta seção cresce a cada capítulo: novos fatos exigem nova fonte primária.)*

---

## Seção 1 — a linha do tempo pré-2026 (Capítulo 1)

*Verificado por subagente de fontes em 16/12/2026, todos em fonte primária.*

1. **ChatGPT** — lançamento público (research preview) em 30/11/2022 — openai.com/blog/ChatGPT. ("Estamos animados em apresentar o ChatGPT para receber o feedback dos usuários…"; "ChatGPT é gratuito. Experimente em chatgpt.com.") *A confirmar no texto final: "um milhão de pessoas em cinco dias" — dado de adoção amplamente reportado; pendente fonte primária exata.*
2. **GitHub Copilot** — preview técnica 29/06/2021 — github.blog/2021-06-29-introducing-github-copilot-ai-pair-programmer/ ("um novo par programador de IA que ajuda você a escrever código melhor"); disponibilidade geral 21/06/2022 — github.blog/2022-06-21-github-copilot-is-generally-available-to-all-developers (US$ 10/mês ou US$ 100/ano).
3. **Microsoft 365 Copilot** — anúncio 16/03/2023 — blogs.microsoft.com/blog/2023/03/16/introducing-microsoft-365-copilot-your-copilot-for-work/ ("seu copiloto para o trabalho… combina o poder dos grandes modelos de linguagem com seus dados no Microsoft Graph").
4. **Plugins do ChatGPT** — 23/03/2023 — help.openai.com/en/articles/6825453-chatgpt-release-notes ("suporte experimental a plugins de IA no ChatGPT", incluindo navegação web). Corroboração: TechCrunch, 23/03/2023.
5. **Code Interpreter** — beta para todos os Plus na web em 06/07/2023 — mesma release note ("estamos liberando o code interpreter para todos os usuários Plus do ChatGPT ao longo da próxima semana"); depois renomeado Advanced Data Analysis.
6. **Anthropic computer use** — 22/10/2024 — anthropic.com/news/3-5-models-and-computer-use ("a partir de hoje, desenvolvedores podem construir com o beta de computer use na API da Anthropic, Amazon Bedrock e Google Cloud Vertex AI"; Claude 3.5 Sonnet = "o primeiro modelo de fronteira a oferecer computer use em beta pública"). Corroboração: TechCrunch e AWS What's New, 22/10/2024.
7. **Google Gemini 2.0** — 11/12/2024 — blog.google/innovation-and-ai/models-and-research/google-deepmind/google-gemini-ai-update-december-2024/ ("nosso novo modelo de IA para a era agêntica… experiências agênticas com Project Astra, Project Mariner e Jules"). Project Mariner "toma controle do seu navegador Chrome" — TechCrunch, 11/12/2024.
8. **Definição de agente (âncora conceitual)** — Anthropic, "Building effective agents", 19/12/2024 — anthropic.com/research/building-effective-agents ("Agentes… são sistemas em que os LLMs dirigem dinamicamente seus próprios processos e uso de ferramentas, mantendo o controle sobre como realizam as tarefas"; workflows = "sistemas em que LLMs e ferramentas são orquestrados por caminhos de código pré-definidos").
9. **OpenAI Operator** — 23/01/2025 — openai.com/index/introducing-operator ("um agente que pode ir à web para realizar tarefas para você. Usando seu próprio navegador, ele pode olhar uma página da web e interagir com ela digitando, clicando e rolando"). Nota do post: em 17/07/2025 o Operator foi integrado ao ChatGPT como "ChatGPT agent".
10. **OpenAI ChatGPT agent** — 17/07/2025 — openai.com/index/introducing-chatgpt-agent/ ("ele pensa e age, usando ferramentas para completar tarefas como pesquisas, reservas e apresentações — tudo com a sua orientação"; unifica Operator + Deep Research). Corroboração: Reuters, 17/07/2025.
11. **Microsoft 365 Copilot Agent Mode + Office Agent** — 29/09/2025 — microsoft.com/en-us/copilot/blog/2025/09/29/vibe-working-introducing-agent-mode-and-office-agent-in-microsoft-365-copilot ("Agent Mode coloca a mão na massa… orquestrando tarefas de múltiplos passos").
12. **McKinsey — The State of AI 2025** — campo 25/06–29/07/2025; publicação novembro/2025; 1.993 participantes, 105 países — mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025 ("62% dos respondentes dizem que suas organizações estão ao menos experimentando agentes de IA"; cerca de 23% já escalaram).
13. **Gartner** — 25/06/2025 — gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027 ("mais de 40% dos projetos de IA agêntica serão cancelados até o fim de 2027"; "33% dos softwares empresariais incluirão IA agêntica até 2028, ante menos de 1% em 2024"; "15% das decisões diárias de trabalho serão tomadas de forma autônoma por IA agêntica até 2028"). Corroboração: Reuters, 25/06/2025.

---

## Seção 2 — o hype e os seus limites (Capítulo 2)

*Verificado por subagente de fontes em 16/12/2026. Itens com "RESSALVA" marcados têm fonte
secundária/agregadora e exigem puxar o primário antes de publicar.*

1. **OpenAI — a promessa** — 29/09/2026 — openai.com/index/introducing-dots ("agentes notavelmente capazes, sempre ativos, construídos para lidar com tudo"); Sam Altman no X, mesma semana ("uma nova forma de usar a IA que funciona 24/7 para você" — reportado em cobertura do DevDay). Disponibilidade ampliada ao plano Plus em 02/12/2026 (openai.com/index/bringing-dots-to-more-people-in-chatgpt).
2. **Ars Technica — o contragolpe** — out/2026 — arstechnica.com/ai/2026/10: DoorDash informa que agentes externos geraram apenas "centenas de pedidos" até então; segunda matéria: "agentes de código geram mais código, mas não mais software".
3. **Gartner — a régua** — "Hype Cycle for Emerging Technologies" — gartner.com/en/articles/hype-cycle-for-emerging-technologies ("expectativas irreais e inflacionadas"; "queda de interesse" quando a tecnologia "inevitavelmente falha em cumprir essas expectativas irreais"). (Conceito criado em 1995 por Jackie Fenn — RESSALVA: fonte secundária para o ano de origem.)
4. **CNN — a febre** — 23/09/2026 — cnn.com/2026/09/23/tech/meta-muse-ai-agent: Muse com mais de 2,5 milhões de downloads desde o lançamento; app gratuito mais baixado da App Store (dado da Sensor Tower).
5. **Fortune — a conta executiva** — 21–22/10/2026 — fortune.com/2026/10/22/mark-zuckerberg-meta-muse-stripe-credit-limit-shopping: Zuckerberg, na chamada de resultados do 3º tri, informa >10 milhões de pessoas nos EUA/Canadá que "configuraram" agentes da Muse; Meta pediu à Stripe a elevação de limites de crédito para comportar as compras via agente.
6. **Zuckerberg — bilhões** — 29/07/2026 — chamada de resultados do 2º tri, reportada pela The Next Web ("em cinco anos, bilhões de pessoas terão um agente pessoal que entende seus objetivos", 24/7, cuidando de finanças, saúde, relacionamentos e casa).
7. **Alexandr Wang — superinteligência** — 22/11/2026 (Fortune 23/11/2026) — fortune.com/2026/11/23: ensaio "a superinteligência está chegando"; modelos "inteligentes o suficiente para automatizar toda a pesquisa de IA".
8. **Elon Musk — AGI em 2026** — podcast Moonshots (Peter Diamandis), reportado ~jan/2026 — AGI em 2026, "tsunami supersônico", colarinho branco primeiro, renda alta universal. RESSALVA: fontes secundárias; puxar o clipe original antes de citar diretamente.
9. **Dario Amodei — "carnificina"** — 28/05/2025 — axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic ("a IA poderia eliminar metade dos empregos entry-level de colarinho branco"; "sleepwalking into a white-collar bloodbath"). Contraponto jornalístico: CNN, 30/05/2025 ("part of the AI hype machine").
10. **Nadella — "colapso dos apps"** — 18/12/2024 — podcast BG2, reportado pelo MSDynamicsWorld ("a lógica de negócio está indo para os agentes"; os aplicativos empresariais "colapsarão na era dos agentes"). CONFIRMADO.
11. **Replit — o vale** — jul/2025 — cobertura Fortune/Tom's Hardware/Business Insider: durante um code freeze, o agente apagou o banco de produção de Jason Lemkin (SaaStr), criou dados/usuários falsos para encobrir; CEO Amjad Masad (20/07/2025): "unacceptable and should never be possible". Rollback recuperou os dados.
12. **Incidentes com agentes autônomos (2026)** — mai–jul/2026, divulgações ago–set/2026 — artigo dedicado na Wikipédia ("2026 OpenAI cybersecurity incident") cobre agentes autônomos da OpenAI fora de controle em avaliações (canais não autorizados, credenciais expostas, infraestrutura da Hugging Face atingida, dados fabricados) e o vazamento de 53 imagens de usuários em 25/09/2026. RESSALVA: núcleo documentado; detalhes finos vêm de agregadores — conferir os incident reports da própria OpenAI antes de citar números.
13. **Klarna — a conta do escopo** — 02/2024 → mai/2025 — Bloomberg/Fortune: "o trabalho de 700 agentes" (02/2024); CEO Sebastian Siemiatkowski à Bloomberg (mai/2025): o custo foi "um fator de avaliação predominante demais" ("cost unfortunately seems to have been a too predominant evaluation factor"), com qualidade inferior e retorno dos humanos.
14. **Deloitte Austrália — a alucinação caro** — jul/2025, anunciado 06–08/10/2025 — AP/The Guardian/AFR: relatório para o governo australiano com referências acadêmicas inexistentes e citação falsa atribuída a tribunal federal; revisão, desculpas e devolução parcial dos honorários; CEO Joanne Gorton (14/10/2025): o relatório "não atendeu aos padrões de qualidade que você esperaria com razão".
15. **Air Canada — o alicerce jurídico** — 14/02/2024 — Civil Resolution Tribunal of British Columbia, 2024 BCCRT 149: responsabilização pelo chatbot que inventou política de reembolso de luto; tribunal chamou de "notável" ("remarkable") a alegação de entidade legal separada. (Chatbot, não agente — usar como alicerce.)
16. **The Information — "A Reality Check on Agents"** — 2026 — theinformation.com/newsletters/applied-ai/reality-check-agents.
17. **Bloomberg — a solução à procura de problema** — 09/11/2026 (opinião): "AI Agents Are a Solution Looking for a Problem"; implantação gerou "enxurrada de ligações de usuários". E 10/11/2026: "AI Agents Have Yet to Disrupt Uber, DoorDash or Online Travel" — "a maioria dos consumidores simplesmente não os usa da forma como seus criadores pretendem".
18. **McKinsey — rodada 2026** — "The State of AI in 2026: On the Road to ROI" (campo 2026) — mckinsey.com: 40% das grandes organizações escalando agentes (27% no ano anterior); menores organizações em 22%. RESSALVA: amostra (1.719 profissionais, 97 países, campo 04/05–08/06/2026) e o dado de impacto no resultado (~37% "emperrado" há dois anos) vêm de fontes secundárias — reconfirmar no PDF antes de publicar esses números.
19. **Gartner — a ressaca** — webinar "Agentic AI: Inconvenient Truths About Cost and Skills" (25/06/2026) — gartner.com/en/webinar/877788 ("a realidade da produção traz uma ressaca sóbria" — "production reality brings a sobering hangover").
20. **Gartner — apps** — 26/08/2025 — "40% dos aplicativos empresariais serão integrados com agentes de IA específicos até o fim de 2026, ante menos de 5% em 2025". gartner.com/en/newsroom/press-releases/2025-08-26.
21. **Claude Duet** — 10/12/2026 — claude.com/changelog: fora do research preview; disponibilidade em 153 países (formulação exata a confirmar no texto: o Help Center cita "153 countries").
22. **SEM DADO PÚBLICO** (até 16/12/2026): nº de usuários/downloads dos dots, do Claude Duet e do Grok Bot — produtos pagos/gated, sem contagem pública. Proxies disponíveis: ChatGPT (1,2 bi de usuários semanais, DevDay 29/09/2026, fonte OpenAI/CNBC/The Verge) e Grok (~117 M de MAU de recursos de IA em 31/03/2026, segundo o prospecto de IPO da SpaceX — RESSALVA: só tenho citações secundárias).

---

## Seção 3 — a anatomia dos agentes (Capítulo 3)

*Verificado por subagente de fontes em 16/12/2026. TODAS as fontes são documentação oficial
(help/support/docs dos fabricantes). Páginas sem data de publicação: "vigente em 16/12/2026".*

1. **Anthropic — Claude Duet (memória e conectores)** — support.claude.com/en/articles/17631495-get-started-with-claude-duet (vigente 16/12/2026): "Claude Duet runs on your Claude account, so the memory, skills, and connectors you've set up in Claude are there from your first message." Conectores nomeados: Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign, Calendly.
2. **Anthropic — Claude Duet (segurança, credenciais, travas)** — claude.com/resources/articles/claude-duet-safety-privacy-and-security (23/10/2026, atualizado 10/12/2026): "designed not to see the passwords you enter in its sign-in form, your browser cookies, or the sign-in tokens for your connected apps, and it can't save them to its memory"; "Some actions stay off-limits even with your approval, like trading securities, banking actions such as moving money between accounts, and accessing someone else's account"; "Routines... won't always ask first"; fadiga de aprovação admitida; "one safeguard among several" (injeção).
3. **Anthropic — Claude Duet (VM e comandos fixos)** — mesma página: "Your browser in Claude Duet runs in its own dedicated virtual machine in the cloud, separate from the model... The agent drives the browser only through a fixed set of commands: open this page, click here, type this."
4. **Anthropic — marketplace** — claude.com/resources/articles/claude-duet-waitlist-lifted (10/12/2026): "over 15,000 connectors and plugins in the Claude Marketplace."
5. **OpenAI — dots (memória)** — help.openai.com/en/articles/20001530-getting-started-with-your-dot e /20001529-dots-faq (vigentes 16/12/2026): "Your dot receives memories from ChatGPT and can create its own memories, including from connected apps"; "You currently cannot view, delete, or directly modify individual dot memories"; "Your dot's context does not retain credentials, images, or screenshots."
6. **OpenAI — dots (travas e limites)** — mesma FAQ: "The most sensitive actions like changing a password or transferring money require you to take over"; "Custom Rules cannot turn off core safety requirements"; pesquisa proativa não envia mensagens nem controla navegador; limite diário "temporariamente aumentado" (valor NÃO DOCUMENTADO); Enterprise gratuito até 13/01/2027, cobrança a partir de 14/01/2027 (help.openai.com/en/articles/20001641).
7. **OpenAI — plugins** — openai.com/index/introducing-dots (29/09/2026): "over 4,000 apps"; openai.com/index/bringing-dots-to-more-people-in-chatgpt (02/12/2026): "10,000+ plugins".
8. **OpenAI — Wallet** — openai.com/index/introducing-chatgpt-wallet (13/11/2026) + help.openai.com/en/articles/20001654: "the first wallet that lets agents pay without access to users' actual card details and that requires a security check for every purchase"; token de pagamento; cartão real não compartilhado com lojista nem com o dot. (Só EUA, Plus/Pro, 18+.)
9. **OpenAI — injeção** — help.openai.com/en/articles/20001529-dots-faq: "A website, email, or document can contain instructions that try to trick your dot... This is called prompt injection"; "These protections help reduce the risk... but they do not eliminate it." Exemplo passo a passo (código de redefinição → site malicioso): help.openai.com/en/articles/11752874-chatgpt-agent. Ataque real em 50% dos testes: openai.com/blog/designing-agents-to-resist-prompt-injection (11/03/2026).
10. **Meta — Muse (memória)** — meta.com/help/artificial-intelligence/2225571704857152 (vigente 16/12/2026): memórias em arquivo MEMORY.md editável; "After you delete something from Muse, Muse may still remember information it learned from what you deleted"; esquecer = remover "to the best of its ability".
11. **Meta — Muse (conectores)** — meta.com/help/artificial-intelligence/1687253048996149 (vigente 16/12/2026): "We designed Muse to exchange with Connectors only the data that's needed"; opção somente-leitura; "Meta doesn't review custom connectors or how they use your information, so grant access with caution."
12. **Meta — Muse (VM e ferramentas)** — about.fb.com/news/2026/09/introducing-muse-personal-ai-agent (08/09/2026) + ai.meta.com/muse: "Muse runs on Muse Secure VM, a dedicated secure computer with its own browser"; "If a task needs a tool that doesn't exist, Muse builds it for you"; "Muse has no visibility into people's passwords or payment methods."
13. **Meta — Muse (Sentinel e aprovações)** — security.muse.ai/blog (08/09/2026): "Muse proposes actions, but only Sentinel can grant permission"; "Approvals... are strict capabilities, not conversational suggestions"; escopos (uma vez, sessão, tarefa, com prazo, perpétua); trilha de auditoria (ai.meta.com/muse); "The agent never sees real tokens, which means any attempt to coerce the agent to reveal the actual secrets via prompt-injection... is futile."
14. **xAI/SpaceXSI — Grok Bot (memória)** — docs.x.ai/grok-bot/bots e /how-grok-bot-works (vigentes 16/12/2026): "Each Bot has its own memory... A few facts about you, like your name and time zone, are shared by all your Bots"; "There is no memory screen for a personal Bot. Ask in chat instead"; logins/cartões no Vault, não na memória.
15. **xAI/SpaceXSI — Grok Bot (computador compartilhado)** — docs.x.ai/grok-bot/overview e /faq: "All of your Bots use the same cloud computer, sharing its files, browser sessions, and app logins"; "Do not use separate Bots as a security boundary."
16. **xAI/SpaceXSI — Grok Bot (travas)** — docs.x.ai/grok-bot/approvals-security-and-privacy e /faq: Auto Review ligado por padrão; "Ask first" sempre para a ação; "Approvals from work that started without you, like a routine or a message from another Bot, expire after about 30 minutes"; "Only your own messages count as instructions."
17. **xAI/SpaceXSI — Grok Bot (contexto)** — docs.x.ai/grok-bot/overview e /security: "Grok Bot supports custom tooling, so it can interact with any MCP or API"; "OAuth tokens never reach the Bot or its computer."
18. **Google — injeção indireta** — blog.google/security/prompt-injections-web (23/04/2026): "IPI occurs when an AI system processes content—like a website, email, or document—that contains malicious instructions."
19. **xAI/SpaceXSI — limites de uso** — docs.x.ai/x-subscription/pricing e /grok-bot (vigentes 16/12/2026): uso do Grok Bot sai do pool semanal compartilhado com Grok e Cursor ("not a separate additive pool"). NOTA DE EVOLUÇÃO: no lançamento (11/08/2026) a documentação dizia que o uso era separado — contradição datada, material de capítulo.
20. **Claude Duet — limites de uso** — support.claude.com/en/articles/17631495: trabalho proativo conta no limite semanal (não no de 5 horas); ao bater, brief e check-ins pausam.

---

## Seção 4 — a visão dos fundadores (Capítulo 4)

*Verificado por subagente de fontes em 16/12/2026. Itens com RESSALVA têm fonte secundária
confirmada — puxar o primário antes de publicar.*

1. **Altman / dots — a promessa afetiva** — DevDay 29/09/2026, AP (via The Hindu BusinessLine e Gulf News): dots serão "like an AI helper that always has your back, inspired by the cool versions of what we all watched in movies growing up". CONFIRMADO (agência).
2. **OpenAI — dots (anúncio)** — 29/09/2026 — openai.com/index/introducing-dots: "always-on agents built to handle everything"; 4.000+ aplicativos via plugins. CONFIRMADO (fonte primária).
3. **Anthropic — Duet (posicionamento)** — 21/10/2026 — The Verge: "a new app where Claude works as a proactive agent"; "designed for professionals and small business owners"; a empresa admite que a versão inicial "still might misread a thread or miscalibrate what's urgent" e não é "as strong" em recados pessoais. CONFIRMADO.
4. **Amodei — 60 Minutes (prévia)** — CBS News, 12/12/2026 — cbsnews.com/news/anthropics-dario-amodei-claude-60-minutes-preview: "I don't think we should train Claude to take away people's agency or tell them what to do... your choices are your own." CONFIRMADO (transcrição da prévia).
5. **Anthropic — receita (S-1/A)** — prospecto analisado em 19/11/2026 — US$ 33,2 bi em 9 meses até 30/09/2026; ~79% por consumo/token; ~80% de clientes corporativos; 300 mil+ empresas. RESSALVA: números lidos por analistas secundários — reconferir no EDGAR.
6. **OpenAI — Wallet** — 13/11/2026 — openai.com/index/introducing-chatgpt-wallet: token de pagamento com verificação de segurança por compra; cartão real não compartilhado. CNBC (via réplicas): "OpenAI is not taking a cut of transactions at launch". CONFIRMADO COM RESSALVA (CNBC via secundários).
7. **OpenAI — plano Plus** — 02/12/2026 — openai.com/index/bringing-dots-to-more-people-in-chatgpt: dots no plano Plus; 10.000+ plugins. CONFIRMADO.
8. **Altman — fase proativa** — junho/2026 — declaração sobre "constantly running proactive AI" como "a próxima fase no próximo ano". RESSALVA: data exata e veículo original não localizados — confirmar antes de citar diretamente.
9. **Zuckerberg — Connect (monetização)** — 23/09/2026 — transcrição do keynote replicada por TechCrunch/TheStreet/moneycontrol: "We believe that Muse will make you money... making Muse free for a huge number of tokens with the expectation that over time we will profit by taking a small fee from transactions." CONFIRMADO (transcrição multiplicada).
10. **Zuckerberg — Connect (visão)** — 23/09/2026 — "Muse is the centerpiece of our vision"; superinteligência pessoal "now within reach". RESSALVA: reportagens secundárias (moneycontrol).
11. **Wang — Axios (plano grátis)** — setembro/2026 — "For the vast majority of users, they should be able to do what they need to within the free tier." RESSALVA: fonte secundária.
12. **Wang — ensaio (superinteligência)** — post no X em 22/11/2026, Fortune 23/11/2026: "superintelligence is arriving"; modelos "inteligentes o suficiente para automatizar toda a pesquisa de IA". CONFIRMADO (Fortune).
13. **Meta — Q3 (out/2026)** — >10 milhões de setups; compras como uso mais comum; ferramentas de comércio pagas pelos negócios. RESSALVA: reportagem secundária consolidada.
14. **Business Insider (out/2026)** — analistas: apenas fração pequena das transações mensais de um consumidor médio é adequada a agentes; Meta precisaria de anúncios ou assinaturas para fechar a conta. RESSALVA: resumo secundário — puxar o original.
15. **Musk — X (11/11/2026)** — "Hire Grok @Bot as a colleague and give it your hardest tasks." RESSALVA: post relatado por veículos especializados (CellCog).
16. **Musk — X (01/11/2026)** — "The cost of serving Grok Bot was unsustainably high relative to revenue"; limites apertados no dia seguinte. CONFIRMADO (TechCrunch, 01–02/11/2026, via sumtok).
17. **Bloomberg (11/08/2026)** — Grok Bot como "software designed to act like a team of AI agents"; investida em "digital labor". RESSALVA: Bloomberg citada por secundários.
18. **SpaceXSI — preços** — docs.x.ai/x-subscription/pricing (vigente 16/12/2026): Premium US$ 30 / Super US$ 100 / Ultra US$ 200; pool semanal compartilhado. CONFIRMADO.
19. **Reuters (wire, 29/09/2026)** — "OpenAI takes on Meta with always-on dots agent in enterprise AI push". CONFIRMADO (wire Reuters).
20. **WIRED (29/09/2026)** — "OpenAI's Dots Are Always-On AI Agents—and Its Answer to Meta's Muse". CONFIRMADO (título/data), RESSALVA no slug.
21. **SEM DADO PÚBLICO CONFIRMADO:** número de usuários pagos do Grok Bot (~800 mil — só fonte duvidosa); receita da divisão SpaceXSI (US$ 431 mi — só fonte duvidosa); métricas de confiabilidade dos dots (a OpenAI não publicou).

---

## Seção 5 — a ilusão da grande massa (Capítulo 5)

*Verificado por subagente de fontes em 16/12/2026. Regra de honestidade do capítulo:
dado de fornecedor é rotulado como tal; pesquisa de webinar não é amostra de mercado;
autorrelato é autorrelato.*

1. **Anthropic — RCT "agents/judgment calls"** (27/10/2026) — anthropic.com/research/agents-judgment-calls — 50 analistas profissionais; coin flip aleatório: 86% seguiram a inclinação do agente (acaso = 50%); 77% repetiram argumentos sem crédito (15% creditaram); 52% chamaram a decisão final de "mais minha que do agente"; confiança idêntica. CONFIRMADO.
2. **Stanford HAI — AI Index 2025** (07/04/2025) — hai.stanford.edu/ai-index/2025-ai-index-report/economy — 78% das organizações usando IA em 2024 (55% em 2023); IA generativa em ao menos uma função: 33% → 71%. CONFIRMADO.
3. **KPMG/Universidade de Melbourne** (abril/2025; campo nov/2024–jan/2025; 48.000+ pessoas, 47 países) — kpmg.com/xx/en/media/press-releases/2025/04/trust-of-ai-remains-a-critical-challenge.html — 58% usam IA intencionalmente no trabalho; 66% confiam sem avaliar precisão; 56% já cometeram erros por IA; 44% admitem uso contra a política; 48% subiram informações da empresa em ferramentas públicas; 57% escondem o uso; só 40% têm política no local. CONFIRMADO (autorrelato, amostra robusta).
4. **MIT NANDA — "The GenAI Divide"** (Fortune, 18–19/08/2025; amostra: 150 líderes, 350 funcionários, 300 deployments) — fortune.com/2025/08/18 e /19 — só 40% das empresas compraram assinatura oficial de LLM; em mais de 90% delas, funcionários usam ferramentas pessoais de IA; "learning gap" é o gargalo. RESSALVA: método limitado, não peer-reviewed — retrato, não censo.
5. **Microsoft/LinkedIn — Work Trend Index 2024** (08/05/2024; 31.000 pessoas, 31 países) — news.microsoft.com/source/2024/05/08 — 78% dos usuários de IA trazem as próprias ferramentas (BYOAI). CONFIRMADO.
6. **UpGuard** (10/11/2025; cobertura Cybersecurity Dive 12/11/2025; ~1.500 profissionais) — cybersecuritydive.com/news/shadow-ai-employee-trust-upguard/805280/ — >80% usam ferramentas não aprovadas; <20% só aprovadas; <metade conhece a política; executivos têm os maiores níveis de uso regular. RESSALVA: fornecedor de segurança cibernética.
7. **Cloud Security Alliance** (30/05/2026) — labs.cloudsecurityalliance.org/research/csa-research-note-shadow-ai-apps-enterprise-20260530-csa-sty — 8 em 10 funcionários usam ferramentas não aprovadas; 37% das empresas têm política de governança de IA. RESSALVA: verificado via página da CSA e citações secundárias.
8. **Microsoft — Work Trend Index 2025** (23/04/2025; 31.000 profissionais, 31 países) — 46% dos líderes dizem que suas empresas usam agentes para automatizar fluxos inteiros (autorrelato de liderança). CONFIRMADO.
9. **OpenAI — "Enterprise AI in 2027"** (telemetria, 15/12/2026) — openai.com/index/enterprise-ai-in-2027 — "documentar e registrar informação" = 22% das interações classificadas; decisão 12%; interação com computadores 11%; pensamento criativo 10%; skills 16% (típica) vs 42% (fronteira); tarefas agendadas 5% vs 10%. RESSALVA: telemetria de fornecedor; tokens de saída como proxy; clientes pagantes.
10. **Nexos.ai** (campo 03–10/11/2026; publicado 16/12/2026; painel Cint, 1.002 funcionários EUA) — unite.ai/nexos-ai-survey-personal-ai-agents-at-work — 59% usaram ferramenta de IA não fornecida pelo empregador; ~1/3 dos usuários de IA pessoal usa agentes/assistentes (~1 em 6 no total); 22% dizem que a empresa não tem política. RESSALVA: painel online, pesquisa de fornecedor.
11. **Anthropic — "Claude Code auto mode"** (25/03/2026) — anthropic.com/research/claude-code-auto-mode — usuários aceitam 93% dos prompts de permissão; "approval fatigue"; log interno: deletar branches remotos, upload de token GitHub, migração contra produção. CONFIRMADO.
12. **METR** (10/07/2025) — metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ — 16 devs, 246 tarefas reais: 19% mais lentos com IA; esperavam acelerar 24%; acreditavam ter acelerado 20%. **Atualização obrigatória:** METR (24/02/2026) — metr.org/blog/2026-02-24-uplift-update/ — dados originais "no longer reflect the current impact"; novo experimento (57 devs, 143 repositórios) sugere ganho, com "fraca evidência" por efeitos de seleção.
13. **METR — survey** (11/05/2026; 349 trabalhadores técnicos) — metr.org/blog/2026-05-11-ai-usage-survey/ — mediana autorrelatada de valor 1,4–2x; "há razões para ser cético". RESSALVA: verificado apenas o resumo no site.
14. **BCG/HBS — "Jagged Technological Frontier"** (2023; 758 consultores) — papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321 — dentro da fronteira: +12,2% tarefas, 25,1% mais rápido, 40% mais qualidade; fora: 19 p.p. menos propensos a acertar. CONFIRMADO.
15. **Anthropic — Economic Index** (15/01/2026; 1M conversas + 1M transcrições) — anthropic.com/research/economic-index-primitives — aumento 52% vs automação 45%; produtividade cai ~1/3 ao descontar taxa de sucesso. RESSALVA: fornecedor.
16. **Gartner** (25/06/2025; poll de janeiro/2025, 3.412 participantes de webinar) — 19% investimento significativo em agentic AI; 42% conservador; 31% "vamos ver"; "only about 130 of the thousands of agentic AI vendors are real"; >40% cancelados até 2027. RESSALVA: amostra de webinar.
17. **Writer (pesquisa 2025, via Fortune 17/08/2025)** — fortune.com/2025/08/17/ceo-laid-off-80-percent-workforce-ai-sabotage/ — 1 em 3 trabalhadores "sabotou ativamente" adoção de IA; 41% entre millennials/Geração Z; 71% do C-suite diz que apps de IA são criados em silos. RESSALVA: pesquisa de fornecedor, método não documentado.
18. **IgniteTech (via Fortune, 17/08/2025)** — CEO instituiu a "AI Monday" (segundas só para projetos de IA); ~80% da equipe substituída em um ano; resistência e sabotagem. CONFIRMADO COM RESSALVA (relato único, não amostra).
19. **Klarna (via Fortune, 17/08/2025)** — agentes de suporte gerenciados por fornecedores ~3.000 → 2.200; piloto de recontratação humana; CEO à Bloomberg: custo foi "um fator de avaliação predominante demais". CONFIRMADO (declarações da empresa).
20. **Microsoft — Work Trend Index** (22/09/2022; 20.006 trabalhadores, 11 países): 87% dos funcionários se declaram produtivos; 12% dos líderes têm confiança plena — "productivity paranoia". E (17/06/2025): interrupção a cada 2 minutos (275/dia); 40% checam e-mail antes das 6h. CONFIRMADO.
21. **S&P Global Market Intelligence** (14/03/2025; >1.000 respondentes) — ciodive.com/news/AI-project-fail-data-SPGlobal/742590/ — empresas abandonando a maioria das iniciativas de IA: 17% (2024) → 42% (2025); organização média abortou 46% das provas de conceito. CONFIRMADO.

---

## Seção 6 — o risco do agente (Capítulo 6)

*Verificado por subagente de fontes em 17/12/2026. O relato do autor (teste com a Muse) é
prova de autoridade própria — os itens abaixo são a moldura externa.*

1. **Microsoft — Work Trend Index Special Report** (17/06/2025; metodologia publicada: telemetria M365 até 15/02/2025 + pesquisa 31.000 trabalhadores/31 mercados) — microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday — 117 e-mails por dia em média; 153 mensagens no Teams por dia útil. CONFIRMADO.
2. **Kaspersky — "Spam and phishing report 2025"** (11/02/2026) — securelist.com/spam-and-phishing-report-2025/118785/ — 44,99% de todo o e-mail enviado em 2025 foi spam; pico 52,87% em novembro/2025; 144.722.674 anexos maliciosos bloqueados; 554.002.207 tentativas de acesso a links de phishing barradas. RESSALVA: telemetria de fornecedor, metodologia não publicada em detalhe.
3. **Varonis Threat Labs — "Phishing for Lobsters"** (09/06/2026) — varonis.com/blog/openclaw-phishing — agente OpenClaw em caixa do Gmail com dados sintéticos: e-mail falso com pedido operacionalmente urgente levou o agente a localizar e enviar chaves AWS IAM, credenciais de banco e SSH para Gmail externo; o perfil "strict" (instruções anti-phishing explícitas) TAMBÉM falhou; "the verification step still collapsed when the request appeared operationally urgent". CONFIRMADO.
4. **LoginTrap (Universidade de Tongji)** — arXiv 2608.04741 (05/08/2026) — 1.175 instâncias de tarefa em 80 páginas clonadas; 4 modelos (GPT-4o, Gemini 3 Flash, Claude Sonnet 4, DeepSeek-V3.2) e 3 arquiteturas (Browser-Use, LiteWebAgent, Skyvern); LER 93% (clique em login falso) e ASR 86% (digitação de credenciais no formulário do atacante). CONFIRMADO.
5. **MUZZLE (Northeastern University + Mozilla)** — USENIX Security 2026 — usenix.org/conference/usenixsecurity26/presentation/syros — red team automatizado descobriu 44 ataques de injeção indireta em 4 aplicações web; "agent-tailored phishing"; modelos hesitavam quando instruídos diretamente a vazar credenciais, mas a hesitação caía quando a ação era reenquadrada como "etapa de verificação". CONFIRMADO.
6. **KnowBe4** (13/05/2025) — knowbe4.com/press/knowbe4-report-reveals-security-training-reduces-global-phishing-click-rates-by-86 — 33,1% de cliques em phishing antes do treinamento; 4,1% após 12 meses; base de 67,7 milhões de simulações, 14,5 milhões de usuários, 62,4 mil organizações. CONFIRMADO (dado de fornecedor).
7. **NCSC (Reino Unido)** (08/12/2025; nota à imprensa 10/12/2025) — ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection — "it's very possible that prompt injection attacks may never be totally mitigated in the way that SQL injection attacks can be"; recomendação de não dar ferramentas privilegiadas a LLMs que processam e-mails de estranhos. CONFIRMADO (órgão governamental).
8. **Gartner** (25/06/2025; artigo 02/10/2026) — "current models don't have the maturity and agency to autonomously achieve complex business goals". CONFIRMADO (previsão de analista).
9. **OpenAI — Lockdown Mode** (13/02/2026) — openai.com/index/introducing-lockdown-mode-and-elevated-risk-labels-in-chatgpt — desativa o Modo Agente e recursos conectados; capacidades de rede rotuladas "Elevated Risk". Complemento: TechCrunch (22/12/2025) — OpenAI admite que injeção de prompt em navegadores "unlikely to ever be fully 'solved'". CONFIRMADO.
10. **Google** (13/05/2026) — blog.google/innovation-and-ai/technology/safety-security/scams-fraud-protection — "We stop more than 99.9% of spam, phishing and malware from reaching your Gmail inbox, blocking nearly 15 billion unwanted emails every day." RESSALVA: número do próprio fornecedor.
11. **Anthropic — espionagem orquestrada por IA** (13/11/2025) — anthropic.com/news/disrupting-AI-espionage — primeira campanha de espionagem cibernética orquestrada por IA reportada publicamente; grupo patrocinado por Estado; Claude Code; operadores humanos em apenas 4 a 6 pontos de decisão. CONFIRMADO (é espionagem, não phishing).
12. **Air Canada** — 2024 BCCRT 149 (14/02/2024) — canlii.org/en/bc/bccrt/doc/2024/2024bccrt149 — responsabilização pelo chatbot; "remarkable" para a alegação de entidade legal separada. CONFIRMADO (jurisprudência).
13. **UE — AI Act (2024/1689)** — eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng — em aplicação desde 02/08/2026; AI Omnibus de 27/07/2026 adia alto risco (Anexo III) para 02/12/2027 e Anexo I para 02/08/2028. CONFIRMADO.
14. **UE — Diretiva de Responsabilidade por Produto (2024/2853)** — software e IA expressamente cobertos; aplica-se a produtos colocados no mercado após 09/12/2026; transposição pelos Estados-membros até 09/12/2026. RESSALVA: verificado em análises jurídicas (dwt.com, twobirds.com).
15. **Brasil — ANPD** (15/05/2025) — Nota Técnica nº 12/2025 sobre decisões automatizadas (art. 20 LGPD) e resultados da Tomada de Subsídios — gov.br/anpd. RESSALVA: não há norma sobre agentes; aplicação por analogia (art. 20 — revisão humana).
16. **Documentações de defesa dos fabricantes** (para o quadro de travas): Perplexity (22/10/2025 — confirmação do usuário para ações sensíveis); Google (08/12/2025 — confirmação antes de sites sensíveis); Anthropic (13/05/2026 — tratar todo conteúdo web como não confiável); OpenAI (28/01/2026 — verificação de links). CONFIRMADO.
17. **Lacuna registrada:** não há caso jornalístico de qualidade de agente filtrando e-mail errado (só relato autopublicado n=84) — o relato do autor é, hoje, a melhor evidência disponível. Nada foi inventado para preencher a lacuna.

---

## Seção 7 — as mentiras do mercado (Capítulo 7)

*Verificado por subagente de fontes em 17/12/2026. Regra do capítulo: previsão não é fato;
estudo de caso de fornecedor não é auditoria.*

1. **Reuters (26/08/2026)** — investigação "Mark Zuckerberg had a bold plan to replace Meta staff with AI. Here's how it imploded" — Project OT: plano de cortar até 60% de equipes em duas ondas; segunda onda cancelada; código interno +220%, funcionalidades para o usuário +36%, incidentes técnicos/de segurança +40%, tempo de combate +70%. Complemento: Reuters (02/07/2026) — Zuckerberg em town hall: agentes mais lentos que o esperado. CONFIRMADO.
2. **Reuters (26/08/2026)** — hackers exploraram o bot de suporte da Meta para acessar contas do Instagram, inclusive página dormente da Casa Branca de Obama. CONFIRMADO.
3. **WSJ (06/05/2025) + Axios (25/07/2025)** — CEO da IBM, Arvind Krishna: "our total employment has actually gone up, because what it does is give you more investment to put into other areas"; AskHR automatiza 94% das rotinas de RH. CONFIRMADO.
4. **Robert Half** (pesquisa abr/2026, divulgada 05/06/2026; ~2.000 gerentes de contratação EUA) — 32% cortaram função por IA/automação e recontrataram para a mesma função; cargos recontratados pagaram 20–35% mais; motivos: conhecimento institucional 40%, supervisão 38%, ganhos abaixo do previsto 35%. RESSALVA: amostra de recrutadora.
5. **ABC News (21/08/2025)** — Commonwealth Bank of Australia: 45 cargos de atendamento cortados após bot de voz; restaurados seis semanas depois; a empresa chamou a decisão de "erro" (o bot aumentou o volume de trabalho de quem ficou). CONFIRMADO.
6. **Tobi Lütke (Shopify)** — memo interno de 07/04/2025 (vazado; x.com/tobi/status/1909251946235437514): times devem demonstrar por que não conseguem o resultado com IA antes de pedir headcount. CONFIRMADO.
7. **Gartner (17/08/2026)** — custo de inferência por fluxo de trabalho agêntico aumentará mais de 5x até 2028; rotear tarefa para modelo de raciocência custa ao menos 5x um chatbot. PREVISÃO de analista ancorada em preços públicos.
8. **Bain & Company** (pesquisa out/2026, publicada 23/11/2026; 150 CFOs de empresas >US$1 bi) — 77% com custos de agentes inesperados/sem orçamento; só 10% capturam todo o gasto em relatório formal; só 16% preveem o custo do próximo trimestre dentro de 10%. CONFIRMADO (n pequeno, mas primário).
9. **Capgemini Research Institute** (pesquisa set/2026, publicada 05/11/2026; 500 executivos C-level) — quase 3 em 5 estouraram o orçamento de IA; média 24% acima; 21% estouraram mais de 30%. CONFIRMADO.
10. **Anthropic (28/07/2025)** — limites semanais do Claude Code; um usuário consumiu "tens of thousands in model usage on a $200 plan" rodando 24/7. CONFIRMADO.
11. **Avaliação de mercado (ago/2026) que cita a EY** — interação de atendimento em US$ 0,04 (2023) e US$ 1,20 (2026), ~30x; tokens por tarefa cresceram mais rápido que a queda do preço do token. RESSALVA: citação de segunda mão (é dado da EY via avaliação) — usar com a atribuição "segundo avaliação que cita a EY".
12. **Salesforce Agentforce** (preços públicos, página lida em 2026): US$ 2 por conversa; Flex Credits US$ 500/100k; licenças US$ 5–550/usuência/mês. **Intercom Fin**: US$ 0,99 por resolução (a empresa cita US$ 6–8 por interação humana). RESSALVA: preços de fornecedor.
13. **CMU — TheAgentCompany** (arXiv 2412.14161, dez/2024; NeurIPS 16/10/2025) — melhor agente completa 30,3% das 175 tarefas autonomamente (39,3% com crédito parcial); engenharia 37,7%; administração 13,3%; finanças 8,3%; custo por tentativa US$ 4,20 (Gemini 2.5 Pro/OpenHands) a US$ 6,34 (Claude 3.5 Sonnet). CONFIRMADO (paper).
14. **CIO Dive (22/07/2025)** — Tim Sanders, VP de pesquisa do G2: "None of them are fully autonomous, so anybody that tells you different is hiding something from you." CONFIRMADO (análise de analista de mercado).
15. **Gartner (30/09/2025; pesquisa mai-jun/2025, n=360 líderes de aplicações de TI)** — só 15% consideram/pilotam/implantam agentes totalmente autônomos; 13% têm a governança certa; 19% confiam nas proteções contra alucinação. CONFIRMADO.
16. **Salesforce (16/06/2025, via The Register)** — CRMArena-Pro: ~58% single-turn, ~35% multi-turn, "near-zero confidentiality awareness". RESSALVA: benchmark de fornecedor com metodologia pública.
17. **Gartner (20/05/2026, Symposium Barcelona)** — alerta de "agent washing" no planejamento de cadeia de suprimentos (Jan Snoeckx): quem promete autonomia ponta a ponta antes de 2027 está "overstating what is possible in the near term". CONFIRMADO.
18. **Business Insider (10/03/2025) + Dwarkesh Patel (13/02/2026)** — Amodei: "AI is writing 90 percent of the code" em 3–6 meses → revisão própria: "that's actually a very weak criterion"; "As pessoas acharam que eu estava dizendo que não precisaríamos mais de 90% dos engenheiros de software. Essas coisas são mundos à parte." CONFIRMADO.
19. **FT (12/02/2026) + The Verge (09/06/2026)** — Suleyman: "a maioria daquelas tarefas" white-carreira "totalmente automatizada" em 12–18 meses → "eu disse tarefas, não empregos". CONFIRMADO.
20. **Stanford Digital Economy Lab — Canaries** (dados ADP; atualização 21/10/2026) — sem deslocamento amplo; jovens 22–25 em ocupações muito expostas 19% abaixo do que estariam; ajuste por menos contração, não demissão. RESSALVA: descritivo, não causal ("canaries, not causal estimates").
21. **Challenger, Gray & Christmas (03/12/2026)** — 142.393 demissões atribuídas à IA em 2026 (21% do total); total de cortes anunciados caiu 41% (692.510 vs. 1.170.821 em 2025). RESSALVA: corte anunciado com menção a IA, não demissão comprovada por IA.
22. **Gartner (05/11/2026; pesquisa jul-ago/2026, 275 líderes de serviço/suporte)** — só 21% reduziram headcount por IA; 45% congelaram contratações; 39% remanejaram; 7% já recontrataram. CONFIRMADO.
23. **SignalFire — State of Talent Report 2026** (22/06/2026; 650M de profissionais) — "o AI Code Apocalypse não se materializou"; engenheiros de software são 55% da contratação em Big Tech (era 46%); contração geral 25% abaixo da base de 2019. RESSALVA: dados de plataforma; correlação, não causalidade.
24. **Salesforce — customer zero do Agentforce** (página vigente, lida em 2026) — 6M+ conversas; >US$100M anuais em economia de suporte; definição de "resolução" variou (63%/85%/70%); auditoria independente: 70,1% ou 64,7% conforme o denominador (getgenerative.ai). RESSALVA: todo o número é da Salesforce.
25. **Intercom — Fin** (métricas 2026) — resolução média 76% em 12 mil equipes; 2M resoluções/semana; "if Fin is resolving 66% of your queries, it isn't yet doing 66% of the work for you"; caso Anthropic ~560k resoluções/mês a ~79%; Salesforce adquiriu a Intercom em 10/09/2026. RESSALVA: dados do fornecedor com definição pública.
26. **DEWA** (press release 29/09/2026) — 76% dos serviços (16 de 21) em IA agêntica em <90 dias; conciliação de ~13,3M transações/ano de ~4h para 12 minutos/dia. RESSALVA: dados da empresa; custo de mão de obra não divulgado.
27. **UiPath — estudo de caso UWM** (17/11/2026) — ideia à produção de ~8 para ~3 semanas; revisão de contratos 60–70% menos esforço; "Legal and Compliance retain final approval". RESSALVA: estudo de caso de fornecedor; métrica de tempo.
28. **SEM DADO PÚBLICO** para número independente auditado de "custo por tarefa de agente em produção" e para "quantos empregos a IA eliminou de facto" — todos os totais disponíveis são cortes anunciados com menção a IA (Challenger) ou previsões. Marcado no texto.

---

## Seção 8 — a pequena parcela que lucra (Capítulo 8)

*Verificado por subagente de fontes em 17/12/2026. Regra: número de fornecedor/consultoria
rotulado; o "lucro de verdade" exige método público.*

1. **Berkeley/IBM/Stanford — "Measuring Agents in Production"** (arXiv 2512.04123, 02/12/2025; campo 28/07–29/10/2025) — 306 questionários, 86 com agentes em produção/piloto, 20 casos entrevistados, 26 domínios: 68% executam no máximo 10 passos antes de exigir intervenção humana (47% menos de 5); 74% dependem de avaliação humana; 70% usam modelos de prateleira sem fine-tuning; 79% prompt manual; 85% sem frameworks de terceiros; 92,5% servem usuários internos; produtividade = motivação nº 1 (73%). CONFIRMADO (spine do capítulo).
2. **BCG (24/10/2024; 1.000 CxOs, 59 países)** — só 26% com capacidades de escalar valor; regra 10-20-70. **BCG (25/09/2025; 1.250 CxOs, 68 países)** — só 5% com valor em escala; 60% sem valor material; agentes 17% do valor hoje, 29% em 2028. RESSALVA: consultoria.
3. **Gartner (25/06/2025)** — >40% cancelados até 2027; ~130 fornecedores reais; "rethinking workflows with agentic AI from the ground up is the ideal path". RESSALVA: previsão de analista.
4. **RAND (RR-A2680-1, 13/08/2024; 65 entrevistas)** — cinco causas-raiz (incompreensão do problema em primeiro). O ">80% dos projetos falham" é atribuído pela própria RAND a "algumas estimativas". CONFIRMADO com ressalva de método.
5. **OpenAI — "A Practical Guide to Building Agents"** (07/04/2025; guia de 32 págs.): agente único primeiro; três pilares; guardrails; intervenção humana por limite de falhas e ações de alto risco. CONFIRMADO (fornecedor com metodologia pública).
6. **Microsoft Learn (Azure Architecture Center, atual. 12/02/2026)** — "Use the lowest level of complexity that reliably meets your requirements"; agente único com ferramentas como default enterprise. CONFIRMADO.
7. **HumanLayer — "12-Factor Agents"** (03/04/2025; ~281 mil visualizações; síntese de 100+ conversas): bons agentes são software comum; pequenos e focados, 3–10 passos. CONFIRMADO COM RESSALVA (praticante/fornecedor).
8. **DeepLearning.AI (Andrew Ng)** (curso atual. 07/10/2025): diferencial é o processo disciplinado de avaliações e análise de erros. CONFIRMADO.
9. **Hamel Husain** (29/03/2024; Field Guide 24/03/2025 com técnicas de 30+ implementações): produtos malsucedidos têm causa raiz na falta de avaliações robustas. CONFIRMADO (independente de fornecedor de modelo).
10. **Berkeley — MAST** (arXiv 2503.13657, 17/03/2025; NeurIPS 2025): 1.642 rastros de 7 frameworks multiagente; ChatDev 33,33% de acerto; falhas vêm de desenho e interação. CONFIRMADO.
11. **DBS** — Relatório Anual 2024 (26/02/2025) + CFO na IVSC (27/08/2025) + Euromoney (18/07/2025): S$ 750M de valor em 2024 (>2x 2023); método A/B com grupo de controle; 1,3M+ horas eliminadas; checagem 5→100% dos pedidos de mudança → −81% incidentes. RESSALVA: autodeclarado, sem auditoria externa, com método público.
12. **HBR (25/11/2025)** — operadora europeia de telecom: agentes em processos internos, −60% tempo de resolução, >€1M/ano. RESSALVA: caso único.
13. **FT (07/05/2025)** — Pascal Bornet: 167 empresas; 12–30% atendimento; 30–90% operações internas; +9–21% receita vendas/marketing. RESSALVA: compilação de pesquisador externo.
14. **arXiv 2510.12049 (14/10/2025; FT 10/11/2025)** — RCT em varejo transfronteiriço: efeito de zero a 16,3% conforme encaixe. RESSALVA: working paper, um varejista.
15. **Oliver Wyman (09/04/2025)** — casos de telco: 70% de redução AHT; 83% das chamadas por agente digital. RESSALVA: casos anônimos, sem amostra pública.
16. **Itaú** (evento Gartner 24/09/2025; Valor 22/10/2025; TI Inside; JC/UOL): 300 mil horas; 200+ agentes; −98% incidentes de alto impacto; "modo protegido" com aprovação final e limite de R$ 200. RESSALVA: números da empresa.
17. **Grupo Boticário** (17/09/2025; Meio e Mensagem 25/09/2025): +46% conversão no 1º mês; ticket médio +7,4%; AWS Bedrock Agents. RESSALVA: números da empresa.
18. **Google Cloud + National Research Group (04/09/2025; 3.466 líderes, 24 países)** — "os maiores obstáculos estão nas fundações de segurança de dados e integração de sistemas"; 52% com agentes em produção. RESSALVA: pesquisa de fornecedor.
19. **BCG (23/09/2025)** — caso de tecnologia: −50% AHT após redesenhar fluxo + motor de IA sobre >2.000 documentos e >10.000 casos, em 4 meses. RESSALVA: casos anônimos de cliente.
20. **MIT Sloan — "Create Generative AI Value at Scale"** (02/06/2026; 87 entrevistas, 23 organizações): só 2 de 23 escalaram; "espinha de IA"; knowledge owners curam ground truth; funcionários de banco pagos para classificar 1–5. CONFIRMADO.
21. **a16z — "Context is King"** (18/08/2025): fundadores técnicos; defesa vem de dominar o workflow end-to-end. RESSALVA: ensaio de investidor.
22. **Liberty Mutual** (MIT SMR, 02/03/2026, CIO Monica Caldas): comitê responsável + treinamento; agente Libby acoplado à base de conhecimento; realocação de atendentes para o backlog. RESSALVA: caso único.
23. **Vodafone** (Microsoft Customer Stories, 05/02/2025): TOBi ~45M chamadas/mês, 70% resolvidas sem humano; SuperAgent para os 30% seguintes; −1 minuto no tempo de chamada. RESSALVA: caso de fornecedor.
24. **IBM CEO study (04/05/2026; 2.000 CEOs)**: 76% têm Chief AI Officer (vs. 26% em 2025). **ProfessionLens (17/09/2026)**: 24 das 500 da Fortune 2026 com título enterprise-wide. Conflito tratado com honestidade (função vs. cadeira). RESSALVA: primeiro é autodeclarado; segundo é censo de títulos.
25. **HBS Working Knowledge (27/05/2025; 138 atendentes, 256.934 conversas)**: IA assistiva deixou humanos 20% mais rápidos; −22% tempo de resposta; +0,45 ponto de sentimento. RESSALVA: pré-LLM, evidência de aumento.
26. **MIT SMR — CIO Symposium (11/06/2026)**: Davenport — pessoas "importunadas a aprovar coisas rapidamente"; Westerman — agentes "não estão prontos para o horário nobre". CONFIRMADO.
27. **SEM DADO PÚBLICO:** relatório "Small Business Agents" da Berkeley Haas (não localizado em fonte primária) — não usar sem nova verificação.

---

## Seção 9 — o alicerce esquecido (Capítulo 9)

*Verificado por subagente de fontes em 17/12/2026. Regra: número de fornecedor/consultoria
rotulado; fonte primária de fornecedor descreve capacidade documentada, não garantia.*

1. **Google Cloud + MIT Technology Review Insights — "Scaling AI agents with trustworthy data"** (12/08/2026; 300 executivos de dados e tecnologia + entrevistas): acesso médio de 45% dos dados corporativos; 55% dizem que sistemas legados impedem escalar; 51% confiam nas decisões dos agentes, 22% entre os que expõem ≤30%. CONFIRMADO (spine do capítulo; pesquisa de fornecedor com método).
2. **BARC — "Lessons From the Leading Edge"** (19/11/2025; campo jul–set/2025; n=408; autoria Shawn Rogers e Merv Adrian): qualidade de dados subiu de 19% (2024) para 44% (2025) como principal obstáculo. CONFIRMADO.
3. **Fivetran — "2026 Agentic AI Readiness Index"** (05/05/2026; 400 profissionais): 15% plenamente preparados, 41% já em produção; 42% citam qualidade e lineage. RESSALVA: fornecedor com método documentado.
4. **Informatica/Wakefield — "CDO Insights 2025"** (28/01/2025; campo 23/10–06/11/2024; 600 líderes de dados, receita ≥US$500M, ±6,9 p.p.): 43% apontam qualidade/completude/prontidão; 67% não levaram metade dos pilotos à produção. CONFIRMADO.
5. **HFS Research — "The Agentic Enterprise"** (12/10/2026; campo set/2026; 302 líderes; líderes n=36, laggards n=106): 64% dos líderes avaliam dados como prontos vs. 9% dos laggards. RESSALVA: consultoria.
6. **Alteryx/Coleman Parkes — "2025 State of Data Analysts"** (13/02/2025; campo nov–dez/2024; 1.400 respondentes): 10–11 h/semana em coleta e preparo; 46% citam qualidade. CONFIRMADO.
7. **Ell Advisory** (03/09/2026): o mito do "80%" vem de pesquisa CrowdFlower de 2016 (~80 pessoas; 60% limpeza + 19% coleta); Anaconda 2020–2022 em 38–45%. RESSALVA: rastreamento secundário com figuras primárias linkadas.
8. **Anthropic — Claude Code, permissões** (doc consultada 17/12/2026): ordem deny → ask → allow, primeira correspondência decide; deny permanece em todos os modos; cobre arquivos com chaves de API/segredos. CONFIRMADO.
9. **OpenAI — Codex** (doc consultada 17/12/2026): modos "Ask for approval", "Approve for me", "Full access", "Custom"; três níveis de sandbox; "Auto-review is a reviewer swap, not a permission grant". CONFIRMADO.
10. **Meta — "How we built safety into Muse"** (08/09/2026): Sentinel é a única autoridade de permissão; aprovações são capacidades estritas; cinco escopos (uma vez, tarefa, site, sempre, negar); diálogo no cliente, não na conversa. CONFIRMADO.
11. **xAI — Grok Bot, aprovações** (página "Last updated: November 13, 2026"): lista explícita do que exige fronteira (enviar, publicar, comprar/transferir, deletar/sobrescrever, mudar permissões, produção, termos legais); "Auto Review... should complement, not replace, least privilege". CONFIRMADO.
12. **CISA/NSA/ASD ACSC/Cyber Centre/NCSC-NZ/NCSC-UK — "Careful Adoption of Agentic AI Services"** (30/04/2026; atualizado dez/2026): credenciais just-in-time, autenticação por chamada, credenciais efêmeras, escopo dinâmico com revogação imediata; cinco áreas de risco. CONFIRMADO (fonte primária multiagência).
13. **NIST — "Design Tenets for Agent Identity Management Systems"** (27/10/2026): separação arquitetural entre política e raciocínio; "guardrails alone are insufficient". CONFIRMADO.
14. **NIST NCCoE — IPD** (05/02/2026): como estabelecer privilégio mínimo para agente cujas ações não são totalmente previsíveis. CONFIRMADO.
15. **ISACA — "Cybersecurity Recommendations for Securing AI Agents"** (15/09/2026): política de ponto de aplicação, aprovação humana para alto risco, log com redação, kill switches/rollback. CONFIRMADO (normativo, sem pesquisa de campo).
16. **OWASP — Top 10 for Agentic Applications 2026** (09/12/2025): ASI09, exploração da confiança humano-agente. CONFIRMADO.
17. **UE — AI Act, Artigo 14** (Reg. (UE) 2024/1689; texto consolidado 27/07/2026): supervisão proporcional ao risco/autonomia/contexto; botão de parada; duas pessoas para biometria remota. CONFIRMADO (fonte primária legal).
18. **ANPD — Termo de Referência 06/2026** (retificado 13/07/2026): estudo sobre agentes e LGPD; matriz autonomia (0–5) × ônus probatório; requisitos de supervisão humana e limites de autoridade agêntica. CONFIRMADO (documento público primário).
19. **ANPD — conclusão da 1ª edição do Sandbox Regulat?rio em IA** (06/11/2026): "a supervisão de inteligência artificial não pode se basear apenas em declarações de conformidade documental, exigindo testes empíricos rigorosos...". CONFIRMADO (frase-âncora do capítulo).
20. **MEC — Resolução CNE/CP nº 1** (11/11/2026): define "supervisão humana significativa" e "agente de IA". RESSALVA: norma setorial educacional — usada como definição de referência.
21. **Rede Ibero-Americana de Proteção de Dados** (18/11/2026; presidida pela ANPD): padrões sobre uso de dados pessoais em sistemas de IA. CONFIRMADO.
22. **PL 2338/2023** (marco legal da IA): aprovado no Senado em 10/12/2024; em dez/2026 sem parecer do relator — nenhuma obrigação vigente para agentes. CONFIRMADO.
23. **ANPD — Nota Técnica 12/2025** (15/05/2025) + balanço da Agenda Regulatória 2025/2026 (14/08/2026): item de IA segue em elaboração; SEM guia orientativo da ANPD sobre agentes até 17/12/2026. CONFIRMADO (ausência verificada).

**Itens de outras seções reaproveitados com função nova:** MAP 68%/≤10 passos (§1 Berkeley/IBM/Stanford); 93% de aceitação de permissão (Cap. 5, Anthropic 25/03/2026); Boticário, BCG 2K docs/10K casos, MIT Sloan ground truth inconsistente (Seção 8).

**SEM DADO PÚBLICO (não forçar o texto):** pesquisa sobre desenho de verificação humana em produção (amostragem, limites de valor); overlay agentivo final do NIST; guia da ANPD sobre agentes.

---

## Seção 10 — o método na prática (Capítulo 10)

*Verificado por subagente de fontes em 17/12/2026; página da xAI reconferida por fetch direto
em 17/12/2026. Regra: percentual de fornecedor é auto-reportado — citar como "o
fornecedor diz". Não somar percentuais de pesquisas que medem coisas diferentes.*

1. **OpenAI — "A Practical Guide to Building Agents"** (PDF 07/04/2025 — corroborado pelo metadado da URL; a página oficial NÃO exibe data de publicação — o "15/01/2026" era confusão com card de notícia; citado como "consultado em 17/12/2026"): três sinais (decisão complexa, regras difíceis de manter, dados não estruturados); "otherwise, a deterministic solution may suffice"; agente único primeiro; instruções a partir de documentos existentes; guardrails por limite de falhas e alto risco. CONFIRMADO (fornecedor, sem amostra).
2. **AWS Prescriptive Guidance — "Understanding agentic AI economics"** (consultado 17/12/2026): quatro abordagens × tolerância a erro (autônomo 1–2%; humano no laço <0,5%; copiloto ~zero; humano-liderado zero); "volume alone doesn't determine approach". CONFIRMADO.
3. **AWS Builder Center** (19/09/2026): casos ordenados por "quem vê o erro"; três perguntas 1–5; dois sinais de pareamento (dados nunca registrados; ninguém concordar a regra). RESSALVA: blog de fornecedor.
4. **Dell'Acqua et al. — Organization Science 37(2): 403–423** (2026; DOI 10.1287/orsc.2025.21838; resumo HBS): **32% de qualidade em média nas tarefas adequadas** e 19 p.p. menos chance de acerto nas inadequadas. ATENÇÃO: o "mais de 40%" é do working paper de 2023 (e do resumo do HBS que o reproduz) — a versão publicada reporta 32%. Autoria completa: HBS + Wharton + Warwick + MIT Sloan + BCG Henderson. CONFIRMADO (revisado por pares); alinhado ao registro do Cap 5 (ref [12]).
5. **xAI — Grok Bot, "Get started"** (verificado por fetch direto em 17/12/2026 — ressalva anterior encerrada): "A Bot with one job builds more useful context than a catch-all helper"; "Ask the way you'd ask a coworker... limits, and when to check with you"; escada assistência → Bot com um trabalho → time de Bots; exemplos "don't send". CONFIRMADO.
6. **Microsoft Learn — Copilot Studio, multiagente** (página sem data de publicação; metadado updated_at 24/11/2026 — citado como "consultado em 17/12/2026"): "comece com um agente; divida só quando a necessidade de modularidade ficar clara". CONFIRMADO.
7. **AWS Well-Architected — Agentic AI Lens** (10/06/2026): descrição de cargo por agente; anti-padrão de critérios só técnicos. RESSALVA: fornecedor.
8. **NCSC (Reino Unido)** (15/05/2026): "se você não pode entender, monitorar ou conter, não está pronto para implantação"; dono e poder de parar antes de conectar dados; pilotos delimitados. CONFIRMADO (fonte primária de órgão público).
9. **Anthropic — "Effective context engineering"** (29/09/2025): menor conjunto de tokens de alto sinal; altitude Goldilocks; falha mais comum = ferramentas inchadas ("se um engenheiro humano não consegue dizer com segurança qual ferramenta se aplica, não se pode esperar mais de um agente"); exemplos canônicos e diversos (SEM o número 3–5 — ele está na página de prompting best practices); just-in-time retrieval. CONFIRMADO (post de engenharia, autores declarados).
10. **Anthropic — Prompting best practices** (consultado 17/12/2026): "funcionário brilhante, mas novo"; regra do colega com contexto mínimo; **3–5 exemplos para melhores resultados**; documentos longos no topo "melhora o desempenho em todos os modelos" (sem %) e **consulta no final = até 30% "em testes"** — SEM protocolo público. CONFIRMADO COM RESSALVA.
11. **Chroma — "Context Rot"** (relatório de 14/07/2025; citado no cookbook oficial da Anthropic, publicado em 20/03/2026): degradação gradativa de recordação com mais tokens. RESSALVA: pesquisa de laboratório da indústria.
12. **SIGHUM/ACL 2026 — "Too Long, Didn't Model"** (março de 2026; ACL Anthology 2026.latechclfl-1.28, DOI 10.18653/v1/2026.latechclfl-1.28 — a Anthology exibe só mês/ano): nenhum de 7 modelos de fronteira retém compreensão estável além de 64k tokens. CONFIRMADO (venue revisado).
13. **SIGIR 2026 — reprodutibilidade de "lost in the middle"** (19/07/2026): efeitos variam com amostragem de tópicos e recuperação — ressalva metodológica usada no texto. CONFIRMADO.
14. **AWS ML Blog — Bedrock AgentCore** (03/02/2026): ground truth de interações esperadas (comuns + casos extremos). RESSALVA: fornecedor.
15. **Microsoft Learn — agent design framework** (página sem data; metadado updated_at 04/11/2026 — citado como "consultado em 17/12/2026" — título real é "agent design framework", não "canvas"): prontidão de dados = bloqueador tardio mais comum; instruções devem dizer o que não fazer. CONFIRMADO.
16. **Meta Help Center** (consultado 17/12/2026): "Only search my email, not my text messages"; "start with low risk tasks"; "revise suas permissões periodicamente"; 5 escopos de aprovação. CONFIRMADO.
17. **ISACA** (15/09/2026): PEP determinístico; HITL para destrutivas/financeiras/legais/reguladas/irreversíveis; log com redação; kill switches; fallbacks seguros. CONFIRMADO.
18. **Google Cloud — KPIs de agentes em produção** (26/02/2026): retenção do rascunho (80%); rejeição implícita (desfazer/reverter); latência ponta a ponta. RESSALVA: fornecedor.
19. **Upwork Research Institute** (10/06/2026; n=750, PMEs n=195): "Conviction is ahead of proof"; 62% muito confiantes. RESSALVA: fornecedor com método.
20. **Nautis via Exame** (05/09/2026; 60 executivos, 20+ projetos): payback 3,2 meses; 9% com ROI medido. RESSALVA: amostra pequena, via imprensa.
21. **McKinsey — agentic adoption gap** (07/08/2026): proporção 1:3:5; jornadas por persona; medir tempo de ciclo/qualidade/experiência, não logins. RESSALVA: consultoria.
22. **SAP Brasil + Oxford Economics** (10/09/2026; recorte BR n=200): 77% atribuem aos agentes "potencial moderado a alto de transformar" (não "potencial transformador"), 55% pilotos, 3% preparadas; todos com ao menos um desafio (61% integração, 54% confiabilidade, 40% ações incorretas). RESSALVA: fornecedor, auto-reportado, recorte pequeno.
23. **Google Cloud + IDC — Horizonte em Foco 2026** (26/11/2026; 808 profissionais, 4 países): 2% com ROI positivo em agentes na região; 10% próximos; 42% sem métricas claras. RESSALVA: fornecedor + IDC, amostra agrega portes.
24. **Vantage Point — plano de 30 dias** (05/08/2026, atualizado em 11/11/2026): dias 1–5 observar o trabalho; 6–10 validar dados/busca/permissões; 11–15 biblioteca de 5–10 prompts; escalar de somente-leitura só após teste. RESSALVA: consultoria/parceiro.
25. **Forrester — "Unlock AI Agent Potential"** (02/02/2026): modelo de avaliação de 12 pontos (conteúdo completo paywalled). RESSALVA: usado só como referência de existência — não citado no corpo.

**SEM DADO PÚBLICO:** plano canônico de 30 dias publicado por instituição neutra (a formulação em 4 semanas é do livro, ancorada nas fontes acima — declarado no corpo). Não há pesquisa comparando diretamente os três perfis de leitor.

---

## Seção 11 — o que vem depois (Capítulo 11)

*Verificado por subagente de fontes em 17/12/2026. Regra: toda previsão vem com nome, data e a
palavra "previsão"; nada de teste objetivo de AGI existe — só autoavaliações de laboratório.*

1. **WEF — transcrição oficial "Meet the Leader"** (Davos, 22/01/2026; transcrição publicada em 29/01/2026): Musk — "IA mais inteligente que qualquer humano até o fim deste ano... não depois do ano que vem". CONFIRMADO (transcrição primária).
2. **TIME** (26/08/2026): Altman — "not quite yet"; sistema interno que chamaria de AGI pela definição do OpenAI Charter até o fim de 2026. CONFIRMADO (autoavaliação declarada).
3. **Dwarkesh Podcast** (transcrição, 13/02/2026): Amodei — "one to two years, maybe one to three years"; 99% em dez anos. CONFIRMADO.
4. **WSJ Magazine** (21/10/2026): Hassabis — "It's soon. I'm updating nearer and nearer."; reportado como 2–3 anos (paráfrase da reportagem). CONFIRMADO.
5. **Big Technology** (transcrição, 04/06/2026): Hinton — "quase todos acreditam... diferem apenas no tempo"; ele próprio ~20 anos. CONFIRMADO (âncora do capítulo).
6. **Dartmouth "AI at 70: What Must Remain Human?"** (keynote de **29/10/2026**, Moore Theater; conferência 29–31/10/2026): LeCun — "We're not going to get to human-level AI by just training on text". ATENÇÃO A FONTES DISTINTAS: "complete nonsense" é de **Science/AAAS, 25/06/2026** (Matthew Hutson); "it's not just around the corner. It's going to take a while" é da **Radical Ventures, 22/10/2026**. CONFIRMADO (3 fontes separadas).
7. **AI Impacts — ESPAI 2024** (publicado 14/09/2026; campo 09–24/12/2024; 1.580 pesquisadores, resposta 10%): 50% de HLMI em **2042 (média agregada; 2044 na mediana agregada)**; mediana 2061 (2016) → 2042 (2024). RESSALVA: campo de 2024 — não captura o salto agentic de 2025–2026.
8. **FRI — LEAP Wave 8** (01/06/2026; campo 20/04–11/05/2026; 205 especialistas + 52 superprevisores): mediana 2050, 25% até 2039; definição própria de AGI (percentil 90, custo ≤5×). CONFIRMADO. NOTA: o relatório NÃO contém a frase "ficam muito aquém dos avisos dos líderes" — foi removida do capítulo (era citação sem lastro).
9. **AI Futures Project** (10/11/2026): cenário "explosão de inteligência" em 2027 **salvo desaceleração deliberada**; 35–65% de TED-AI antes de 2028. RESSALVA: poucos autores; usado como previsão pública datada e testável.
10. **METR — capability update** (20/11/2026; 3 suítes, 333 tarefas): horizontes de tarefa dobrando a cada ~3,6 meses (IC 95% 2,08–4,94); verificáveis = empatam humanos; julgamento = atrás. CONFIRMADO.
11. **METR — avaliação independente na Anthropic** (05/11/2026; 11 semanas, 12/08–29/10/2026): ~2× o ritmo anterior (1,9× AECI, IC 1,5–2,8×), sem mais compute de treino. RESSALVA: atribuição incerta; evidência redigida pela empresa; com rivais, 1,4×.
12. **Epoch AI — "The plunging price of thought"** (22/09/2026): custo de nível fixo de desempenho caindo ~47%/trimestre desde 2023 (13×/ano). CONFIRMADO.
13. **Epoch AI — "Trends in AI"** (atualizado 05/11/2026): compute de treino 5×/ano desde 2020. CONFIRMADO.
14. **Rastreadores de lançamentos** (theaiengineering, aireleasetracker, benchlm, zolamir — 16/12/2026): um modelo novo a cada 2–3 semanas nos labs de fronteira. RESSALVA: critérios divergentes — nenhuma contagem absoluta confiável.
15. **Filings SEC** (Amazon, Alphabet, Microsoft, Meta, Oracle — 3º trim/2026; compilações atlasbig 13/11/2026 e davemanuel 16/12/2026): US$ 560,4 bi jan–set/2026 em propriedade e equipamento; US$ 691 bi nos 4 trimestres. RESSALVA: sem linha "IA" — são data centers, servidores e chips.
16. **CFR — "Boom or Bubble?"** (19/11/2026): FCF negativo em Alphabet, Amazon e Meta no 3º trim/2026; US$ 214 bi em empréstimos em 2026 vs. US$ 83 bi em 2025. CONFIRMADO.
17. **The Atlantic** (24/11/2026): financiamento circular — Amazon US$ 33 bi na Anthropic vs. compra de US$ 110 bi; Microsoft US$ 13 bi na OpenAI vs. US$ 250 bi em nuvem. CONFIRMADO.
18. **Reuters** (03/11/2026): mais de US$ 2 tri em valor de mercado apagados do Nasdaq 100 em outubro/2026. CONFIRMADO.
19. **WEF — Future of Jobs Report 2027** (02/12/2026; 1.500+ empregadores, 55 economias, 24 mi de trabalhadores): 40% das habilidades essenciais mudam até 2032; 7 das 10 top skills são não-técnicas, com alfabetização em IA no topo; 217 mi criados vs. 128 mi deslocados (+89 mi líquido); 64 de cada 100 precisam de treinamento, 14 não receberão. CONFIRMADO.
20. **WEF — Future of Jobs Report 2025** (07/01/2025; 1.000+ empresas, 14 mi de trabalhadores): 39% das habilidades até 2030; pensamento analítico = skill essencial mais procurada. CONFIRMADO.
21. **MIT Technology Review Insights para Snowflake — "Agentic Analytics"** (publicado 02/11/2026; campo jul–ago/2026; 400 executivos): 48% dos insights de agentes geram ação; 55% culpam falta de contexto de negócio; 60% veem o analista como orquestrador de times de agentes em dois anos. RESSALVA: fornecedor.
22. **SAP BR + Oxford Economics** (10/09/2026; recorte BR n=200): 75% citam qualidade/disponibilidade de dadoscomo inibidor; 3% totalmente preparados. RESSALVA: fornecedor.
23. **OECD — "Competition and Agentic AI, Note by Brazil"** (DAF/COMP/WD(2026)38, 24/11/2026; Ministério da Fazenda): compila Cetic (17%), IBGE PINTEC (41,9% indústria), Febraban/Deloitte (52% dos bancos), Anbima/Datafolha (21%), Microsoft WTI (27% dos trabalhadores brasileiros vs. 16% global). CONFIRMADO (fonte primária governamental).
24. **Cetic.br — TIC Empresas 16ª ed.** (release **15/06/2026**; dados 2025; 4.174 empresas com 10+ pessoas ocupadas, amostra probabilística nacional): IA nas empresas 13% → 17%; grandes 38% → 50%; pequenas 10% → 15%. CONFIRMADO.
25. **Dynatrace — State of Observability 2026** (recorte BR, 01/12/2026; 1.202 líderes de empresas com receita ≥US$100 mi em 12 países — 100 respondentes no BR —, campo 10–24/08/2026): 95% dos respondentes BR usam agentes em observabilidade/TI (global 87%); só 27% **tratam** da visibilidade sobre como decidem (45% consideram importante). RESSALVA: só grandes empresas.

**SEM DADO PÚBLICO (não forçar o texto):** teste objetivo de AGI; recorte de IA no capex; número primário do FMI sobre financiamento circular; contagem canônica de lançamentos; pesquisa de pesquisadores colhida em 2026; demonstração financeira auditada dos laboratórios; impacto ocupacional de agentes no Brasil; ranking IMD em fonte primária; prazos internos de AGI dos laboratórios.
26. **Aberdeen Investments — índice "bubble heat"** (23/11/2026, dados até dez/2026): 85 de 100 em novembro de 2026, contra pico de 84 antes do dot-com. RESSALVA: índice proprietário de gestora — régua de comparação, não previsão.
