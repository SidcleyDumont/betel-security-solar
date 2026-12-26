"use client";
import { useRef } from "react";
import type { Projeto } from "@/content/site";

/**
 * Painel de tela cheia por obra: três momentos inteiros do mesmo vídeo vertical, lado a lado.
 * PREPARADO e desligado. Entra no ar quando o projeto recebe `momentos: true` em content/site.ts.
 */
export function PainelProjeto({ p, children }: { p: Projeto; children: React.ReactNode }) {
  const caixa = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const abrir = () => {
    caixa.current?.showModal();
    video.current?.play().catch(() => {});
  };
  return (
    <div className="relative">
      <button type="button" onClick={abrir} aria-label={`Assistir: ${p.titulo}`} className="relative block w-full">
        <span className="mx-auto flex w-full snap-x snap-mandatory gap-1 overflow-x-auto lg:h-[calc(100svh-var(--barra))] lg:justify-center lg:overflow-hidden">
          {[1, 2, 3].map((n) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img key={n} src={`/images/projetos/${p.id}/${n}.webp`} alt="" width={1080} height={1920} loading="lazy" className="aspect-[9/16] h-auto w-[82vw] shrink-0 snap-center bg-noite object-contain lg:h-full lg:w-auto lg:shrink" />
          ))}
        </span>
        <span aria-hidden className="absolute bottom-0 right-0 bg-white px-7 py-4 font-semibold text-tinta lg:right-12">Assistir</span>
      </button>
      <div className="faixa py-8 lg:py-10">{children}</div>
      <dialog ref={caixa} aria-label={p.titulo} onClose={() => video.current?.pause()} className="m-auto max-h-none max-w-none bg-transparent backdrop:bg-tinta/95">
        <video ref={video} src={`/videos/projetos/${p.id}.mp4`} controls muted loop playsInline preload="none" className="max-h-[88svh] max-w-[94vw]" />
        <button type="button" onClick={() => caixa.current?.close()} className="mt-2 min-h-11 w-full bg-white font-semibold text-tinta">Fechar</button>
      </dialog>
    </div>
  );
}
