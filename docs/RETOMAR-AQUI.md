# RETOMAR AQUI — Livro 4 "Desvendando os Agentes de IA"

> **Cânon ativo:** bios, anos de experiência, cargo e cronologia do autor são decididos em
> `Meus Projetos\03-Canon\BIO-CANONICA.md`. Mapa do ecossistema: `Meus Projetos\LEIA-ME.md`.
> Handoff criado em 16/12/2026 — Setup (Etapa 1) concluído; redação começando pelo Prefácio.

---

## 1. ONDE TUDO MORA

```
Projetos\Livros\04-Desvendando os Agentes de IA\
├─ livro-4\                     FONTES DO LIVRO (fonte da verdade)
│  ├─ texto\                    00-prefacio.md, 01..11, 12b-capitulo-bonus.md, 13-glossario.md, 14-sobre-o-autor.md
│  ├─ gerar_bookdata.py         markdown -> site-livro-4/src/data/bookData.ts
│  ├─ gerar_txt.py / gerar_md.py  exports LIVRO-4-TEXTO-COMPLETO
│  ├─ marcar.py / numerar.py    marcadores de glossário e numeração
│  ├─ termos.py / empresas.py   listas curadas (asteriscos e etiquetas)
│  ├─ medir_caps.py             palavras por capítulo
│  ├─ auditar_asteriscos.py     auditoria ("orfaos: 0")
│  ├─ publicar.py               PIPELINE COMPLETO
│  └─ DOCUMENTACAO.md           documentação técnica
├─ site-livro-4\                O SITE (Vite + React + TS, bundle único)
│  ├─ manuscrito/               espelho dos markdowns (versionado)
│  ├─ docs\                     dossiê, exports, ABRIR-O-LIVRO-4-AQUI.html
│  └─ public/hero-bg.jpeg       hero com os 4 personagens-cristal
├─ imagens\                     capa (capa-agentes-de-ia.jpeg) + hero (fonte)
├─ dossie-fontes-pesquisa.md    fontes verificadas (por capítulo)
├─ LIVRO-4-TEXTO-COMPLETO.md/.txt  export completo
├─ ABRIR-O-LIVRO-4-AQUI.html    livro inteiro num arquivo (duplo-clique)
└─ RETOMAR-AQUI.md              ESTE ARQUIVO
```

### Endereços

| O quê | Onde |
|---|---|
| Site (a publicar) | repo `greeneyester-maker/desvendando-agentes-de-ia` (GitHub Pages) |
| Capa/hero (fonte) | `C:\Users\Note HP\Downloads\agentes de ia (cristal).jpeg` e `… (cristal) hero.jpeg` (2.720×1.530) |
| Design sheet da paleta | imagem "Paleta de Cores do Site" do autor (16/12/2026) — Índigo & Cristal |

## 2. SETUP FEITO (16/12/2026)

- Estrutura espelhada do livro 2/3; site clonado de `site-livro-2` com:
  - paleta **Índigo & Cristal** aplicada em `src/index.css` (#1B264F / #2B5CB8 / #00B4D8 / #F8FAFC / #E2E8F0 / #1E293B);
  - hero = `agentes de ia (cristal) hero.jpeg`; badge e metadados do livro 4;
  - **áudio removido** (componentes apagados; voltam do livro 2 se o autor quiser);
  - `FIGURES_SOURCES` vazio (figuras entram por capítulo);
  - `package.json` renomeado; README próprio.
- Pipeline copiado e adaptado: `gerar_bookdata.py` (BASE, META, AUTOR_TEXT, specs sem
  "Aprenda Mais", sumário com "Seção Bônus", tolera capítulo ainda não escrito),
  `gerar_txt.py`, `gerar_md.py`, `medir_caps.py`, `auditar_asteriscos.py`, `publicar.py`.
- `termos.py` e `empresas.py` novos (seed inicial; `Meta` com marcação sensível a maiúsculas).
- `13-glossario.md` (9 verbetes) e `14-sobre-o-autor.md` (cânone) escritos.
- `dossie-fontes-pesquisa.md` criado com a verificação primária dos 4 agentes
  (Claude Duet, dots, Muse, Grok Bot — todos REAIS, com datas e URLs).
- `npm ci` rodado em `site-livro-4` (92 pacotes).
- **Pendente:** repo no GitHub ainda não existe (`gh` não instalido) — criar
  `greeneyester-maker/desvendando-agentes-de-ia` pelo navegador e push; card do
  volume 4 em `/livros` do portfólio (futura sessão).

## 3. FEITO NA REDACAO (16/12/2026)

- **Prefácio — ESCRITO E VALIDADO** (2.613 palavras de corpo, 0 asteriscos órfãos):
  correções da auditoria aplicadas (linha do tempo: 4 semanas Grok→Muse, 3 semanas
  Muse→dots; Claude Duet: planos Pro/Max/Ultra/Team e exclusões EEA/UK/CH; plugins e
  Wallet datados de 02/12/2026; SpaceXSI no lugar da xAI; função na SBD delimitada;
  typos e voz). bookData/exports/auditoria/build/print ok. Commits do site:
  setup + "Prefacio validado".
- **Capítulo 1 — ESCRITO E VALIDADO** (2.692 palavras de corpo, 0 órfãos, commit feito):
  "Do Chat ao Agente: A Linha do Tempo da Virada" — chat (ChatGPT 30/11/2022) →
  copiloto (GitHub Copilot 2021/2022, M365 Copilot 16/03/2023) → ferramentas
  (plugins 23/03/2023, Code Interpreter 06/07/2023) → agente (computer use 22/10/2024,
  Gemini 2.0 11/12/2024, definição da Anthropic 19/12/2024, Operator 23/01/2025,
  ChatGPT agent 17/07/2025, Agent Mode 29/09/2025) → corrida de 2026 → retratos
  McKinsey/Gartner → autoavaliação das 4 posições. Correções das auditorias:
  50 dias (computer use→Gemini 2.0), "três meses e meio", Operator como research
  preview, Agent Mode (Excel/Word, programa Frontier), URLs das referências,
  5 termos do glossário encaixados (IA Generativa, API, agente proativo, alucinação
  substantivada, Agente de IA capitalizado), typos e densidade. Glossário com 12
  verbetes; empresas com GitHub, McKinsey, Gartner.
- **Capítulo 2 — ESCRITO E VALIDADO** (2.697 palavras de corpo, 0 órfãos, commit feito):
  "O Hype de Uma Geração" — a promessa ("lidar com tudo", Zuckerberg, Wang, Musk com
  fonte primária), a conta da febre (Muse 2,5 MI downloads → >10 MI setups → Stripe),
  o vale (Replit, Klarna, Deloitte, Air Canada, Ars Technica, Bloomberg), a régua do
  Hype Cycle, os três preços escondidos (verificação, escopo, confiança) e os três
  filtros do anúncio honesto. Correções: datas (Fortune 23/11, The Information
  out/2025), citação Gartner fiel, gancho Reuters (testes internos da Muse),
  continuidade McKinsey 23%↔27%, "cinquenta"→"trinta anos", 22 referências completas,
  glossário +Hype, 8 empresas novas (Replit, Klarna, Deloitte, Air Canada, DoorDash,
  Stripe). Densidade trazida de 2.873 → 2.697 por trims cirúrgicos.
- **Dossiê:** Seção 1 (linha do tempo pré-2026, 13 fontes primárias) e Seção 2
  (o hype e os seus limites, 22 itens com ressalvas) registradas.
- **Capítulo 3 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.510 palavras de corpo, 0 órfãos,
  commit feito): "O Que Realmente é um Agente (Sem Jargão)" — anatomia em 4 peças
  (memória, contexto, ferramentas, autonomia) com a comparação dos 4 agentes em prosa,
  prompt injection, travas (proibido/take over/Sentinel/Auto Review), quadro da trajetória
  (escopo antes de acesso, SBD). Correções editoriais aplicadas (Musa→Muse, portês→português,
  sintaxes, toma de tabela→comparação, "dá título ao livro" corrigido, tokens glosados,
  take over glosado, LLM e Workflow encaixados). Novos verbetes: Prompt injection,
  Máquina virtual, Autonomia (16 no total). **Correções factuais aplicadas:** precisão da memória do Duet (histórico próprio + working notes), atribuição da citação de limites ao artigo de lançamento, terminologia do Wallet (token de pagamento, não "código de uso único"), "em maiúsculas" removido (manual escreve em caixa normal), workflow reescrito (rotinas existem e são permitidas), exclusão de memória dos dots precisa (arquivos sobrevivem), "estagiário de 2017"→"analista de 2017" (cânone), ref [14] trocada/renumerada, +2 refs (ai.meta.com/muse; support.claude.com 11817273), URLs canônicos (meta.com/help/superintelligence; openai.com/index). 15 refs, 0 órfãos, 2.568 palavras.
- **Capítulo 4 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.558 palavras,
  0 órfãos, refs [1]–[22]): "A Visão dos Fundadores" — as 4 apostas (controle/
  profissional da Anthropic, ecossistema da OpenAI, escala grátis + comércio da Meta,
  força de trabalho digital da SpaceXSI), cada uma com quem paga e o contraponto oficial.
  Correções factuais aplicadas: atribuição à Anthropic (frase do agente proativo),
  "misread a thread", 424B4/EDGAR (não existia S-1/A em 19/11), 80% é da RECEITA,
  cota do plano (não "limite diário"), paráfrase do Altman (jun/2026 via The Decoder),
  transcrições oficiais (keynote Meta + Q3), MoffettNathanson 11 de 47 pagamentos,
  sequência Musk invertida (reclamações primeiro), manchete Bloomberg, docs.grok.com,
  **cânone: "mais de dez anos" (não "vinte anos")**. Dossiê Seção 4 (21 itens).
- **Capítulo 5 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.700 palavras,
  0 órfãos, refs [1]–[22]): "A Ilusão da Grande Massa" — as 3 ilusões (adoção,
  supervisão, produtividade) + sistemas frágeis + peso do movimento. Correções factuais
  aplicadas: amostra real do MIT NANDA (300 iniciativas/52 organizações/153 líderes,
  não os 150/350 da Fortune), aspa da METR corrigida (nova medição é "evidência muito
  fraca"), Klarna temperado (3.000→2.300→2.200; 2 pessoas no piloto), 40% do e-mail
  (de quem está on-line às 6h), EI com "no Claude.ai", CSA com origem declarada,
  "estagiário da minha equipe" (cânone), App Store com veículo e prazo, 15% na ref [1],
  S&P encaixada no corpo. Dossiê Seção 5 (21 itens).
- **Capítulo 6 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.703 palavras,
  0 órfãos, refs [1]–[17]): "Quando o Agente Vira Risco (Meu Teste Real com a Muse)" —
  relato pessoal do autor (prova de autoridade) + moldura verificada. Correções factuais:
  Varonis (credenciais de banco de DADOS), LoginTrap (86% = dados sintéticos, não senhas
  guardadas), Google (spam+phishing+malware), Diretiva 2024/2853 (incidência a partir de
  09/12/2026, não "em vigor desde"), AI Act (plenamente aplicável em 02/08/2026),
  Gartner (citação do comunicado de 25/06/2025), refs novas: KnowBe4 [15], espionagem
  Anthropic [16], TechCrunch dez/2025 [17]; título real da Unit 42; nota de reuso do
  número da Google; número da Nota Técnica da ANPD. Correções editoriais:
  ancoragem reescrita (fim do replay do Prefácio — agora é "o episódio por dentro"),
  mecanismo da injeção indireta inserido, 5 caracteres corrompidos corrigidos (também
  varredura sistêmica: cap 1 "começando", cap 5 "cúpula"), protocolo de 5 travas,
  traduções AWS/SSH/strict, ressalvas de fornecedor no corpo (Kaspersky/Varonis/KnowBe4),
  glossário ativado (LLM, Shadow AI, hype). Dossiê Seção 6 (17 itens).
- **Capítulo 7 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.628 palavras,
  0 órfãos, refs [1]–[28]): "As Mentiras Que Contam Sobre os Agentes" — 5 mitos
  desmontados com provas (Project OT/Meta, IBM, Robert Half 32%, CBA, Gartner 5x,
  Bain 77%, Capgemini, Anthropic $200/24-7, TheAgentCompany 30,3%, Gartner 15%,
  Stanford Canaries, Challenger, SignalFire) + contraponto honesto (Salesforce,
  Fin, DEWA, UWM). Correções factuais aplicadas: **cònone (sem "vinte anos")**,
  CBA = 3 semanas (não 6), invasão Meta = jun/2026 (não agosto), EY como fonte
  primária, CRMArena enquadrado (não é o Agentforce), Lütke (março/2025, não
  vazado), Fin renomeado + outcome, NeurIPS (dez/2025, não out/2025), Capgemini
  (12/11), Stanford (12/08), SignalFire escopo (Tech Majors), Challenger (até
  novembro), Amodei equilibrado, recálculo (não "auditoria") da Salesforce. (2.515 palavras, 0 órfãos,
  refs [1]–[28]): "As Mentiras Que Contam Sobre os Agentes" — 5 mitos (substituição,
  economia mágica, autonomia total, "vai substituir programadores", "resolve tudo
  sozinho") com provas documentadas + contraponto honesto (Salesforce, Intercom, DEWA,
  UWM). Achados factual em validação. Correções editoriais já aplicadas: 4 refs
  novas (CBA, Shopify, Meta hackeado, EY), jargões glosados (benchmark, headcount,
  CFO, cliente zero, agent washing), LLM e Shadow AI encaixados, previsão Gartner
  sinalizada como previsão, "quase zero" confidencialidade, ressalvas de fornecedor
  no corpo, typos (particularly, num slides, travessões). Dossiê Seção 7 (28 itens).
- **Capítulo 8 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.953 palavras,
  0 órfãos, refs [1]–[25]): "A Pequena Parcela Que Gera Lucro de Verdade" — método
  (MAP 306/86/20: 68% ≤10 passos, 52% internos/40% clientes, 85% dos 20 casos sem framework,
  ICML 2026), BCG com categorias separadas (26%/4% → 5%/35%), Gartner, RAND (80% é
  "algumas estimativas"), OpenAI/Microsoft/HumanLayer/Andrew Ng (simplicidade + evals),
  casos medidos (DBS A/B S$750M, HBR −60%, FT Bornet 167, arXiv varejista aceito no
  Management Science, Oliver Wyman, Itaú separado em 3 funções, Boticário), alicerce
  (Google Cloud, Gartner, BCG 2K docs/10K casos, espinha MIT), perfil (a16z, Liberty
  Mutual Libby, Vodafone TOBi, IBM 76% vs ProfessionLens 24/500, HBS 138 atendentes,
  Davenport). Dossiê Seção 8 (27 itens). Varredura sistêmica de `?` corrompido
  corrigida nos Caps 6, 7 e 8.
- **Capítulo 9 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.697
  palavras, 0 órfãos, refs [1]–[23]): "O Alicerce Esquecido: Dados, Segurança e
  Limites" — dado que o agente lê (Google Cloud/MIT 45% e 51%/22%, BARC 19%→44%,
  Fivetran 15%/41%, Informatica 43%, HFS 64%/9%, Alteryx 10–11 h, mito do 80%),
  travas dos manuais (Claude Code deny→ask→allow, Codex "reviewer swap", Muse
  Sentinel e 5 escopos, Grok Bot lista proibida), fronteira (CISA/NSA just-in-time,
  NIST separacao política/raciocínio, ISACA, OWASP ASI09, AI Act art. 14),
  validação humana (ANPD Sandbox "promessa não é controle", 93% do Cap 5, Berkeley
  68%, TR 06/2026 matriz 0–5, MEC supervisão significativa, PL 2338 tramitando),
  teste do alicerce (inventário, 3 listas, write-only, carimbo, teste seco).
  Correções aplicadas: ancoragem com 3º parágrafo, ref [23] citada no corpo + nova
  [24] Berkeley (atribuída ao Cap 8), RESSALVAS de fornecedor em [1]/[4]/[6] e no corpo,
  glosas (just-in-time, write-only, ISACA, Sandbox Regulatório, ônus probatório),
  "analista de 2017" (cânone), PL 2338 com status de 16/12/2026 (urgência 298 a 154 +
  parecer protocolado), ANPD "abriu a contratação" em julho, xAI "consultada 17/12",
  cinco escopos da Muse também no Cap 3 (harmonização), verbete Dívida de privilégio.
  Glossário 30 verbetes. Dossiê Seção 9 (23 itens).
- **Capítulo 10 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.699
  palavras, 27 refs, 0 órfãos): "Como Liberar o Poder Máximo na Prática" — método
  de 4 passos (escolher/contextualizar/permissionar/medir) + plano de 30 dias com
  portão de decisão. Escolha (OpenAI 3 sinais + "determinística pode ser suficiente",
  AWS tolerância a erro 1–2%/<0,5%/~/zero, Dell'Acqua +40%/pior que sem IA, AWS
  Builder "quem vê o erro"), um caso um trabalho (xAI "Bot com um trabalho", Microsoft
  "comece com um agente", HumanLayer 3–10 passos, AWS job description), contexto
  (Anthropic menor conjunto de alto sinal, funcionário brilhante mas novo, 30% em
  testes do fornecedor, Context Rot, TLDM 64k + ressalva SIGIR, ground truth AWS,
  Microsoft "não fazer", Meta "só meu e-mail"), permissão (NCSC
  entender/monitorar/conter, Muse low-risk + revisar permissões, ISACA PEP/HITL/
  fallbacks), medição (Google Cloud retenção 80% e rejeição implícita, Anthropic
  critérios antes do prompt, Upwork "conviction is ahead of proof", Nautis payback
  3,2 meses vs 9% ROI medido, McKinsey 1:3:5 + personas, SAP BR 3% preparadas,
  Google/IDC 2% ROI). Glossário 33 verbetes (3 novos). Dossiê Seção 10 (25 itens).
- **Capítulo 11 — ESCRITO E VALIDADO (fatos + editorial), commit feito** (2.688 palavras,
  26 refs): "Tudo Muda Amanhã" — debate da AGI com nome+data+previsão (Musk 22/01/2026,
  Altman 26/08/2026, Amodei 13/02/2026, Hassabis 21/10/2026, Hinton 04/06/2026, LeCun 29/10/2026
  + Science 25/06/2026 + Radical Ventures 22/10/2026), medidores (AI Impacts 2042/2044, FRI 2050,
  AI Futures 2027), régua (METR 3,6 meses, Epoch −47%/trimestre, METR/Anthropic 2× com
  ressalvas), dinheiro (SEC US$691bi, CFR FCF negativo, circular Amazon-Anthropic, Nasdaq
  −US$2tri, Aberdeen 85/100), filtro de permanência (WEF 40%/7 de 10/+89mi, Snowflake 55%,
  SAP 75%), ponte para os Livros 2 e 3 + Brasil (OCDE 27% vs 16%, Cetic 17%, Dynatrace 95%/27%).
  28 achados de validação aplicados (ponte para os Livros 2/3, pergunta de abertura do livro,
  SEC vs CVM, glosas, duplicação removida, refs blindadas).
- **Capítulo 12 — Seção Bônus ESCRITA E VALIDADA, commit feita** (982 palavras de corpo + 619
  de lista): "O Checklist Antes de Ativar Qualquer Agente" — 4 blocos, 24 itens numerados
  (6 por bloco), régua de 24 pontos (20+ somente-leitura / 13–19 fechar furos / ≤12 não ative),
  "ão sei" vale zero, índice de origem por bloco. 21 achados aplicados (contagem 24×20, dado
  Google Cloud fiel, citação ANPD integral, título "Capítulo 12", refs do índice corrigidas).
- **LIVRO 4 — TEXTO COMPLETO** (17/12/2026): Prefácio + Caps 1–12 + glossário (37 verbetes)
  + sobre o autor; ~49.700 palavras; dossiê Seções 0–11; site no ar local; acessibilidade
  Lighthouse 1,00; robots.txt + sitemap.xml criados; exports LIVRO-4-TEXTO-COMPLETO (.txt/.md)
  e espelho do manuscrito no repo do site.
- **Capítulo 11 — ESCRITO; fatos VALIDADOS e corrigidos (18 pontos), editorial EM ANDAMENTO** (2.656
  palavras, 25 refs, 0 órfãos): "Tudo Muda Amanhã: O Que Vem Depois Dessa Onda" — debate
  da AGI com nome+data+marcação de previsão (Musk 22/01/2026, Altman 26/08/2026, Amodei
  13/02/2026, Hassabis 21/10/2026, Hinton 04/06/2026, LeCun 21/10/2026; medidores: AI Impacts
  2042, FRI 2050, AI Futures 2027), régua da mudan?a (METR 3,6 meses + verificável vs.
  julgamento, METR/Anthropic 2× com ressalvas, Epoch −47%/trimestre, 5×/ano compute,
  lançamento a cada 2–3 semanas com ressalva de rastreador), dinheiro (SEC US$691bi
  propriedade e equipamento sem linha "IA", CFR FCF negativo e US$214bi em dívida, circular
  Amazon-Anthropic, Nasdaq −US$2tri), filtro de permanência (WEF 40% skills, 7 de 10
  não-técnicas, +89 mi líquido; Snowflake/MIT 55% contexto; SAP 75% dados), ponte para os
  Livros 2 e 3 + Brasil (OCDE 27% vs 16%, Febraban 52%, Cetic 17%, Dynatrace 95%/27%).
  Correções factuais aplicadas: LeCun (Dartmouth 29/10/2026, "complete nonsense" é da Science
  25/06/2026, "not around the corner" é da Radical Ventures 22/10/2026), citação sem lastro do
  FRI removida (centro da distribuição décadas à frente), Hassabis citação exata, Amodei
  sem "rejeita AGI", dynatrace "acompanham" + amostra (100 BR, receita ≥US$100mi), Cetic
  release 15/06 + 4.174 empresas, Snowflake data/campo, 4 grandes nomeadas, refs órfãs [19]
  e [23] citadas no corpo, nova [26] Aberdeen (85/100), AI Futures condição, ESPAI mediana
  2044, METR "aparentam". Glossário 37 verbetes (4 novos). Dossiê Seção 11 (25 itens).
- **Critério de contagem documentado** em `livro-4/DOCUMENTACAO.md` (medir_caps.py é a
  métrica oficial; site publica wordCount maior).
- **Dossiê:** Seções 0–9 registradas — documentação oficial dos 4 produtos (Seção 3,
  20 itens) + fontes verificadas por capítulo (Seções 5–9).
- **Cânon atualizado:** `Projetos/Memoria/ESTADO-DO-PROJETO.md` e `MEMORIA-SESSAO.md` (§27)
  registram o volume 4.
- **Mapa editorial** em `MAPA-EDITORIAL.md`.

## 4. REGRAS DE TRABALHO (do autor, 16/12/2026)

1. **Um capítulo por vez.** Só depois de escrito E validado por subagentes passa ao próximo.
2. **Densidade dos volumes anteriores:** ~2.400–2.700 palavras de corpo por capítulo.
3. Rigor factual: fonte primária no dossiê antes de escrever o parágrafo; lacuna → sinalizar.
4. Voz: 2ª pessoa, simples, direta, humana, humor seco; "Da Minha Trajetória" só fatos reais.
5. Ao fechar cada capítulo: `python publicar.py` (sem git), typecheck/build limpos, print de conferência.
6. **Memória de erros:** todo subagente de validação (fatos ou editorial) LÊ `ERROS-E-CORREÇÕES.md` ANTES de auditar e confere item por item se o erro se repete; achado novo entra no registro no fim da sessão.

## 5. PRÓXIMO PASSO

**Capítulo 10 — "Como Escolher os Casos Certos"** (ou título final do MAPA-EDITORIAL):
escolha de casos de uso, estruturacao de contexto e passo a passo para transformar
agentes em alavanca concreta de resultado — junta o alicerce do Cap 9 ao método da
pequena parcela do Cap 8. Ciclo: subagente de fontes → redação → validação dupla
(fatos + editorial) → correções → medir/gerar/auditar → build → print → commit.
Depois: Cap 11 + Seção Bônus (checklist, glossário, referências) e a Etapa 4
(auditoria global, exports e decisão de publicacão).

**Estado do Cap 9/10:** Cap 9 ESCRITO E VALIDADO (27 itens factuais, 26 achados editoriais).
Cap 10 ESCRITO E VALIDADO (29 itens factuais, 19 achados editoriais).
**ETAPA 4 — CONCLUÍDA (exceto publicação):** varredura global de integridade (CJK 0,
escapes 0, ? corrompido 0, canone ok), repetições entre capítulos (só citações de
referência — legítimas), exports gerados, Lighthouse 1,00, render desktop conferido.
FALTA SÓ A PUBLICAÇÃO (decisão do autor): (1) criar o repo GitHub
greeneyester-maker/desvendando-agentes-de-ia (gh não instalado — criar pelo site do GitHub
e `git remote add origin` + push); (2) ativar GitHub Pages na branch; (3) card do livro no
/livros do portfólio greeneyester-maker.github.io/jose-cabral.

---

## REESTRUTURAÇÃO EDITORIAL (17/12/2026, decidida pelo autor)

Mudanças aplicadas em todos os capítulos, com validação em curso:

- **Removidos** os quadros "Na prática" (checklists) e as frases "*Pergunta para você: pela seção...*".
- **Mantidos** "Como responderia?" (sem o prefixo "Pergunta para você:") e "Da Minha Trajetória".
- **Novo**: `texto/15-ia-em-acao.md` — "Apêndice — IA em Ação: os exercícios e os prompts" (48 exercícios + 12 limites críticos consolidados dos 12 capítulos, modelos de prompt do autor e prompts OFICIAIS citados da Claude Academy, do Grok Bot e da Muse). Fica entre o Capítulo 11 e a Seção Bônus.
- **Novo** na Bônus: seção "Como este livro foi feito" — nota honesta sobre o livro escrito com IA, com 3 exemplos reais de erros corrigidos e o registro público de 34 erros.
- **Checklist consolidado** (24 itens, régua de 24 pontos) continua SÓ na Seção Bônus.
- Pipeline: `medir_caps.py` e `gerar_bookdata.py` incluem o apêndice (id `ia-em-acao`, kind `capitulo`, number `null`).

## NOVA ESTRUTURA DE PASTAS (17/12/2026 — reorganização do autor)

- Projeto do volume: `Documentos\Projetos\Livros\04-Desvendando os Agentes de IA\` (antes: `Meus Projetos\02-Livros\...`).
- Cânon do autor: `Documentos\Projetos\Memoria\` (BIO-CANONICA.md, ESTADO-DO-PROJETO.md, MEMORIA-SESSAO.md) — antes `Meus Projetos\03-Canon\`.
- Volumes anteriores: `Projetos\Livros\Livro 01|02|03`; imagens em `Projetos\Livros\Imagens`.
- Scripts do pipeline (5) corrigidos para o caminho novo: `auditar_asteriscos.py`, `gerar_bookdata.py`, `gerar_md.py`, `gerar_txt.py`, `medir_caps.py`. O `publicar.py` usa caminho relativo — nenhuma correção necessária.
- Repo do site: `Projetos\Livros\04-Desvendando os Agentes de IA\site-livro-4` (git íntegro, sincronizado com origin/main).

---

## 18/12/2026 — RECUPERAÇÃO E OTIMIZAÇÃO DAS REFERÊNCIAS

- **Pasta original inacessível** (dano de metadado NTFS após a reorganização de outro agente;
  OneDrive com 1.823 downloads falhos). Projeto recuperado por cópia via provider e espelhado
  no GitHub. **Pendente do usuário:** `chkdsk C: /f` (admin, com reboot) para reparar a pasta
  original — ou substituí-la pela cópia já validada.
- **Cópia de trabalho:** `%TEMP%\opencode\livro4-limpo` (fora do OneDrive).
- **Referências otimizadas em todos os capítulos** (regra nova do autor): formato
  `Fonte. "Título" (data; amostra). Dado usado no corpo. URL. RESSALVA: ...`. −1.017 linhas no
  total; fusões: dots no cap 3, dots+FAQ no cap 4, duas Epoch no cap 11; entrada nova [17]
  Aberdeen no cap 11 (o corpo citava e a lista não tinha).
- **Conflitos corpo×referência resolvidos:** CBA "três semanas" (não seis); memo do
  Shopify tornado público (não vazado); "avaliação de mercado que compila a EY" (o corpo
  prometia mais que a fonte); cap 11 "desloca cerca de 18 milhões" + Dynatrace com os 45%.
- **Anti-inflação (regra nova):** cortes de números e comentários que só existiam fora do
  corpo; Cap 8 reduzido a 2.695 palavras (corpo).
- **Rascunhos das referências:** `%TEMP%\opencode\refs_otimizadas\` (+ PENDENCIAS-CORPO.md).
