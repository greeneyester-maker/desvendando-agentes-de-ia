/**
 * Mapa de áudios do Livro 4 (arquivos .m4a em public/audio/).
 * Caminhos relativos via import.meta.env.BASE_URL: funcionam em
 * npm run dev, no GitHub Pages e no build local.
 */

const BASE = import.meta.env.BASE_URL;

export interface AudioTrack {
  file: string;
  src: string;
  label: string;
  description: string;
}

export interface ChapterAudio {
  resumo?: AudioTrack;
  podcast?: AudioTrack;
}

function track(file: string, label: string, description: string): AudioTrack {
  return {
    file,
    src: `${BASE}audio/${file}`,
    label,
    description,
  };
}

export const CHAPTER_AUDIO: Record<string, ChapterAudio> = {
  prefacio: {
    resumo: track(
      "resumo_desvendando_AI_cap00_prefacio.m4a",
      "Resumo em áudio",
      "Ouça a síntese falada do Prefácio antes ou depois da leitura.",
    ),
  },
  "capitulo-1": {
    resumo: track(
      "resumo_desvendando_AI_cap01.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 1.",
    ),
  },
  "capitulo-2": {
    resumo: track(
      "resumo_desvendando_AI_cap02.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 2.",
    ),
  },
  "capitulo-3": {
    resumo: track(
      "resumo_desvendando_AI_cap03.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 3.",
    ),
  },
  "capitulo-4": {
    resumo: track(
      "resumo_desvendando_AI_cap04.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 4.",
    ),
  },
  "capitulo-5": {
    resumo: track(
      "resumo_desvendando_AI_cap05.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 5.",
    ),
    podcast: track(
      "podcast_desvendando_AI_cap05.m4a",
      "Podcast do capítulo",
      "Conversa aprofundada sobre os temas do Capítulo 5.",
    ),
  },
  "capitulo-6": {
    resumo: track(
      "resumo_desvendando_AI_cap06.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 6.",
    ),
  },
  "capitulo-7": {
    resumo: track(
      "resumo_desvendando_AI_cap07.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 7.",
    ),
  },
  "capitulo-8": {
    resumo: track(
      "resumo_desvendando_AI_cap08.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 8.",
    ),
  },
  "capitulo-9": {
    resumo: track(
      "resumo_desvendando_AI_cap09.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 9.",
    ),
  },
  "capitulo-10": {
    resumo: track(
      "resumo_desvendando_AI_cap10.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 10.",
    ),
  },
  "capitulo-11": {
    resumo: track(
      "resumo_desvendando_AI_cap11.m4a",
      "Resumo em áudio",
      "Síntese falada dos pontos centrais do Capítulo 11.",
    ),
  },
};
