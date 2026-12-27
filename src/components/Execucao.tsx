"use client";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Filme } from "./Filme";
import { useMovimento } from "@/lib/movimento";
import { etapas, QUADROS_POR_ETAPA as N } from "@/content/site";

const TOTAL = etapas.length * N;
const caminho = (i: number) => `/images/execucao/${etapas[Math.floor(i / N)].id}/${String(i % N).padStart(2, "0")}.webp`;

export function Execucao({ terreno }: { terreno: string | null }) {
  const mov = useMovimento();
  return (
    <section id="execucao" aria-labelledby="t-execucao" className="relative z-10 bg-white text-tinta encosta">
      <div className="faixa pt-8 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
          <h2 id="t-execucao" className="titulo surgir max-w-[9ch]">O trabalho começa no chão</h2>
          {terreno && (
            <figure className="surgir">
              <div className="relative aspect-video overflow-hidden bg-noite">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/cenas/terreno.webp" srcSet="/images/cenas/terreno-720.webp 720w, /images/cenas/terreno.webp 1120w" sizes="(max-width: 1023px) calc(100vw - 2.5rem), 56vw" alt="Vista aérea de um terreno aberto ao amanhecer" width={1120} height={630} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <Filme video={terreno} />
              </div>
              <figcaption className="mt-3 text-sm text-ardosia">Imagem ilustrativa, feita com inteligência artificial. Não mostra uma obra da Betel.</figcaption>
            </figure>
          )}
        </div>
        <p className="surgir max-w-[36ch] pb-6 pt-9 text-[clamp(1.4rem,2.2vw,2.2rem)] font-medium leading-[1.15] tracking-tight lg:pb-12 lg:pt-20">
          Filmagens reais da Betel, em campo e na montagem elétrica. As imagens reúnem registros distintos.
        </p>
      </div>
      {mov ? <Rolagem /> : <Parado />}
    </section>
  );
}

function Parado() {
  return (
    <ol className="faixa grid gap-x-6 gap-y-12 pb-28 sm:grid-cols-2 lg:grid-cols-4">
      {etapas.map((e) => (
        <li key={e.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/execucao/${e.id}/12.webp`} alt={e.alt} width={432} height={768} loading="lazy" className="h-auto w-full" />
          <h3 className="mt-5 text-2xl">{e.titulo}</h3>
          <p className="mt-2 text-ardosia">{e.texto}</p>
        </li>
      ))}
    </ol>
  );
}

function Rolagem() {
  const trilho = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const fundo = useRef<HTMLCanvasElement>(null);
  const imagens = useRef<(HTMLImageElement | undefined)[]>([]);
  const alvo = useRef(0);
  const [ativa, setAtiva] = useState(0);
  const { scrollYProgress } = useScroll({ target: trilho, offset: ["start start", "end end"] });

  const desenhar = useCallback(() => {
    const ctx = tela.current?.getContext("2d");
    if (!ctx) return;
    // Usa o quadro carregado mais próximo, sem sair da etapa atual.
    const inicio = Math.floor(alvo.current / N) * N;
    for (let d = 0; d < N; d++) {
      for (const i of [alvo.current - d, alvo.current + d]) {
        const img = i >= inicio && i < inicio + N ? imagens.current[i] : undefined;
        if (img) {
          ctx.drawImage(img, 0, 0, 432, 768);
          // O mesmo quadro, minúsculo e desfocado, vira a luz do ambiente.
          fundo.current?.getContext("2d")?.drawImage(img, 0, 0, 27, 48);
          tela.current!.dataset.quadro = String(i);
          return;
        }
      }
    }
  }, []);

  const ir = useCallback(
    (p: number) => {
      alvo.current = Math.min(TOTAL - 1, Math.max(0, Math.floor(p * TOTAL)));
      setAtiva(Math.floor(alvo.current / N));
      desenhar();
    },
    [desenhar],
  );
  useMotionValueEvent(scrollYProgress, "change", ir);

  useEffect(() => {
    let vivo = true;
    const passo = window.matchMedia("(max-width: 767px)").matches ? 2 : 1;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        ir(scrollYProgress.get());
        const ordem: number[] = [];
        for (const salto of [N / 2, 4, 2, 1]) {
          if (salto < passo) continue;
          for (let i = 0; i < TOTAL; i += salto) if (!ordem.includes(i)) ordem.push(i);
        }
        const proxima = () => {
          const i = ordem.shift();
          if (i === undefined || !vivo) return;
          const img = new Image();
          img.onload = () => {
            if (!vivo) return;
            imagens.current[i] = img;
            desenhar();
            proxima();
          };
          img.onerror = proxima;
          img.src = caminho(i);
        };
        for (let k = 0; k < 6; k++) proxima();
      },
      { rootMargin: "200px 0px" },
    );
    if (trilho.current) obs.observe(trilho.current);
    return () => {
      vivo = false;
      obs.disconnect();
    };
  }, [desenhar, ir, scrollYProgress]);

  const pular = (i: number) => {
    const el = trilho.current;
    if (!el) return;
    const topo = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: topo + ((i + 0.45) / etapas.length) * (el.offsetHeight - window.innerHeight) });
  };

  return (
    <div ref={trilho} className="relative h-[340svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={fundo} width={27} height={48} aria-hidden className="absolute inset-[-15%] h-[130%] w-[130%] opacity-70 blur-3xl" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,#ffffff_4%,#ffffffb3_30%,#ffffffe6_70%,#ffffff)] lg:bg-[linear-gradient(to_bottom,#ffffff_2%,#ffffff00_30%,#ffffff00_75%,#ffffff),linear-gradient(to_right,#fffffff2,#ffffffc4_55%,#ffffff80)]" />
        <div className="faixa relative flex h-full flex-col items-center gap-6 pb-6 pt-[calc(var(--barra)+1rem)] lg:grid lg:grid-cols-[1fr_auto] lg:gap-20 lg:pb-8">
          <div className="order-2 flex w-full shrink-0 flex-col lg:order-1 lg:h-full lg:justify-between lg:pb-4 lg:pt-10">
            <div className="relative h-40 lg:h-[24rem]">
              {etapas.map((e, i) => (
                <div
                  key={e.id}
                  aria-hidden={i !== ativa}
                  className={`absolute inset-0 transition-[opacity,translate] duration-700 ease-firme ${
                    i === ativa ? "opacity-100" : i < ativa ? "-translate-y-10 opacity-0" : "translate-y-10 opacity-0"
                  }`}
                >
                  <h3 className="max-w-[11ch] text-[clamp(1.9rem,6.2vw,6.6rem)] leading-[0.95] tracking-[-0.035em] max-lg:max-w-none">{e.titulo}</h3>
                  <p className="mt-3 max-w-[36ch] text-ardosia lg:mt-7 lg:text-xl">{e.texto}</p>
                </div>
              ))}
            </div>
            <ol className="hidden grid-cols-4 gap-4 lg:grid">
              {etapas.map((e, i) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => pular(i)}
                    aria-current={i === ativa ? "step" : undefined}
                    className={`min-h-16 w-full border-t-2 pt-3 text-left text-sm transition-colors duration-500 ${
                      i === ativa ? "border-solar text-tinta" : "border-tinta/20 text-ardosia hover:text-tinta"
                    }`}
                  >
                    {e.titulo}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="order-1 aspect-[9/16] min-h-0 flex-1 lg:order-2 lg:h-full lg:flex-none">
            <canvas ref={tela} width={432} height={768} role="img" aria-label={etapas[ativa].alt} className="h-full w-full bg-noite" />
          </div>
        </div>
      </div>
    </div>
  );
}
