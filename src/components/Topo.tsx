"use client";
import { useEffect, useState } from "react";
import { scriptVinheta } from "@/lib/script-vinheta";

const links = [
  ["#solucoes", "Soluções"],
  ["#trabalhos", "Trabalhos"],
  ["#intelbras", "Intelbras"],
  ["#sobre", "Sobre"],
] as const;

/** Transparente sobre a abertura. Depois dela, uma barra branca baixa, para a leitura não disputar com o conteúdo. */
export function Topo({ logo, vinheta }: { logo: React.ReactNode; vinheta: Vinheta | null }) {
  const [solido, setSolido] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const ver = () => {
      const inicio = document.getElementById("inicio");
      // Com movimento, a abertura termina num campo branco: a barra fica sólida antes dele.
      const longa = inicio && inicio.offsetHeight > window.innerHeight * 2;
      setSolido(window.scrollY > (longa ? (inicio.offsetHeight - window.innerHeight) * 0.517 : (inicio?.offsetHeight ?? 0) - 90));
    };
    ver();
    window.addEventListener("scroll", ver, { passive: true });
    window.addEventListener("resize", ver);
    return () => {
      window.removeEventListener("scroll", ver);
      window.removeEventListener("resize", ver);
    };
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

  const claro = solido || aberto;
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--barra)*1.6)] bg-[linear-gradient(#07090d99,#07090d00)] transition-opacity duration-300 ${claro ? "opacity-0" : ""}`} />
      <div aria-hidden className={`absolute inset-x-0 top-0 h-(--barra) bg-white transition-opacity duration-300 ${claro ? "shadow-[0_1px_0_#07090d1a]" : "opacity-0"}`} />
      <Entrada vinheta={vinheta} />
      <div className={`depois-da-marca faixa relative flex h-(--barra) items-center justify-between gap-3 transition-colors duration-300 lg:gap-6 ${claro ? "text-tinta" : "text-white"}`}>
        <a href="#inicio" onClick={() => setAberto(false)} className="-ml-2 block shrink-0 rounded-[4px] bg-white px-2 py-1 text-[2.9rem] leading-none lg:text-[3.6rem]">
          {logo}
        </a>
        <nav aria-label="Principal" className="ml-auto hidden gap-9 lg:flex">
          {links.map(([href, nome]) => (
            <a key={href} href={href} className="py-3 font-medium decoration-solar decoration-2 underline-offset-8 hover:underline">
              {nome}
            </a>
          ))}
        </nav>
        <a href="#orcamento" className={`ml-auto hidden min-h-11 items-center rounded-[2px] px-3.5 text-sm font-semibold transition-colors hover:bg-solar hover:text-tinta min-[375px]:inline-flex lg:ml-0 lg:px-5 lg:text-base ${claro ? "bg-tinta text-white" : "bg-white text-tinta"}`}>
          <span className="lg:hidden">Orçamento</span>
          <span className="hidden lg:inline">Solicitar orçamento</span>
        </a>
        <button type="button" className="min-h-11 px-2 font-semibold max-[374px]:ml-auto lg:hidden" aria-expanded={aberto} aria-controls="menu-celular" onClick={() => setAberto((v) => !v)}>
          {aberto ? "Fechar" : "Menu"}
        </button>
      </div>
      <nav id="menu-celular" aria-label="Menu" hidden={!aberto} className="relative h-[calc(100svh-var(--barra))] overflow-y-auto bg-tinta text-white lg:hidden">
        <div className="faixa flex min-h-full flex-col justify-end pb-6 pt-4">
          {[["#inicio", "Início"], ...links, ["#orcamento", "Contato"]].map(([href, nome]) => (
            <a key={href} href={href} onClick={() => setAberto(false)} className="py-2 text-[min(2.75rem,5.6svh)] font-medium tracking-tight">
              {nome}
            </a>
          ))}
          <a href="#orcamento" onClick={() => setAberto(false)} className="botao mt-7">Solicitar orçamento</a>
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
