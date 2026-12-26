"use client";
import { useEffect, useRef, useState } from "react";
import { useMovimento } from "@/lib/movimento";

/**
 * Filme mudo em loop. Só baixa depois da página carregada e perto da tela.
 * Não baixa com economia de dados nem com o movimento desligado.
 */
export function Filme({ video, videoCelular, pausado = false, className = "" }: { video: string; videoCelular?: string | null; pausado?: boolean; className?: string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const mov = useMovimento();
  const [src, setSrc] = useState<string | null>(null);
  const [visivel, setVisivel] = useState(false);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    if (!mov) return setSrc(null);
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let obs: IntersectionObserver | undefined;
    const iniciar = () => {
      obs = new IntersectionObserver(
        ([e]) => {
          setVisivel(e.isIntersecting);
          if (e.isIntersecting) setSrc(window.matchMedia("(max-width: 767px)").matches && videoCelular ? videoCelular : video);
        },
        { rootMargin: "150px" },
      );
      if (caixa.current) obs.observe(caixa.current);
    };
    if (document.readyState === "complete") iniciar();
    else window.addEventListener("load", iniciar, { once: true });
    return () => {
      window.removeEventListener("load", iniciar);
      obs?.disconnect();
    };
  }, [mov, video, videoCelular]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (visivel && !pausado) el.play().catch(() => {});
    else el.pause();
  }, [src, visivel, pausado]);

  return (
    <div ref={caixa} aria-hidden className={`absolute inset-0 ${className}`}>
      {src && (
        <video
          ref={ref}
          src={src}
          autoPlay={!pausado}
          muted
          loop
          playsInline
          tabIndex={-1}
          onPlaying={() => setPronto(true)}
          onError={() => setSrc(null)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${pronto ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
