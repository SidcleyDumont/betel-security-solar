"use client";
import { useEffect, useState } from "react";
import { scriptVinheta } from "@/lib/script-vinheta";

const links = [
  ["#solucoes", "Soluções"],
  ["#projetos", "Projetos"],
  ["#intelbras", "Intelbras"],
  ["#empresa", "Empresa"],
] as const;

/**
 * Barra branca, a cor de fundo da logo original. Na primeira visita ela nasce como um campo
 * que ocupa a tela, apresenta a marca e se recolhe até o topo. A animação fica em globals.css.
 */
export function Topo({ logo, vinheta }: { logo: React.ReactNode; vinheta: Vinheta | null }) {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const ver = () => setRolou(window.scrollY > 80);
    ver();
    window.addEventListener("scroll", ver, { passive: true });
    return () => window.removeEventListener("scroll", ver);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const baixo = rolou || aberto;
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div aria-hidden className={`campo-marca absolute inset-x-0 top-0 bg-white transition-[height] duration-500 ease-firme ${baixo ? "h-(--barra)" : "h-(--barra-alta)"}`} />
      <Entrada vinheta={vinheta} />
      <div className={`faixa relative flex items-center justify-between gap-6 text-tinta transition-[height] duration-500 ease-firme ${baixo ? "h-(--barra)" : "h-(--barra-alta)"}`}>
        <a href="#inicio" onClick={() => setAberto(false)} className="marca block h-full shrink-0 py-1">
          {logo}
        </a>
        <nav aria-label="Principal" className="depois-da-marca ml-auto hidden gap-9 lg:flex">
          {links.map(([href, nome]) => (
            <a key={href} href={href} className="py-3 font-medium decoration-solar decoration-2 underline-offset-8 hover:underline">
              {nome}
            </a>
          ))}
        </nav>
        <a href="#orcamento" className="depois-da-marca hidden min-h-11 items-center rounded-[2px] bg-tinta px-5 font-semibold text-white transition-colors hover:bg-solar hover:text-tinta lg:inline-flex">
          Solicitar orçamento
        </a>
        <button type="button" className="depois-da-marca ml-auto min-h-11 px-2 font-semibold lg:hidden" aria-expanded={aberto} aria-controls="menu-celular" onClick={() => setAberto((v) => !v)}>
          {aberto ? "Fechar" : "Menu"}
        </button>
      </div>
      <nav id="menu-celular" aria-label="Menu" hidden={!aberto} className="relative h-[calc(100svh-var(--barra))] overflow-y-auto bg-tinta text-white lg:hidden">
        <div className="faixa flex min-h-full flex-col justify-end pb-10 pt-12">
          {links.map(([href, nome]) => (
            <a key={href} href={href} onClick={() => setAberto(false)} className="py-3 text-5xl font-medium tracking-tight">
              {nome}
            </a>
          ))}
          <a href="#orcamento" onClick={() => setAberto(false)} className="botao mt-10">Solicitar orçamento</a>
        </div>
      </nav>
    </header>
  );
}

export type Vinheta = { video: string; videoCelular: string | null; imagem: string | null; imagemCelular: string | null };

/** Animação da logo na primeira visita. Fica fora da tela e sem baixar nada nas demais; quem a conduz é o script. */
function Entrada({ vinheta }: { vinheta: Vinheta | null }) {
  const fundo = (img: string | null) => (img ? `url(${img})` : "none");
  return (
    <>
      {vinheta && (
        <div id="vinheta" aria-hidden suppressHydrationWarning className="vinheta" style={{ "--parada": fundo(vinheta.imagem), "--parada-celular": fundo(vinheta.imagemCelular ?? vinheta.imagem) } as React.CSSProperties}>
          <video muted playsInline preload="none" tabIndex={-1} disablePictureInPicture data-computador={vinheta.video} data-celular={vinheta.videoCelular ?? undefined} suppressHydrationWarning />
        </div>
      )}
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: scriptVinheta }} />
    </>
  );
}
