import { useSyncExternalStore } from "react";

/**
 * Store genérico de respostas interativas (QuestionBlock) salvas no localStorage
 * do leitor, espelhadas em memória para manter os campos sincronizados.
 */

const STORAGE_PREFIX = "livro4-resp-";
let values: Record<string, string> = {};

function readFromStorage(key: string): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(STORAGE_PREFIX + key) ?? "";
  } catch {
    return "";
  }
}

const listeners = new Set<() => void>();

function emit(): void {
  for (const l of listeners) l();
}

export function getAnswer(key: string): string {
  if (!(key in values)) {
    values[key] = readFromStorage(key);
  }
  return values[key] ?? "";
}

export function setAnswer(key: string, value: string): void {
  values[key] = value;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, value);
  } catch {
    /* armazenamento indisponível: resposta fica só na sessão */
  }
  emit();
}

export function clearAnswers(): void {
  for (const k of Object.keys(values)) {
    values[k] = "";
    try {
      window.localStorage.removeItem(STORAGE_PREFIX + k);
    } catch {
      /* ignorado */
    }
  }
  emit();
}

/** Texto pronto para área de transferência com as respostas preenchidas. */
export function formatAnswers(): string {
  const entries = Object.entries(values).filter(([, v]) => v.trim().length > 0);
  if (entries.length === 0) return "(sem respostas preenchidas)";
  return entries.map(([k, v]) => `${k}\n${v.trim()}`).join("\n\n");
}

export async function copyAnswers(): Promise<boolean> {
  const text = formatAnswers();
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export function useAnswer(key: string): string {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    () => getAnswer(key),
    () => "",
  );
}
