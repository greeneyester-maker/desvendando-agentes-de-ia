/**
 * Mapa de ilustrações do volume (JPG/PNG/SVG em public/images/figuras).
 * Caminhos relativos via import.meta.env.BASE_URL: funcionam em
 * npm run dev, no GitHub Pages e no ABRIR-O-LIVRO local.
 */

const BASE = import.meta.env.BASE_URL;

export const FIGURE_SOURCES: Record<string, string> = {
  "fig-01-evolucao-chat-agente.jpg": `${BASE}images/figuras/fig-01-evolucao-chat-agente.jpg`,
  "fig-02-hype-vs-realidade.jpg": `${BASE}images/figuras/fig-02-hype-vs-realidade.jpg`,
  "fig-03-anatomia-do-agente.jpg": `${BASE}images/figuras/fig-03-anatomia-do-agente.jpg`,
  "fig-04-corrida-dos-fundadores.jpg": `${BASE}images/figuras/fig-04-corrida-dos-fundadores.jpg`,
  "fig-05-ilusao-movimento-shadow-ai.jpg": `${BASE}images/figuras/fig-05-ilusao-movimento-shadow-ai.jpg`,
  "fig-06-teste-real-muse-falhas.jpg": `${BASE}images/figuras/fig-06-teste-real-muse-falhas.jpg`,
  "fig-07-mitos-vs-realidade.jpg": `${BASE}images/figuras/fig-07-mitos-vs-realidade.jpg`,
  "fig-08-quem-lucra-de-verdade.jpg": `${BASE}images/figuras/fig-08-quem-lucra-de-verdade.jpg`,
  "fig-09-alicerce-e-fronteiras.jpg": `${BASE}images/figuras/fig-09-alicerce-e-fronteiras.jpg`,
  "fig-10-plano-30-dias.jpg": `${BASE}images/figuras/fig-10-plano-30-dias.jpg`,
  "fig-11-ponte-proxima-onda.jpg": `${BASE}images/figuras/fig-11-ponte-proxima-onda.jpg`,
  "fig-12-checklist-nao-ative.jpg": `${BASE}images/figuras/fig-12-checklist-nao-ative.jpg`,
};
