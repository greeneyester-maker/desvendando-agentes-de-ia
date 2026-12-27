import { Download, Headphones, Mic, Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CHAPTER_AUDIO, type AudioTrack } from "@/data/audio";
import { claimAudioFocus, releaseAudioFocus } from "@/lib/audioBus";
import { cn } from "@/lib/utils";

interface ChapterAudioPlayerProps {
  chapterId: string;
  chapterLabel: string;
}

type AudioMode = "resumo" | "podcast";
const SPEEDS = [1, 1.25, 1.5, 2] as const;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function ChapterAudioPlayer({ chapterId, chapterLabel }: ChapterAudioPlayerProps) {
  const entry = CHAPTER_AUDIO[chapterId];
  const hasResumo = Boolean(entry?.resumo);
  const hasPodcast = Boolean(entry?.podcast);
  const hasBoth = hasResumo && hasPodcast;

  const [mode, setMode] = useState<AudioMode>(hasResumo ? "resumo" : "podcast");
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [loadError, setLoadError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ownerRef = useRef(Symbol("chapter-audio"));

  // Reseta o modo ao trocar de capítulo
  useEffect(() => {
    const nextEntry = CHAPTER_AUDIO[chapterId];
    setMode(nextEntry?.resumo ? "resumo" : "podcast");
  }, [chapterId]);

  const activeTrack: AudioTrack | undefined =
    mode === "podcast" ? entry?.podcast ?? entry?.resumo : entry?.resumo ?? entry?.podcast;

  // Reseta o estado ao trocar de faixa ou capítulo
  useEffect(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
      el.playbackRate = SPEEDS[speedIdx];
    }
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setLoadError(false);
    releaseAudioFocus(ownerRef.current);
  }, [activeTrack?.src]);

  useEffect(() => {
    return () => releaseAudioFocus(ownerRef.current);
  }, []);

  if (!entry || !activeTrack) return null;

  const speed = SPEEDS[speedIdx];

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
      releaseAudioFocus(ownerRef.current);
      return;
    }
    setLoadError(false);
    claimAudioFocus(ownerRef.current, () => {
      el.pause();
      setPlaying(false);
    });
    el.playbackRate = speed;
    try {
      await el.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      setLoadError(true);
      releaseAudioFocus(ownerRef.current);
    }
  };

  const skip = (delta: number) => {
    const el = audioRef.current;
    if (!el) return;
    const max = Number.isFinite(el.duration) ? el.duration : duration;
    const next = Math.max(0, Math.min(max || 0, el.currentTime + delta));
    el.currentTime = next;
    setCurrentTime(next);
  };

  const seek = (value: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = value;
    setCurrentTime(value);
  };

  const cycleSpeed = () => {
    const nextIdx = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(nextIdx);
    if (audioRef.current) {
      audioRef.current.playbackRate = SPEEDS[nextIdx];
    }
  };

  return (
    <section
      aria-label={`Áudio de ${chapterLabel}`}
      className="mt-5 rounded-xl border border-border bg-card/80 p-4 shadow-xs"
    >
      <audio
        ref={audioRef}
        src={activeTrack.src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          releaseAudioFocus(ownerRef.current);
        }}
        onError={() => {
          setPlaying(false);
          setLoadError(true);
          releaseAudioFocus(ownerRef.current);
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {mode === "podcast" ? <Mic className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
          </span>
          <div>
            <p className="text-sm font-bold leading-tight text-foreground">
              {activeTrack.label}
              <span className="ml-1.5 font-normal text-muted-foreground">· {chapterLabel}</span>
            </p>
            <p className="text-xs text-muted-foreground">{activeTrack.description}</p>
          </div>
        </div>

        {hasBoth && (
          <div className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMode("resumo")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors",
                mode === "resumo"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Headphones className="h-3.5 w-3.5" />
              Resumo
            </button>
            <button
              type="button"
              onClick={() => setMode("podcast")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors",
                mode === "podcast"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Mic className="h-3.5 w-3.5" />
              Podcast
            </button>
          </div>
        )}
      </div>

      <div className="mt-3.5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pausar áudio" : "Ouvir áudio"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => skip(-15)}
          aria-label="Voltar 15 segundos"
          title="Voltar 15s"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => skip(15)}
          aria-label="Avançar 15 segundos"
          title="Avançar 15s"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <RotateCw className="h-3.5 w-3.5" />
        </button>

        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="w-10 shrink-0 text-right font-mono text-[11px] tabular-nums text-muted-foreground">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.5}
            value={Math.min(currentTime, duration || 100)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Progresso do áudio"
            className="h-1.5 w-full cursor-pointer accent-primary"
          />
          <span className="w-10 shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
            {formatTime(duration)}
          </span>
        </div>

        <button
          type="button"
          onClick={cycleSpeed}
          aria-label={`Velocidade ${speed}x`}
          title="Alterar velocidade"
          className="h-8 shrink-0 rounded-md border border-border px-2 font-mono text-xs font-semibold text-foreground transition-colors hover:bg-muted"
        >
          {speed}x
        </button>

        <a
          href={activeTrack.src}
          download={activeTrack.file}
          aria-label="Baixar áudio"
          title="Baixar áudio (.m4a)"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Download className="h-3.5 w-3.5" />
        </a>
      </div>

      {loadError && (
        <p className="mt-2 text-xs text-destructive">
          Não foi possível carregar o arquivo de áudio neste ambiente. No site publicado no GitHub
          Pages, o player funciona normalmente.
        </p>
      )}
    </section>
  );
}
