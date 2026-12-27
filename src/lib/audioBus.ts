/**
 * Coordena os players de áudio do livro para garantir que apenas um toque por vez.
 */
type StopCallback = () => void;

let currentStop: StopCallback | null = null;
let currentOwner: symbol | null = null;

export function claimAudioFocus(owner: symbol, onStop: StopCallback) {
  if (currentOwner && currentOwner !== owner && currentStop) {
    currentStop();
  }
  currentOwner = owner;
  currentStop = onStop;
}

export function releaseAudioFocus(owner: symbol) {
  if (currentOwner === owner) {
    currentOwner = null;
    currentStop = null;
  }
}
