"use client";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Sequencia } from "@/lib/midia";
import { definirMovimento, useMovimento } from "@/lib/movimento";
import { carregarQuadros } from "@/lib/quadros";
import { linkWhatsapp } from "@/content/site";
import { Filme } from "./Filme";
import { IconeWhatsapp } from "./Whatsapp";

type Props = {
  imagem: string;
  imagemCelular: string | null;
  video: string;
  videoCelular: string | null;
  webm: string | null;
  webmCelular: string | null;
  descida: Sequencia | null;
  descidaCelular: Sequencia | null;
};

const suave = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Pontos do percurso, em fração da rolagem da abertura. */
const TROCA = [0.27, 0.42] as const;
const DESCE = [0.27, 0.94] as const;
const FECHA = [0.55, 0.84] as const;

/**
 * Filme em loop no topo. A rolagem avança, passa para a vista de cima dos painéis e os fecha no número instalado.
 * Sem a sequência da descida, a abertura fica no filme e o número aparece na seção seguinte.
 */
export function Abertura({ imagem, imagemCelular, video, videoCelular, webm, webmCelular, descida, descidaCelular }: Props) {
  const ref = useRef<HTMLElement>(null);
  const mov = useMovimento();
  const [pausado, setPausado] = useState(false);
  // Na primeira visita, o filme espera a animação da logo, para começar pela primeira cena.
  const [espera, setEspera] = useState(false);
  useEffect(() => {
    const raiz = document.documentElement;
    const ver = () => setEspera(raiz.dataset.espera === "sim");
    const obs = new MutationObserver(ver);
    obs.observe(raiz, { attributes: true, attributeFilter: ["data-espera"] });
    ver();
    return () => obs.disconnect();
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const longa = !!descida;
  // Depois da troca de cena o filme fica escondido e não precisa continuar tocando.
  const [coberto, setCoberto] = useState(false);
  useMotionValueEvent(p, "change", (v) => setCoberto(longa && v > TROCA[1] + 0.03));
  const f = longa ? 0.6 : 1;
  const sai = useTransform(p, [0.04 * f, 0.3 * f], [1, 0]);
  const sobe = useTransform(p, [0.04 * f, 0.3 * f], ["0vh", "-14vh"]);
  const visivel = useTransform(p, (v) => (v > 0.3 * f ? "hidden" : "visible"));
  const frase = useTransform(p, longa ? [0.25, 0.34, 0.48, 0.56] : [0.42, 0.66, 0.99, 1], [0, 1, 1, longa ? 0 : 1]);
  const chega = useTransform(p, longa ? [0.25, 0.34, 0.48, 0.56] : [0.42, 0.66, 0.99, 1], ["9vh", "0vh", "0vh", longa ? "-7vh" : "0vh"]);
  const escala = useTransform(p, [0, 1], longa ? [1, 1.9] : [1, 1.16]);
  const escurece = useTransform(p, longa ? [0.2, 0.34, 0.46, 0.58] : [0.05, 0.6, 0.99, 1], longa ? [0, 0.42, 0.42, 0] : [0, 0.55, 0.55, 0.55]);
  const veu = useTransform(p, longa ? [0.12, 0.3] : [0.99, 1], [1, longa ? 0 : 1]);
  const legenda = useTransform(p, [0.75, 0.84], [0, 1]);
  const legendaY = useTransform(p, [0.75, 0.84], ["2.5rem", "0rem"]);

  return (
    <section id="inicio" ref={ref} className={`relative h-svh bg-tinta text-white ${longa ? "mov:h-[400svh] mov:max-lg:h-[340svh]" : "mov:h-[230svh]"}`}>
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden">
        <motion.div className="absolute inset-0 origin-[52%_38%]" style={mov ? { scale: escala } : undefined}>
          <div className="aproximar absolute inset-x-0 bottom-0 top-0 origin-[52%_38%]">
            <picture>
              {imagemCelular && <source media="(max-width: 767px)" srcSet={imagemCelular} width={720} height={1280} />}
              <img src={imagem} alt="" width={1600} height={900} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[60%_0%]" />
            </picture>
            <Filme video={video} videoCelular={videoCelular} webm={webm} webmCelular={webmCelular} pausado={pausado || coberto || espera} className="[&_video]:object-[60%_0%]" />
          </div>
        </motion.div>
        {mov && descida && <Descida computador={descida} celular={descidaCelular ?? descida} progresso={p} />}
        <motion.div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#07090df5_0%,#07090dbf_30%,#07090d59_52%,#07090d14_68%,#07090d00_82%)]" style={mov ? { opacity: veu } : undefined} />
        <motion.div aria-hidden className="absolute inset-0 bg-tinta" style={{ opacity: mov ? escurece : 0 }} />
        <div aria-hidden className="cortina pointer-events-none absolute inset-0 bg-tinta" />

        <motion.div className="faixa absolute inset-x-0 bottom-0 pb-8 lg:pb-14" style={mov ? { opacity: sai, y: sobe, visibility: visivel } : undefined}>
          <h1 className="text-[clamp(1.6rem,min(8.6vw,5.2svh),4.2rem)] uppercase leading-[0.98] tracking-[-0.04em] lg:whitespace-nowrap lg:text-[min(6.35vw,13vh,7.4rem)]">
            {[["Energia e", "tecnologia"], ["a favor do", "seu negócio."]].map((par, l) => (
              <span key={l} className="block">
                {par.map((t, i) => (
                  <span key={t}>
                    <span className="linha" style={{ "--i": l * 2 + i } as React.CSSProperties}><span>{t}</span></span>
                    {i === 0 && " "}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div className="chegar mt-4 flex flex-col gap-5 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[38ch] text-base leading-snug sm:text-lg text-[#e4e8ee] lg:text-[1.35rem]">
              Soluções integradas em energia solar, mobilidade elétrica e segurança eletrônica.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
              <a href={linkWhatsapp} target="_blank" rel="noopener noreferrer" className="botao gap-2.5"><IconeWhatsapp className="size-5" />Falar com a Betel</a>
              <a href="#solucoes" className="elo">Conhecer nossas soluções</a>
            </div>
          </div>
        </motion.div>

        {mov && (
          <motion.p style={{ opacity: frase, y: chega }} className="faixa titulo pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 font-medium">
            <span className="block max-w-[17ch]">Desde 2004. Hoje, energia, tecnologia e segurança.</span>
          </motion.p>
        )}

        {mov && longa && (
          <>
            <h2 className="sr-only">Mais de 2,3 MW instalados em energia solar fotovoltaica</h2>
            <motion.div style={{ opacity: legenda, y: legendaY }} className="faixa legenda-numero absolute inset-x-0 flex flex-col gap-5 text-tinta lg:flex-row lg:items-end lg:justify-between">
              <p aria-hidden className="max-w-[18ch] text-[clamp(1.6rem,3.3vw,3.4rem)] font-medium leading-[1.04] tracking-tight">instalados em energia solar fotovoltaica</p>
              <p className="max-w-[34ch] text-lg text-ardosia lg:text-xl">Projeto e instalação para residências e indústrias. Empresa em atividade desde 2004.</p>
            </motion.div>
          </>
        )}

        <motion.div className="absolute left-(--margem) top-[calc(var(--barra)+0.75rem)] z-10" style={mov ? { opacity: sai, visibility: visivel } : undefined}>
          <button
            type="button"
            onClick={() => (mov ? setPausado((v) => !v) : definirMovimento(true))}
            className="flex min-h-12 min-w-12 items-center gap-2.5 rounded-[2px] bg-tinta/55 px-4 text-[0.95rem] font-medium text-white transition-colors hover:bg-tinta"
          >
            <span aria-hidden className={mov && !pausado ? "h-3.5 w-3 border-x-4 border-current" : "border-y-[7px] border-l-[11px] border-y-transparent border-l-current"} />
            {mov ? (pausado ? "Reproduzir filme" : "Pausar filme") : "Ativar movimento"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/** Duas telas: a descida da câmera e, por cima, um campo branco vazado pelos algarismos. */
function Descida({ computador, celular, progresso }: { computador: Sequencia; celular: Sequencia; progresso: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const cena = useRef<HTMLCanvasElement>(null);
  const numero = useRef<HTMLCanvasElement>(null);
  const estado = useRef({ imgs: [] as (HTMLImageElement | undefined)[], total: 1, visto: 0, raf: 0, ultimo: -1 });

  const pintar = useCallback(() => {
    const e = estado.current;
    const c = cena.current;
    const n = numero.current;
    if (!c || !n) return;
    const p = e.visto;

    // Câmera
    const alvo = Math.round(Math.min(1, Math.max(0, (p - DESCE[0]) / (DESCE[1] - DESCE[0]))) * (e.total - 1));
    let img: HTMLImageElement | undefined;
    let i = alvo;
    for (let d = 0; d < e.total && !img; d++) {
      img = e.imgs[alvo - d];
      i = alvo - d;
      if (!img) {
        img = e.imgs[alvo + d];
        i = alvo + d;
      }
    }
    c.style.opacity = img ? String(suave(TROCA[0], TROCA[1], p)) : "0";
    if (img && i !== e.ultimo) {
      e.ultimo = i;
      const k = Math.max(c.width / img.width, c.height / img.height);
      const w = img.width * k;
      const h = img.height * k;
      c.getContext("2d")!.drawImage(img, (c.width - w) * 0.6, (c.height - h) / 2, w, h);
      c.dataset.quadro = String(i);
    }

    // Número: começa com a tela inteira dentro do cruzamento do "+" e recua até caber.
    const ctx = n.getContext("2d")!;
    const { width: W, height: H } = n;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    n.dataset.fechado = "0";
    if (p <= FECHA[0]) return;
    const t = Math.min(1, (p - FECHA[0]) / (FECHA[1] - FECHA[0]));
    const estilo = getComputedStyle(n);
    const fs = parseFloat(estilo.fontSize) * (W / n.clientWidth);
    ctx.font = `700 ${fs}px ${estilo.fontFamily}`;
    ctx.textBaseline = "alphabetic";
    const letras = [..."+2,3 MW"].map((l) => ({ l, w: ctx.measureText(l).width - fs * 0.065 }));
    const larg = letras.reduce((s, x) => s + x.w, 0) + fs * 0.065;
    const m = ctx.measureText("+");
    const x0 = (W - larg) / 2;
    const base = H * (parseFloat(estilo.getPropertyValue("--meio")) || 0.44) + fs * 0.35;
    const fx = x0 + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
    const fy = base - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    const s0 = 1.15 * Math.max(H / (0.12 * fs), W / (0.42 * fs));
    const u = 1 - (1 - t) ** 2;
    const s = Math.exp(Math.log(s0) * (1 - u));
    const r = (s - 1) / (s0 - 1);
    const cx = fx + (W / 2 - fx) * Math.sqrt(r);
    const cy = fy + (H / 2 - fy) * Math.sqrt(r);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "destination-out";
    ctx.setTransform(s, 0, 0, s, cx - fx * s, cy - fy * s);
    let x = x0;
    for (const { l, w } of letras) {
      ctx.fillText(l, x, base);
      x += w;
    }
    ctx.globalCompositeOperation = "source-over";
    if (t === 1) n.dataset.fechado = "1";
  }, []);

  /** Segue a rolagem com uma pequena inércia, para a roda do mouse não dar saltos. */
  const seguir = useCallback(() => {
    const e = estado.current;
    if (e.raf) return;
    let antes = performance.now();
    const passo = (agora: number) => {
      const falta = progresso.get() - e.visto;
      e.visto += Math.abs(falta) < 0.0004 ? falta : falta * (1 - Math.exp(-(agora - antes) / 90));
      antes = agora;
      pintar();
      e.raf = e.visto === progresso.get() ? 0 : requestAnimationFrame(passo);
    };
    e.raf = requestAnimationFrame(passo);
  }, [pintar, progresso]);
  useMotionValueEvent(progresso, "change", seguir);

  useEffect(() => {
    const e = estado.current;
    const estreita = window.matchMedia("(max-width: 767px)").matches;
    const seq = estreita ? celular : computador;
    e.total = seq.total;
    e.visto = progresso.get();
    const medir = () => {
      for (const c of [cena.current, numero.current]) {
        if (!c) continue;
        const dpr = Math.min(window.devicePixelRatio || 1, c === cena.current ? 1.25 : 2);
        const [w, h] = [Math.round(c.clientWidth * dpr), Math.round(c.clientHeight * dpr)];
        if (c.width !== w || c.height !== h) [c.width, c.height] = [w, h];
      }
      e.ultimo = -1;
      pintar();
    };
    medir();
    document.fonts.ready.then(medir);
    const obs = new ResizeObserver(medir);
    if (cena.current) obs.observe(cena.current);

    // No carregamento vem um quadro a cada quatro; o restante só quando a pessoa começa a rolar.
    let parar = () => {};
    const baixar = (passo: number) => {
      if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
      parar();
      parar = carregarQuadros(
        seq.total,
        (i) => `${seq.pasta}/${String(i).padStart(3, "0")}.webp`,
        (i, img) => {
          e.imgs[i] = img;
          e.ultimo = -1;
          if (!e.raf) pintar();
        },
        passo,
        (i) => !!e.imgs[i],
      );
    };
    const comecar = () => baixar(progresso.get() > 0 ? 1 : 4);
    if (document.readyState === "complete") comecar();
    else window.addEventListener("load", comecar, { once: true });
    const completar = () => baixar(1);
    window.addEventListener("scroll", completar, { once: true, passive: true });
    return () => {
      parar();
      window.removeEventListener("load", comecar);
      window.removeEventListener("scroll", completar);
      obs.disconnect();
      cancelAnimationFrame(e.raf);
      e.raf = 0;
      e.imgs = [];
    };
  }, [celular, computador, pintar, progresso]);

  return (
    <div aria-hidden className="absolute inset-0">
      <canvas ref={cena} id="descida" className="absolute inset-0 h-full w-full opacity-0" />
      <canvas ref={numero} id="numero" className="numero absolute inset-0 h-full w-full" />
    </div>
  );
}
