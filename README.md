# Site-Livro 4 — Desvendando os Agentes de IA

> **Cânon ativo:** bios, anos de experiência, cargo e cronologia do autor são decididos em
> `Meus Projetos\03-Canon\BIO-CANONICA.md`. Leia-o antes de editar qualquer um desses temas.
> Mapa de todo o ecossistema: `Meus Projetos\LEIA-ME.md` e `Meus Projetos\03-Canon\ESTADO-DO-PROJETO.md`.

Edição digital interativa do **Livro 4** de José Cabral — *Desvendando os Agentes de IA:
Como a IA ganhou vida e passou a agir "sozinha"* —, primeiro volume da nova trilogia sobre
Inteligência Artificial. Mesma dinâmica, layout e identidade de construção dos volumes
anteriores, com paleta própria **Índigo & Cristal** (design sheet do autor, 16/12/2026).

## Rodar localmente

```bash
cd "Meus Projetos/02-Livros/04-Desvendando os Agentes de IA/site-livro-4"
npm install
npm run dev      # http://localhost:5173
```

Build de produção:

```bash
npm run build    # tsc -b && vite build  ->  dist/
npm run preview  # servir o build localmente
```

> O build gera **um único `dist/index.html`** (JS + CSS inline, caminhos relativos) mais a
> pasta `dist/images/figuras/` (figuras entram volume a volume). A cópia pronta para
> duplo-clique fica na raiz do projeto: `ABRIR-O-LIVRO-4-AQUI.html`.
> Publicar: `python ../livro-4/publicar.py --git "mensagem"` (repo `greeneyester-maker/desvendando-agentes-de-ia`).

## Stack

- **Vite 5** + **React 18** + **TypeScript** (strict)
- **Tailwind CSS v4** (tokens em `src/index.css`)
- **vite-plugin-singlefile** (bundle de arquivo único)
- Fonte: Manrope (Google Fonts)
- Sem backend: progresso, checklists e tema ficam no navegador (localStorage)

## Estrutura

```
site-livro-4/
├─ public/hero-bg.jpeg          ilustração da capa (personagens cristal dos 4 agentes)
├─ public/images/figuras/       figuras dos capítulos (entram a cada bloco escrito)
├─ src/
│  ├─ components/book/          HeroCover, ChapterView, Sidebar, BoxCard, RichText…
│  ├─ data/bookData.ts          GERADO por livro-4/gerar_bookdata.py (não editar à mão)
│  ├─ data/types.ts             modelo de dados (Chapter, BookBlock, GlossaryEntry)
│  └─ index.css                 design system (paleta Índigo & Cristal)
└─ .github/workflows/deploy.yml GitHub Pages
```

## Regras de ouro (herdadas dos volumes anteriores)

1. **Nunca force push.** Conferir `git ls-tree -r origin/main` antes.
2. **Editar a fonte, não o artefato:** o `bookData.ts` é gerado; o texto vive em `livro-4/texto/`.
3. **Sem print de conferência, sem push** (protocolo em `03-Canon/VALIDACAO-VISUAL.md`).
4. **Fatos só com fonte** no dossiê (`dossie-fontes-pesquisa.md`). Nada de estatística inventada.