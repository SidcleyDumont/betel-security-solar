"use client";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { Filme } from "./Filme";

export type Quadro = { id: string; imagem: string; alt: string; posicao: string; inteira?: boolean; video?: string | null; borda?: string };

/** No computador, fundo único: fica parado enquanto os textos passam, e uma imagem se transforma na outra. No celular, cada cena traz a sua. */
export function Palco({ quadros, children }: { quadros: Quadro[]; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pos = useTransform(scrollYProgress, (v) => v * (quadros.length - 1));
  return (
    <div ref={ref} className="relative bg-tinta text-white">
      <div aria-hidden className="absolute inset-0 hidden mov:lg:block">
        <div className="sticky top-(--barra) h-[calc(100svh-var(--barra))] overflow-hidden">
          {quadros.map((q, i) => <Camada key={q.id} q={q} i={i} pos={pos} />)}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,#07090d_38%,#07090db3_55%,#07090d1a_80%)] lg:[mask-image:linear-gradient(to_bottom,transparent_4%,#000_36%)] lg:bg-[linear-gradient(to_right,#07090dd9,#07090d80_38%,#07090d00_66%),linear-gradient(to_top,#07090d,#07090d00_50%)]" />
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

function Camada({ q, i, pos }: { q: Quadro; i: number; pos: MotionValue<number> }) {
  // A que chega cobre a anterior; as duas avançam juntas, como um único movimento de câmera.
  const opacity = useTransform(pos, i === 0 ? [0, 0.35, 0.8] : [i - 0.75, i - 0.25, i + 0.8], i === 0 ? [1, 1, 1] : [0, 1, 1]);
  const scale = useTransform(pos, [i - 0.8, i, i + 0.8], [1, 1.05, 1.16]);
  // O filme para quando a cena seguinte já o cobriu.
  const [coberta, setCoberta] = useState(false);
  useMotionValueEvent(pos, "change", (v) => setCoberta(v > i + 0.8));
  return (
    <motion.div style={{ opacity, scale }} data-camada={q.id} className="absolute inset-0 bg-tinta">
      <ImagemCena q={{ ...q, alt: "" }} />
      {q.video && <Filme video={q.video} pausado={coberta} className={`max-lg:bottom-auto max-lg:h-[62%] [&_video]:object-cover ${q.posicao.replace("object-", "[&_video]:object-")}`} />}
    </motion.div>
  );
}

/** Produtos ficam à direita, com a borda dissolvida, para o título ter área livre. */
export function ImagemCena({ q, className = "" }: { q: Quadro; className?: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={q.imagem}
      alt={q.alt}
      width={1920}
      height={1080}
      loading="lazy"
      className={`absolute right-0 top-0 h-full w-full object-cover max-lg:h-[62%] ${q.inteira ? "" : `lg:w-[74%] ${q.borda ?? "lg:[mask-image:linear-gradient(to_right,transparent,#000_38%)]"}`} ${q.posicao} ${className}`}
    />
  );
}
