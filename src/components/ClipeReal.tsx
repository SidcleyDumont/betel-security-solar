"use client";
import { useRef, useState } from "react";

/** Filmagem original, inteira, no formato em que foi gravada. Só baixa o vídeo quando a pessoa pede. */
export function ClipeReal({ id, titulo, formato }: { id: string; titulo: string; formato: "vertical" | "horizontal" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const alternar = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };
  return (
    <div className="relative">
      <video
        ref={ref}
        src={`/videos/projetos/${id}.mp4`}
        poster={`/images/projetos/${id}.webp`}
                muted
        loop
        playsInline
        preload="none"
        aria-label={titulo}
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        className={`w-full bg-noite object-contain ${formato === "vertical" ? "aspect-[9/16]" : "aspect-video"}`}
      />
      <button type="button" onClick={alternar} className="absolute bottom-0 left-0 min-h-14 bg-white px-7 font-semibold text-tinta transition-colors hover:bg-solar" aria-label={`${tocando ? "Pausar" : "Assistir"}: ${titulo}`}>
        {tocando ? "Pausar" : "Assistir"}
      </button>
    </div>
  );
}
