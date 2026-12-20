# ERROS E CORREÇÕES — Livro 4 "Desvendando os Agentes de IA"

> **Memória do projeto.** Todo erro encontrado na escrita ou na validação deste volume é
> registrado aqui, com a correção aplicada e a **regra preventiva**. Finalidade: não
> repetir. **Regra de trabalho (do autor, 17/12/2026): todo subagente de validação —
> fatos ou editorial — LÊ ESTE ARQUIVO ANTES de auditar, e confere item por item se o
> erro se repete no texto que está auditando.** Achado novo entra aqui no fim da sessão.

---

## REGRA DE OURO (valem antes de qualquer redação)

1. **Número sem fonte primária não entra no texto.** Fornecedor, consultoria, rastreador
   e autoavaliação entram **rotulados** ("pesquisa de fornecedor", "previsão", "caso
   anônimo"). Percentual de fornecedor sem metodologia pública vira ressalva, não vira fato.
2. **Referência cruzada só depois de grep.** Antes de escrever "como vimos no Capítulo N",
   abra o Capítulo N e confirme que a frase está lá. (Erro 1.)
3. **Citação entre aspas = original na língua fonte + URL na referência.** Se não dá para
   colar o original, não é citação: é paráfrase, e vai sem aspas.
4. **"Não sei" não é meia-resposta.** Em checklist e score, item não verificável vale zero.

---

## A. FONTE E DADO

| # | Erro | Onde | Correção aplicada | Regra preventiva |
|---|---|---|---|---|
| A1 | Atribuir ao Capítulo 7 números que ele não tem (BCG 26%/5%, Gartner 40%) | Cap 8 | Removida a atribuição; números ancorados nas próprias fontes | Só citar capítulo depois de grep |
| A2 | **40%** do Dell'Acqua — era do *working paper* 2023; a versão publicada (*Organization Science* 2026) diz **32%** | Cap 10 | Corpo e ref com 32% + nota do working paper; +autoria completa (HBS, Wharton, Warwick, MIT Sloan, BCG) e 19 p.p. fora da fronteira | Quando o dado vem de resumo secundário, conferir a versão publicada |
| A3 | Itaú: três fatos fundidos num (300 mil horas = caso do CNPJ; "modo protegido" = Wi-Fi/biometria; Pix via WhatsApp = limite R$ 200) + "escala para um humano" (era confirmação do próprio cliente) | Cap 8 | Separados em três funções, cada uma com sua fonte | Um fato = uma fonte; nunca somar |
| A4 | MAP Berkeley: "92,5% dos agentes servem usuários **dentro da empresa**" (eram 52% internos e 40% clientes externos); "85% sem frameworks" (era dos **20 casos entrevistados**; na pesquisa, 61% usavam framework) | Cap 8 | Bases explícitas no texto e na ref | Percentual sem base amostral declarada não entra |
| A5 | MAST: "o melhor, 33% de acerto" (era o ChatDev no benchmark ProgramDev; melhor acertava ~59%) | Cap 8 | Reformulado com o caso concreto | Ler o número no lugar certo do paper |
| A6 | Percentual atribuído à recomendação errada: os "30%" da Anthropic são de *queries at the end*, não de *documentos longos no topo* | Cap 10 | Frase refeita com a âncora certa | Testar o percentual contra a seção exata da fonte |
| A7 | "3–5 exemplos" atribuídos ao post de *context engineering* (eram da página de prompting best practices) | Cap 10 | Atribuição movida para a ref certa | Número e fonte precisam bater 1:1 |
| A8 | HumanLayer "3–10 passos" truncado — a fonte diz "3–10, maybe 20 steps max" | Cap 10 | Ajustado | Não cortar o limite que favorece o argumento |
| A9 | SAP: "potencial transformador" — a fonte diz "potencial **moderado a alto** de transformar" | Cap 11 | Refraseado fiel | Compressão que infla o dado é deslize factual |
| A10 | AI Futures: cenário **condicional** ("assuming no substantial deliberate slowdown") omitido | Cap 11 | Condição incluída | Previsão condicional sem condição é distorção |
| A11 | Dynatrace: "27% sabem como os agentes decidem" — a fonte diz que 27% **tratam** do tema (45% consideram importante) | Cap 11 | Traduzido como "acompanham/tratam" | Verbo da fonte manda; não suavizar nem endurecer |
| A12 | METR: "ficam atrás" como fato — a fonte diz "**appear to have** worse judgment" | Cap 11 | "Aparentam ficar atrás" | Respeitar o hedge do autor |
| A13 | Amodei: usei "99% de certeza" — na mesma entrevista ele deu 90% e 99%; escolhi o mais alto | Cap 11 | Trocado para 90% | Quando a fonte tem dois números, usar o primeiro/central, não o mais favorável |
| A14 | Agregação sem nome: "três dos nomes mais influentes com prazos que expiram no mesmo dia" (eram dois) | Cap 11 | Nomeados (Musk e Altman) | Número de sujeitos precisa de contagem explícita |
| A15 | Google Cloud/MIT reformulado como contraste ("51% entre quem expõe mais, 22% entre quem expõe menos") — a fonte não constrói esse par | Cap 12 (Bônus) | Volta à formulação fiel (51% do total; 22% entre as que expõem ≤30%) | Não transformar índice geral em subgrupo |
| A16 | ESPAI: 2042 é a **média** agregada; a mediana dá 2044 | Cap 11 | Ambos informados | Média ≠ mediana: declarar qual é |

---

## B. DATAS, STATUS E VERSÃO

| # | Erro | Onde | Correção | Regra preventiva |
|---|---|---|---|---|
| B1 | Data de evento errada: keynote do LeCun em Dartmouth é **29/10/2026**, não 21/10 | Cap 11 | Corrigida | Data de evento se confere no schedule oficial |
| B2 | Citação com fonte errada: "complete nonsense" é da *Science*/AAAS (25/06/2026); "not just around the corner" é da Radical Ventures (22/10/2026) — nenhuma das duas na Dartmouth | Cap 11 | Cada citação com sua fonte e data | Uma fala = um evento = uma data |
| B3 | Status desatualizado: PL 2338 "sem parecer do relator" — em 16/12/2026 houve urgência aprovada e parecer protocolado | Cap 9 | Status de 17/12/2026 no corpo e na ref | Status de proposição muda em dias: reconferir na data da redação |
| B4 | Datas de página que a fonte **não exibe**: OpenAI ("atualizada em 15/01/2026" — confusão com card de notícia), Microsoft Learn (04/11/2026 e 23/02/2026) | Caps 10, 11 | Trocadas por "consultado em 17/12/2026" | Se a página não mostra data, use "consultado em DD/MM/AAAA" |
| B5 | Cetic.br: release 12/06/2026 → **15/06/2026** (+ amostra 4.174 empresas) | Cap 11 | Corrigido | Release tem data própria: conferir |
| B6 | Vantage Point: atualização 12/11/2026 → **11/11/2026** | Cap 10 | Corrigido | Idem |
| B7 | BCG "The Widening AI Value Gap": 25/09/2025 → **30/09/2025**; e a comparação 26%→5% misturava categorias (2024: 4% future-built; 2025: 35% scaling) | Cap 8 | Data corrigida e categorias separadas | Comparar anos só com a mesma categoria |
| B8 | Andrew Ng: citação do The Batch de 20/03/2024 → **Issue 322 (08/10/2025)** e 323 (15/10/2025) | Cap 8 | Corrigido | Issue de newsletter tem número e data |
| B9 | arXiv 2510.12049: ordem dos autores errada (Donati primeiro → **Fang** primeiro) e status (preprint → **aceito no Management Science**, 06/11/2026) | Cap 8 | Corrigido | Autoria se confere no paper; status se confere no DOI |
| B10 | DBS: "O CFO" (é **Chng Sok Hui**, mulher); "conferência de avaliação de investimentos" → **de negócios (IVAS–IVSC)**; "Euromoney sustenta" → **reproduz** | Cap 8 | Corrigido | Nome e gênero se conferem; veículo que reproduz não sustenta |

---

## C. CITAÇÕES E ATRIBUIÇÃO

| # | Erro | Onde | Correção | Regra preventiva |
|---|---|---|---|---|
| C1 | **Citação sem lastro**: frase atribuída aos autores do FRI (Wave 8) que não existe no relatório | Cap 11 | Removida; substituída por paráfrase com ressalva | Regra de ouro 3 — sem original, sem aspas |
| C2 | Amodei "rejeita o termo AGI" — não verificado na transcrição daquela entrevista | Cap 11 | Removido da ref | Atribuição de comportamento precisa da fonte que a registra |
| C3 | Hassabis: paráfrase apresentada como citação ("My estimate keeps moving closer to the present") — a fala é "It's soon. I'm updating nearer and nearer." | Cap 11 | Citação exata | Paráfrase de veículo ≠ citação do entrevistado |
| C4 | 4 citações no corpo sem referência numerada (Oliver Wyman, Vodafone, IBM, ProfessionLens) | Cap 8 | Adicionadas [24]/[25] | Toda citação do corpo tem referência |
| C5 | 2 referências na lista sem uso no corpo (a16z, HBS) | Cap 8 | Citadas no corpo | Toda referência é citada no corpo |
| C6 | Citação truncada sem indicar (ANPD Sandbox, cortada sem reticências) | Cap 12 | Frase integral | Citação cortada leva "…" ou vai integral |
| C7 | "Nobel na parede" ignorando o outro Nobel da seção (Hassabis) | Cap 11 | Reformulado | Superlativo precisa sobreviver à lista |

---

## D. CÂNONE DO AUTOR

| # | Erro | Onde | Correção | Regra preventiva |
|---|---|---|---|---|
| D1 | "vinte anos de corporação" — expressão proibida fora do Prefácio do L3 | Caps 4 e 7 | Removida (2x) | Ler `../Memoria/BIO-CANONICA.md` antes de qualquer menção a anos/cargo |
| D2 | "estagiário de 2017" — em 2017 o autor era **analista** | Cap 9 | Corrigido | Cargo do ano se confere no cânone, não na memória |
| D3 | Única claim de anos permitida: "mais de dez anos"/"mais de 10 anos" | todos | Mantida | Idem |

---

## E. FORMATO SENTINELA E PIPELINE

| # | Erro | Onde | Correção | Regra preventiva |
|---|---|---|---|---|
| E1 | Ancoragem com **2 parágrafos**; o padrão do livro é **3** | Cap 9 | Terceiro parágrafo acrescentado | Contar parágrafos antes do primeiro `##` |
| E2 | Falsa atribuição de capítulo: frase do "pico" é do **Capítulo 2**, não do 7 | Cap 11 | Corrigido | Regra de ouro 2 |
| E3 | Pergunta de abertura do livro atribuída ao Capítulo 9 | Cap 11 | Repontada ao Prefácio/Cap 1 | Livro ≠ capítulo |
| E4 | **Contagem interna errada**: régua de 20 pontos sobre 24 itens listados | Cap 12 | Contados (6×4=24) e réguas recalibradas | Score se confere contra os itens, um a um |
| E5 | Itens de checklist em linhas soltas sem marcador — renderizariam como parágrafo único | Cap 12 | Numerados (1.1–4.6) | Item de checklist precisa de marcador de lista |
| E6 | Índice de origem com fonte que não fundamenta item algum (WEF no Bloco 4) e data não localizada (Microsoft Learn) | Cap 12 | Removidos/ajustados | Índice só lista fonte que sustenta item do bloco |
| E7 | Referências órfãs (na lista, fora do corpo) e citações órfãs (no corpo, fora da lista) — recorrente em Caps 8, 9, 10, 11, 12 | vários | Citadas ou renumeradas | Dupla conferida: corpo→ref e ref→corpo |
| E8 | Divergência entre capítulos para o mesmo produto (escopos da Muse no Cap 3 vs Cap 9) | Caps 3 e 9 | Harmonizados | Antes de descrever um produto, grep nos capítulos anteriores |
| E9 | Título `## Refer` truncado quebrou o parser e jogou as referências do Cap 6 como parágrafos soltos | Cap 6 | Corrigido para `## Referências` | Conferir `^## Refer` em todos os capítulos |
| E10 | Contagens internas erradas: Cap 6 anunciava "três" e listava cinco; Cap 7 anunciava "cinco mitos" e tinha quatro; Cap 9 anunciava "cinco passos" e listava quatro | Caps 6, 7 e 9 | Contagens alinhadas ao número real de itens/seções | Contar itens/seções contra o número anunciado |
| E11 | "O plano de 30 dias abaixo" citado no texto e na recapitulação sem o bloco do plano no arquivo | Cap 10 | Plano de 4 semanas + portão de decisão do Dia 30 restaurado | Conferir toda referência espacial ("abaixo", "acima") |
| E12 | Caminhos antigos hardcoded (`Projetos\Livros\...`) em 5 scripts Python do pipeline; `15-ia-em-acao.md` ausente em `gerar_md.py`/`gerar_txt.py` | livro-4/*.py | Caminhos relativos dinâmicos via `__file__` e apêndice incluído nos exports | Nunca hardcodar caminho absoluto de pasta local |

---

## F. TEXTO, ENCODING E ESTILO

| # | Erro | Onde | Correção | Regra preventiva |
|---|---|---|---|---|
| F1 | Caracteres corrompidos (`?` no lugar de acento/travessão) | Caps 6, 7, 8 (12 na mesma linha) | Varredura sistêmica e correção | Varredura por `[A-Za-zÀ-ÿ]\?[A-Za-zÀ-ÿ]` em todo capítulo novo |
| F2 | Palavras coladas/lixo de edição: "pressúpia vez confunde", "agenteEntrega", "mesesele", "filtho", "multilagente", "regua", "alfanúmero", "degradência", "conecte", "daISACA", "Cobra" | Caps 8, 9, 10, 11, glossário | Corrigidos | Releitura em voz alta + varredura de `[a-z][A-Z][a-z]` |
| F3 | Frase repetida palavra por palavra no mesmo parágrafo | Cap 11 (fecho) | Removida | Busca por duplicata antes de fechar |
| F4 | Corporatês/vazamento de painel: "instrumentação", "enterprise-wide", "permissionar", "jornadas por persona", "cases" | Caps 8, 9, 10 | Traduzidos para a fala do autor | Jargão sem glosa não passa |
| F5 | "económico" (pt-PT) em livro pt-BR | Cap 8 | Corrigido | Conferir variante |
| F6 | Nome de órgão traduzido errado: SEC → "Comissão de Valores Mobiliários" (nome da **CVM**) | Cap 11 | "SEC, a agência americana que regula o mercado de capitais" | Nome próprio de instituição não se traduz por analogia |
| F7 | "norma" para o que é guia/recomendação (CISA, NIST, ISACA) | Cap 12 | "Padrão de segurança publicado" | Status jurídico se confere na natureza do documento |
| F8 | Erro aritmético na tradução da dobra a cada 3,6 meses (Cap 11 traduzia como "o dobro em um ano", quando 3,33 dobras passam de 10x) | Cap 11 | Reescrito para "dobra em menos de quatro meses" e "passa de uma jornada inteira em um ano" | Conferir aritmética de toda tradução intuitiva de taxa |
| F9 | Duplicação de frase (Lockdown Mode no Cap 6; fórmula no Cap 8), status desatualizado ("em revisão" no Cap 8 após aceite no Management Science), "três meses" vs "quatro meses" (Cap 4) e desvios gramaticais/gênero ("a hype", "travo", "consequential", "você acredita", "a autorrelato", "já colocado", "o começa", "plano de 200", "A Fin") | Caps 2, 4, 5, 6, 7, 8, 10 | Todos corrigidos e harmonizados | Pente-fino gramatical e de consistência entre capítulos antes da publicação |

---

## G. SITE E DADOS

| # | Erro | Onde | Correção | Regra preventiva |
|---|---|---|---|---|
| G1 | `<strong>` vazando como **texto literal** no snippet da busca (bookData tem tags; `searchBook` não sanitizava) | site-livro-4 | `stripHtml()` no índice e no snippet | Testar a busca depois de qualquer mudança em bookData |
| G2 | Progressbar sem nome acessível (Lighthouse 0,96) | site-livro-4 | `aria-label="Progresso de leitura"` | Lighthouse antes de publicar |
| G3 | `robots.txt` ausente/inválido (SEO 0,8) | site-livro-4 | `robots.txt` + `sitemap.xml` criados | Idem |
| G4 | Deploy falhou na primeira publicação: Pages ainda em "deploy from a branch" quando o workflow rodou | GitHub | Troca para **GitHub Pages → GitHub Actions**; novo push disparou o deploy | Ao publicar repo novo: configurar Pages **antes** do primeiro push |
| G5 | Payload Pix em `src/lib/pix.ts` ainda apontava para o Livro 1 (`Desvendando o Mundo da Analise de Dados`) | site-livro-4 | Atualizado para `Desvendando os Agentes de IA` com tamanho do campo 26 e CRC16-CCITT (`8E9B`) recalculados | Conferir `pix.ts` e recalcular CRC ao clonar site de volume anterior |
| G6 | Selo `PERGUNTA-CHAVE` aparecia em títulos `##` terminados em `?` (`Como responderia?`, `O que vamos ver no próximo capítulo?`, etc.) e `Como responderia?` duplicava o H2 acima do card | site-livro-4 / gerar_bookdata.py | Selo restrito a `level >= 3` em `ChapterView.tsx`; H2 duplicado removido em `gerar_bookdata.py` | Só aplicar selo de pergunta-chave a perguntas de parágrafo (`###`) |
| G7 | Resíduo do Livro 1 em `src/lib/aprendaMaisStore.ts` (4 perguntas hardcoded de análise de dados) | site-livro-4 | Convertido em store genérico com prefixo `livro4-resp-` | Varrer referências a volumes anteriores em todo `src/` |

---

## PROTOCOLO DO AUDITOR (rodar em toda validação, antes do veredicto)

**Fatos:**
1. Cada percentual: fonte primária, data, amostra e base declaradas?
2. Cada citação entre aspas: original na língua fonte colado na verificação?
3. Cada data: confere com a fonte **de hoje** (status de proposição muda)?
4. Cada número de versão: working paper vs. publicado?
5. Cada referência cruzada entre capítulos: grep no capítulo citado confirma?
6. Toda referência da lista é citada no corpo? Toda citação do corpo tem referência?
7. Autoavaliação, fornecedor, consultoria e rastreador estão rotulados?
8. Cânone: nenhuma expressão proibida; cargos e anos conferidos?

**Editorial:**
9. Varredura: `[A-Za-zÀ-ÿ]\?[A-Za-zÀ-ÿ]`, `[a-z][A-Z][a-z]`, `\uXXXX`, CJK, pt-PT?
10. Ancoragem tem 3 parágrafos? Quadros na ordem Sentinela?
11. Contagem interna bate (itens vs. score, seções vs. recapitulações)?
12. Repetição entre capítulos: gancho ou preguiça?
13. Voz: algum corporatês sem glosa?
14. `medir_caps.py` dentro de 2.400–2.700 (corpo)?

---

*Registro iniciado em 17/12/2026, ao fim do volume, e atualizado em 20/12/2026 após auditoria completa de código e manuscrito. História: **64 erros mapeados** (16 de fonte e dado, 10 de data e versão, 7 de citação e atribuição, 3 de cânone, 12 de formato e pipeline, 9 de texto e encoding, 7 de site e deploy). Nenhum repetido após a correção — e é para continuar assim.*