/**
 * Mapa de ilustrações do volume (SVG/PNG em public/images/figuras).
 * Este volume começa sem figuras — o mapa é preenchido quando novas
 * ilustrações entrarem (mesmo padrão dos volumes anteriores).
 * Caminhos relativos via import.meta.env.BASE_URL: funcionam em
 * npm run dev, no GitHub Pages e no ABRIR-O-LIVRO local.
 */

const BASE = import.meta.env.BASE_URL;

export const FIGURE_SOURCES: Record<string, string> = {};