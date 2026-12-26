/**
 * Mapa de ilustrações do volume (infográficos vetoriais SVG em public/images/figuras).
 * Caminhos relativos via import.meta.env.BASE_URL: funcionam em
 * npm run dev, no GitHub Pages e no ABRIR-O-LIVRO local.
 */

const BASE = import.meta.env.BASE_URL;

export const FIGURE_SOURCES: Record<string, string> = {
  "fig-01-evolucao-chat-agente.svg": `${BASE}images/figuras/fig-01-evolucao-chat-agente.svg`,
  "fig-01b-linha-do-tempo-ias.svg": `${BASE}images/figuras/fig-01b-linha-do-tempo-ias.svg`,
  "fig-02-hype-vs-realidade.svg": `${BASE}images/figuras/fig-02-hype-vs-realidade.svg`,
  "fig-03-anatomia-do-agente.svg": `${BASE}images/figuras/fig-03-anatomia-do-agente.svg`,
  "fig-04-corrida-dos-fundadores.svg": `${BASE}images/figuras/fig-04-corrida-dos-fundadores.svg`,
  "fig-05-ilusao-movimento-shadow-ai.svg": `${BASE}images/figuras/fig-05-ilusao-movimento-shadow-ai.svg`,
  "fig-06-teste-real-muse-falhas.svg": `${BASE}images/figuras/fig-06-teste-real-muse-falhas.svg`,
  "fig-07-mitos-vs-realidade.svg": `${BASE}images/figuras/fig-07-mitos-vs-realidade.svg`,
  "fig-08-quem-lucra-de-verdade.svg": `${BASE}images/figuras/fig-08-quem-lucra-de-verdade.svg`,
  "fig-09-alicerce-e-fronteiras.svg": `${BASE}images/figuras/fig-09-alicerce-e-fronteiras.svg`,
  "fig-10-plano-30-dias.svg": `${BASE}images/figuras/fig-10-plano-30-dias.svg`,
  "fig-11-ponte-proxima-onda.svg": `${BASE}images/figuras/fig-11-ponte-proxima-onda.svg`,
  "fig-12-checklist-nao-ative.svg": `${BASE}images/figuras/fig-12-checklist-nao-ative.svg`,
};
