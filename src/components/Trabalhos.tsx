"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { Projeto } from "@/content/site";
import { Icone } from "./Icones";

/** Vídeos reais em cards. O arquivo só é baixado ao clicar, e só um toca por vez. */
export function Trabalhos({ titulo, texto, itens }: { titulo: string; texto?: string; itens: Projeto[] }) {
  const [ativo, setAtivo] = useState<string | null>(null);
  const um = itens.length === 1;
  return (
    <section id="trabalhos" aria-labelledby="t-trabalhos" className="bg-white py-14 lg:py-20">
      <div className={`conteudo ${um ? "grid gap-x-16 md:grid-cols-2 md:items-center" : ""}`}>
        <div>
          <h2 id="t-trabalhos" className="t-secao">{titulo}</h2>
          {texto && <p className="mt-4 max-w-[60ch] text-lg text-ardosia">{texto}</p>}
        </div>
        <ul className={`mt-8 grid gap-6 lg:mt-10 ${um ? "max-w-md" : "md:grid-cols-3"}`}>
          {itens.map((p) => <Trabalho key={p.id} projeto={p} ativo={ativo === p.id} tocar={() => setAtivo(p.id)} />)}
        </ul>
      </div>
    </section>
  );
}

function Trabalho({ projeto: p, ativo, tocar }: { projeto: Projeto; ativo: boolean; tocar: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const dados = [p.local, p.potencia, p.ano].filter(Boolean).join(", ");

  useEffect(() => {
    const el = video.current;
    if (!ativo || !el) return;
    el.focus({ preventScroll: true });
    el.play().catch(() => {});
    const obs = new IntersectionObserver(([e]) => !e.isIntersecting && el.pause());
    obs.observe(el);
    return () => obs.disconnect();
  }, [ativo]);

  return (
    <li className="card surgir group">
      <div className="relative aspect-square md:aspect-[4/5] overflow-hidden bg-noite">
        {ativo ? (
          <video ref={video} src={`/videos/projetos/${p.id}.mp4`} poster={`/images/projetos/${p.id}.webp`} controls muted playsInline aria-label={p.titulo} className="h-full w-full object-contain" />
        ) : (
          <button type="button" onClick={tocar} aria-label={`Assistir: ${p.titulo}`} className="absolute inset-0 h-full w-full">
            <img src={`/images/projetos/${p.id}.webp`} alt={p.alt} width={576} height={1024} loading="lazy" className="card-foto h-full w-full object-cover" />
            <span className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 font-semibold text-verde transition-colors group-hover:bg-verde group-hover:text-white">
              <Icone nome="play" className="size-5" />Assistir
            </span>
          </button>
        )}
      </div>
      <div className="p-6">
        <h3 className="t-card">{p.titulo}</h3>
        <p className="mt-2 text-ardosia">{p.texto}</p>
        {dados && <p className="mt-2 font-medium">{dados}</p>}
      </div>
    </li>
  );
}
