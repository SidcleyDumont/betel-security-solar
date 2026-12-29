"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Projeto } from "@/content/site";
import { useMovimento } from "@/lib/movimento";

/**
 * Um vídeo por vez, passando sozinho em loop: depois do último, volta ao primeiro. Também aceita dedo, setas, pontos e teclado.
 * Espera o vídeo que a pessoa escolheu terminar, enquanto a pessoa mexe, com o mouse em cima e fora da tela.
 * Para incluir outro vídeo, basta um novo item em `projetos` (content/site.ts) e os dois arquivos dele.
 */
const PASSO = 5000;
const DEPOIS_DE_MEXER = 8000;

export function Carrossel({ itens }: { itens: Projeto[] }) {
  const trilho = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);
  const mov = useMovimento();
  const total = itens.length;
  const grupo = useRef<HTMLDivElement>(null);
  const [parado, setParado] = useState(false);
  const [tocando, setTocando] = useState(false);
  const [sobre, setSobre] = useState(false);
  const [visivel, setVisivel] = useState(false);
  /** Muda a cada gesto da pessoa, para a contagem recomeçar mais longa. */
  const [gesto, setGesto] = useState(0);
  const mexeu = useRef(false);
  const mexer = () => {
    mexeu.current = true;
    setGesto((n) => n + 1);
  };

  const ir = useCallback(
    (i: number) => {
      const el = trilho.current;
      const n = (i + total) % total;
      el?.scrollTo({ left: n * el.clientWidth, behavior: mov ? "smooth" : "instant" });
    },
    [mov, total],
  );

  // Ao girar o celular ou mudar a janela, continua no mesmo vídeo.
  const indice = useRef(0);
  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const obs = new ResizeObserver(() => el.scrollTo({ left: indice.current * el.clientWidth, behavior: "instant" }));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const rolou = () => {
    const el = trilho.current;
    if (!el) return;
    indice.current = Math.round(el.scrollLeft / el.clientWidth);
    setAtual(indice.current);
  };

  useEffect(() => {
    if (!grupo.current) return;
    const obs = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.45 });
    obs.observe(grupo.current);
    return () => obs.disconnect();
  }, []);

  const anda = mov && total > 1 && !parado;
  useEffect(() => {
    if (!anda || tocando || sobre || !visivel) return;
    const t = window.setTimeout(
      () => {
        mexeu.current = false;
        ir(atual + 1);
      },
      mexeu.current ? DEPOIS_DE_MEXER : PASSO,
    );
    return () => window.clearTimeout(t);
  }, [anda, tocando, sobre, visivel, gesto, atual, total, ir]);

  const seta = "grid size-12 place-items-center rounded-full border border-white/40 text-white transition-colors hover:border-solar hover:bg-solar hover:text-tinta lg:size-14";
  return (
    <div
      ref={grupo}
      onPointerDown={mexer}
      onTouchEnd={mexer}
      onPointerEnter={(e) => e.pointerType === "mouse" && setSobre(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setSobre(false)}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Vídeos de trabalhos da Betel"
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        mexer();
        ir(atual + (e.key === "ArrowRight" ? 1 : -1));
      }}
    >
      <ul ref={trilho} onScroll={rolou} className="sem-barra flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
        {itens.map((p, i) => (
          <li key={p.id} inert={i !== atual} aria-label={`${i + 1} de ${total}`} className="w-full shrink-0 snap-start snap-always">
            <div className="faixa grid gap-5 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-20">
              <Video id={p.id} titulo={p.titulo} alt={p.alt} ativo={i === atual} aoTocar={setTocando} aoTerminar={() => { mexeu.current = false; setGesto((n) => n + 1); }} />
              <div>
                <h3 className="text-[clamp(1.9rem,4.4vw,4.8rem)] leading-[0.98] tracking-[-0.035em]">{p.titulo}</h3>
                <p className="mt-3 max-w-[32ch] text-lg text-nevoa lg:mt-5 lg:text-xl">{p.texto}</p>
                {[p.local, p.potencia, p.ano].some(Boolean) && <p className="mt-3 text-lg">{[p.local, p.potencia, p.ano].filter(Boolean).join(", ")}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {total > 1 && (
        <div className="faixa mt-4 flex items-center gap-2 sm:gap-3 lg:mt-10">
          <button type="button" className={seta} onClick={() => ir(atual - 1)} aria-label="Vídeo anterior"><Seta /></button>
          <button type="button" className={seta} onClick={() => ir(atual + 1)} aria-label="Próximo vídeo"><Seta direita /></button>
          <div className="ml-1 flex flex-wrap items-center">
            {itens.map((p, i) => (
              <button key={p.id} type="button" onClick={() => ir(i)} aria-label={`Ir para o vídeo ${i + 1}: ${p.titulo}`} aria-current={i === atual || undefined} className="grid h-11 min-w-7 place-items-center">
                <span className={`block h-2.5 rounded-full transition-all duration-300 ${i === atual ? "w-7 bg-solar" : "w-2.5 bg-white/40"}`} />
              </button>
            ))}
          </div>
          <p aria-live={anda ? "off" : "polite"} className="ml-1 whitespace-nowrap text-nevoa tabular-nums">{atual + 1} de {total}</p>
          {mov && (
            <button type="button" onClick={() => setParado((v) => !v)} aria-label={parado ? "Voltar a passar os vídeos sozinho" : "Parar de passar os vídeos sozinho"} className="grid size-11 place-items-center text-white/70 transition-colors hover:text-solar">
              <span aria-hidden className={parado ? "border-y-[7px] border-l-[11px] border-y-transparent border-l-current" : "h-3.5 w-3 border-x-4 border-current"} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const Seta = ({ direita = false }: { direita?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`size-6 ${direita ? "" : "rotate-180"}`}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Filmagem original, inteira. O arquivo só é pedido no primeiro "Assistir". Pausa ao trocar de vídeo ou sair da tela. */
function Video({ id, titulo, alt, ativo, aoTocar, aoTerminar }: { id: string; titulo: string; alt: string; ativo: boolean; aoTocar: (toca: boolean) => void; aoTerminar: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [pedido, setPedido] = useState(false);
  const [tocando, setTocando] = useState(false);
  const capa = `/images/projetos/${id}.webp`;

  useEffect(() => {
    if (!ativo) ref.current?.pause();
  }, [ativo]);
  useEffect(() => {
    const el = ref.current;
    if (!el || !pedido) return;
    el.play().catch(() => {});
    const obs = new IntersectionObserver(([e]) => !e.isIntersecting && el.pause());
    obs.observe(el);
    return () => obs.disconnect();
  }, [pedido]);

  const alternar = () => {
    const el = ref.current;
    if (!pedido) setPedido(true);
    else if (el?.paused) el.play().catch(() => {});
    else el?.pause();
  };
  return (
    <div className="relative h-[min(47svh,34rem)] overflow-hidden bg-noite lg:h-[min(60svh,44rem)]">
      <img src={capa} alt="" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl" />
      <img src={capa} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
      <video
        ref={ref}
        src={pedido ? `/videos/projetos/${id}.mp4` : undefined}
        muted
        playsInline
        preload="none"
        aria-label={titulo}
        onPlay={() => aoTocar(true)}
        onPlaying={() => setTocando(true)}
        onEnded={aoTerminar}
        onError={() => aoTocar(false)}
        onPause={() => {
          setTocando(false);
          aoTocar(false);
        }}
        className="absolute inset-0 h-full w-full object-contain"
      />
      <button type="button" onClick={alternar} className="absolute bottom-0 left-0 min-h-14 bg-white px-7 font-semibold text-tinta transition-colors hover:bg-solar" aria-label={`${tocando ? "Pausar" : "Assistir"}: ${titulo}`}>
        {tocando ? "Pausar" : "Assistir"}
      </button>
    </div>
  );
}
