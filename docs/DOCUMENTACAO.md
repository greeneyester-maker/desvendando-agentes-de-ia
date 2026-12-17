# DOCUMENTAÇÃO — pipeline do Livro 4 (Desvendando os Agentes de IA)

> Espelhado da arquitetura dos volumes 2 e 3, com caminhos e estrutura próprios.
> Fonte da verdade do texto: `livro-4/texto/*.md`. O site é gerado — não editar
> `site-livro-4/src/data/bookData.ts` à mão.

## 1. Estrutura

```
02-Livros/04-Desvendando os Agentes de IA/
├─ livro-4/
│  ├─ texto/                  00-prefacio.md, 01..11 capítulos, 12b-capitulo-bonus.md,
│  │                          13-glossario.md, 14-sobre-o-autor.md
│  ├─ gerar_bookdata.py       markdown -> site-livro-4/src/data/bookData.ts
│  ├─ gerar_txt.py            markdown -> LIVRO-4-TEXTO-COMPLETO.txt
│  ├─ gerar_md.py             markdown -> LIVRO-4-TEXTO-COMPLETO.md
│  ├─ marcar.py / numerar.py  marcadores e numeração dos exports
│  ├─ termos.py               lista curada de termos com asterisco (glossário)
│  ├─ empresas.py             etiquetas de empresa (tooltip ~; CASE_SENSITIVE p/ "Meta")
│  ├─ medir_caps.py           mede palavras por capítulo
│  ├─ auditar_asteriscos.py   auditoria (precisa dar "orfaos: 0")
│  └─ publicar.py             PIPELINE COMPLETO (ver §4)
├─ site-livro-4/              repo do site (Vite + React + TS, bundle único)
├─ dossie-fontes-pesquisa.md  fontes verificadas (por capítulo)
├─ RETOMAR-AQUI.md            handoff
└─ ABRIR-O-LIVRO-4-AQUI.html  livro inteiro num arquivo (duplo-clique)
```

## 2. Formato Sentinela (herdado dos volumes 2 e 3)

- Título com pergunta (`# Capítulo N — …`), OBJETIVO em negrito, 3 parágrafos de ancoragem.
- Seções `##` com pergunta-chave `###` — a pergunta abre, os parágrafos respondem.
- Quadros reconhecidos pelo conversor: `## Da Minha Trajetória`, `## Caso Ilustrativo (Hipotético)`,
  `## IA em Ação — …`, `## Na prática — …`, `## Referências`, `## Como responderia?`.
- Checklist dentro de `## Na prática` (linhas `**Checklist...**:` + itens).

### Critério de contagem de palavras (fonte da verdade)

- **Métrica oficial = `python medir_caps.py`** — coluna **corpo**: apenas parágrafos de
  texto corrido, excluindo títulos (`#`), tabelas, bullets, blockquotes, linhas `---`,
  itens numerados e linhas 100% em negrito. Coluna **listas**: bullets + numerados.
- Meta de densidade: **2.400–2.700 palavras na coluna corpo** por capítulo.
- O `bookData.ts` (e o site) publica `wordCount` = corpo + listas + linhas de quadro, por
  isso o número do site é sempre maior que o do `medir_caps.py`. Auditores comparam
  site com site (coluna `wordCount`), nunca com o `corpo` do medir_caps.

## 3. Comandos

```bat
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\04-Desvendando os Agentes de IA\livro-4"
python gerar_bookdata.py        :: regera o site
python gerar_txt.py             :: export txt
python gerar_md.py              :: export md
python medir_caps.py            :: palavras por capítulo
python auditar_asteriscos.py    :: precisa terminar com "orfaos: 0"
python publicar.py --git "msg"  :: pipeline completo + commit + push
```

## 4. Site

```bat
cd "..\site-livro-4"
npm run dev        :: http://localhost:5173
npm run typecheck  :: tsc -b --noEmit
npm run build      :: dist/index.html (arquivo único)
npm run preview    :: servidor local do build
```

PowerShell não executa `npm.ps1`: usar `cmd /c "cd /d <pasta> && npm run build"`.

## 5. Decisões próprias deste volume

- **Sem áudio** nesta fase: os componentes de áudio foram removidos do site (diferente
  dos volumes 2 e 3, que têm narração). Se o autor quiser áudio depois, os componentes
  voltam do livro 2 (`ChapterAudioPlayer.tsx`, `SimpleAudioPlayer.tsx`, `audioBus.ts`).
- **Sem figuras** nesta fase: `FIGURE_SOURCES` começa vazio; ilustrações entram por
  capítulo quando o autor aprovar.
- **Estrutura:** Prefácio + 11 capítulos + Seção Bônus (checklist + glossário + referências).
  Não há "Aprenda Mais" nem "Capítulo Final" — o bônus fecha o volume.
- **Paleta:** Índigo & Cristal (#1B264F, #2B5CB8, #00B4D8; neutros #F8FAFC, #E2E8F0, #1E293B).
- **`Meta`** entra em `empresas.py` com marcação sensível a maiúsculas (palavra comum
  em português) — rever ao citar "a meta do trimestre" no texto.