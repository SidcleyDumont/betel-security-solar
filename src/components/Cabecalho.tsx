"use client";
import { useEffect, useRef, useState } from "react";
import type { Area } from "@/content/catalogo";
import { empresa, linkWhatsapp } from "@/content/site";
import { Icone } from "./Icones";
import { Logo } from "./Logo";

type Link = { nome: string; href: string };
type Props = { areas: Area[]; links: Link[]; orcamento: string; atual?: string };

/** Abaixo desta largura, o menu vira sanfona: as categorias não cabem em uma linha. */
const LARGO = "(min-width: 1280px)";

/** Cabeçalho do portal. A barra fina rola com a página; a barra branca com o menu fica no topo. */
export function Cabecalho({ areas, links, orcamento, atual }: Props) {
  /** Categoria aberta no computador, ou "menu" quando a sanfona está aberta. */
  const [aberto, setAberto] = useState<string | null>(null);
  const barra = useRef<HTMLElement>(null);
  const botoes = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!aberto) return;
    const fechar = () => setAberto(null);
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      fechar();
      botoes.current[aberto]?.focus();
    };
    const fora = (e: Event) => !barra.current?.contains(e.target as Node) && fechar();
    const largura = window.matchMedia(LARGO);
    window.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", fora);
    document.addEventListener("focusin", fora);
    largura.addEventListener("change", fechar);
    if (aberto === "menu") document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("focusin", fora);
      largura.removeEventListener("change", fechar);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const alternar = (id: string) => setAberto((v) => (v === id ? null : id));
  const fechar = () => setAberto(null);
  const guardar = (id: string) => (el: HTMLButtonElement | null) => { botoes.current[id] = el; };

  return (
    <>
      <div className="bg-verde text-sm text-white">
        <div className="conteudo flex min-h-10 items-center justify-between gap-6">
          <p className="hidden items-center gap-2 md:flex"><Icone nome="local" className="size-4" />Atendimento na {empresa.atendimento}</p>
          <div className="flex items-center gap-6 max-md:w-full max-md:justify-center">
            <a href={linkWhatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 underline-offset-4 hover:underline">
              <Icone nome="telefone" className="size-4" />{empresa.telefone}<span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
            <a href={`mailto:${empresa.emailComercial}`} className="hidden min-h-10 items-center gap-2 underline-offset-4 hover:underline md:inline-flex">
              <Icone nome="email" className="size-4" />{empresa.emailComercial}
            </a>
          </div>
        </div>
      </div>

      {aberto && <div aria-hidden className="fixed inset-0 z-40 bg-tinta/35" />}

      <header ref={barra} className="sticky top-0 z-50 border-b border-linha bg-white">
        <div className="conteudo flex h-18 items-center gap-3 xl:h-20">
          <a href="/" className="mr-auto block shrink-0 text-[3rem] leading-none xl:text-[3.5rem]" onClick={fechar}>
            <Logo /><span className="sr-only">, página inicial</span>
          </a>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center">
              {areas.map((a) => (
                <li key={a.id}>
                  <button
                    type="button"
                    ref={guardar(a.id)}
                    aria-expanded={aberto === a.id}
                    aria-controls={`painel-${a.id}`}
                    onClick={() => alternar(a.id)}
                    className={`relative flex h-20 items-center gap-1 px-3 focus-visible:-outline-offset-4 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-verde after:transition-opacity hover:text-verde ${aberto === a.id || atual === a.href ? "text-verde" : "after:opacity-0"}`}
                  >
                    {a.nome}
                    <Icone nome="abaixo" className={`size-4 transition-transform ${aberto === a.id ? "rotate-180" : ""}`} />
                  </button>
                  <div id={`painel-${a.id}`} hidden={aberto !== a.id} className="absolute inset-x-0 top-full border-t border-linha bg-white shadow-[0_24px_40px_-24px_#07090d40]">
                    <div className="conteudo grid grid-cols-[1fr_2.4fr] gap-16 py-10">
                      <div>
                        <p className="t-card">{a.nome}</p>
                        <p className="mt-2 text-ardosia">{a.resumo}</p>
                        <a href={a.href} onClick={fechar} aria-current={atual === a.href ? "page" : undefined} className="link-verde mt-4">Ver todas as soluções<Icone nome="seta" className="size-5" /></a>
                      </div>
                      <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
                        {a.servicos.map((s) => (
                          <li key={s.ancora}>
                            <a href={`${a.href}#${s.ancora}`} onClick={fechar} className="group flex min-h-14 items-center gap-4 rounded-lg px-3 py-2 font-medium transition-colors hover:bg-verde-claro hover:text-verde">
                              <Icone nome={s.icone} className="size-6 text-verde" />{s.nome}{s.aConfirmar && <AConfirmar />}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
              {links.map((l) => (
                <li key={l.href}><a href={l.href} onClick={fechar} aria-current={atual === l.href ? "page" : undefined} className="relative flex h-20 items-center px-3 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] hover:text-verde aria-[current=page]:text-verde aria-[current=page]:after:bg-verde">{l.nome}</a></li>
              ))}
            </ul>
          </nav>

          <a href={orcamento} onClick={fechar} className="btn btn-pequeno max-[359px]:hidden">
            <span className="sm:hidden">Orçamento</span><span className="hidden sm:inline">Solicitar orçamento</span>
          </a>
          <button type="button" ref={guardar("menu")} aria-expanded={aberto === "menu"} aria-controls="menu-sanfona" aria-label={aberto === "menu" ? "Fechar menu" : "Abrir menu"} onClick={() => alternar("menu")} className="-mr-2 grid size-12 place-items-center rounded-lg xl:hidden">
            <Icone nome={aberto === "menu" ? "fechar" : "menu"} className="size-7" />
          </button>
        </div>

        <nav id="menu-sanfona" aria-label="Menu" hidden={aberto !== "menu"} className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain border-t border-linha bg-white xl:hidden">
          <div className="conteudo pb-6">
            {areas.map((a) => (
              <details key={a.id} name="menu-areas" className="group border-b border-linha">
                <summary className="flex min-h-15 cursor-pointer list-none items-center gap-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  <Icone nome={a.icone} className="size-6 text-verde" />{a.nome}
                  <Icone nome="abaixo" className="ml-auto size-5 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="pb-4 pl-9">
                  {a.servicos.map((s) => (
                    <li key={s.ancora}><a href={`${a.href}#${s.ancora}`} onClick={fechar} className="flex min-h-12 items-center gap-2 text-ardosia hover:text-verde">{s.nome}{s.aConfirmar && <AConfirmar />}</a></li>
                  ))}
                  <li><a href={a.href} onClick={fechar} aria-current={atual === a.href ? "page" : undefined} className="link-verde">Ver todas<span className="sr-only"> as soluções de {a.nome}</span><Icone nome="seta" className="size-5" /></a></li>
                </ul>
              </details>
            ))}
            <ul>
              {links.map((l) => (
                <li key={l.href} className="border-b border-linha"><a href={l.href} onClick={fechar} aria-current={atual === l.href ? "page" : undefined} className="flex min-h-15 items-center text-lg font-semibold hover:text-verde aria-[current=page]:text-verde">{l.nome}</a></li>
              ))}
            </ul>
            <a href={orcamento} onClick={fechar} className="btn mt-6 w-full">Solicitar orçamento</a>
          </div>
        </nav>
      </header>
    </>
  );
}

/** Marca o que depende do cliente. Só existe nas versões de revisão. */
export function AConfirmar() {
  return <span className="inline-block whitespace-nowrap rounded bg-[#fdf0db] px-1.5 py-0.5 text-xs font-semibold text-[#7a4a00]">a confirmar</span>;
}
