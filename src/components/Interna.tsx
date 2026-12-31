/* eslint-disable @next/next/no-img-element */
import { areasDoPortal, type Area, type Servico } from "@/content/catalogo";
import type { Pagina } from "@/content/paginas";
import { AConfirmar } from "./Cabecalho";
import { Icone } from "./Icones";
import { SeloIlustrativa } from "./Secoes";

/** Peças das páginas internas. */

export type Foto = { src: string; alt: string; ilustrativa?: boolean; celular?: string };

export function BannerInterno({ pagina, foto, atalhos = [], solucao }: { pagina: Pagina; foto: Foto; atalhos?: Servico[]; solucao?: string }) {
  return (
    <>
      <section id="inicio" aria-labelledby="t-inicio" className="relative overflow-hidden bg-white">
        <div className="conteudo relative z-10 grid lg:min-h-[27rem] lg:grid-cols-[52fr_48fr] lg:items-center">
          <div className="pb-8 pt-5 lg:py-12">
            <nav aria-label="Trilha de navegação">
              <ol className="flex flex-wrap items-center gap-x-2 text-sm text-ardosia">
                <li><a href="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-verde">Início</a></li>
                <li aria-hidden>/</li>
                <li aria-current="page">{pagina.nome}</li>
              </ol>
            </nav>
            <h1 id="t-inicio" className="mt-3 max-w-[20ch] text-[clamp(1.95rem,7.6vw,2.6rem)] font-[650] leading-[1.1] tracking-[-0.025em] lg:text-[clamp(2.4rem,3.4vw,3.1rem)]">{pagina.titulo}</h1>
            <p className="mt-4 max-w-[44ch] text-lg text-ardosia">{pagina.texto}</p>
            <a href="#orcamento" data-solucao={solucao} className="btn mt-6">Solicitar orçamento</a>
          </div>
        </div>
        <div className="corte relative h-[clamp(14rem,52vw,24rem)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[46%]">
          <picture>
            {foto.celular && <source media="(max-width: 639px)" srcSet={foto.celular} />}
            <img src={foto.src} alt={foto.alt} width={1200} height={900} fetchPriority="high" className="h-full w-full object-cover" />
          </picture>
          {foto.ilustrativa && <div className="lg:absolute lg:bottom-0 lg:right-32"><SeloIlustrativa /></div>}
        </div>
      </section>
      {atalhos.length > 0 && (
        <nav aria-label="Nesta página" className="border-y border-linha bg-papel">
          <ul className="conteudo flex flex-wrap gap-x-7 py-2">
            {atalhos.map((s) => (
              <li key={s.ancora}>
                <a href={`#${s.ancora}`} className="inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:text-verde hover:underline">
                  <Icone nome={s.icone} className="size-5 text-verde" />{s.nome}{s.aConfirmar && <AConfirmar />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

/** Texto de um lado, imagem do outro. */
export function Bloco({ id, titulo, foto, inverter, cinza, children }: { id: string; titulo: string; foto?: Foto; inverter?: boolean; cinza?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`t-${id}`} className={`py-14 lg:py-20 ${cinza ? "bg-papel" : "bg-white"}`}>
      <div className={`conteudo grid gap-8 lg:gap-16 ${foto ? "lg:grid-cols-2 lg:items-center" : ""}`}>
        <div className={inverter ? "lg:order-2" : ""}>
          <h2 id={`t-${id}`} className="t-secao">{titulo}</h2>
          {children}
        </div>
        {foto && (
          <div className="surgir relative aspect-[4/3] overflow-hidden rounded-lg">
            <img src={foto.src} alt={foto.alt} width={960} height={720} loading="lazy" className="h-full w-full object-cover" />
            {foto.ilustrativa && <SeloIlustrativa />}
          </div>
        )}
      </div>
    </section>
  );
}

export const Texto = ({ children }: { children: React.ReactNode }) => <p className="mt-4 max-w-[60ch] text-lg text-ardosia">{children}</p>;

/** Pares de termo e explicação. */
export function Definicoes({ itens, colunas = 1 }: { itens: [string, string][]; colunas?: 1 | 2 | 3 }) {
  const grade = { 1: "", 2: "sm:grid-cols-2", 3: "md:grid-cols-3" }[colunas];
  return (
    <dl className={`mt-7 grid gap-x-8 gap-y-5 ${grade}`}>
      {itens.map(([t, d]) => <div key={t} className="border-l-[3px] border-verde pl-4"><dt className="font-semibold">{t}</dt><dd className="mt-1 text-ardosia">{d}</dd></div>)}
    </dl>
  );
}

/** O que a pessoa pode reunir antes de pedir o orçamento. */
export function ParaOrcamento({ titulo, itens }: { titulo: string; itens: string[] }) {
  return (
    <div className="mt-8 self-start rounded-lg border border-linha bg-white p-5 sm:p-6 lg:mt-5">
      <h3 className="font-semibold">{titulo}</h3>
      <ul className="mt-3 space-y-2">
        {itens.map((i) => <li key={i} className="flex gap-3"><Icone nome="certo" className="mt-0.5 size-5 text-verde" /><span>{i}</span></li>)}
      </ul>
    </div>
  );
}

/** Serviços que o cliente pediu e ainda precisa confirmar. Na versão oficial a lista chega vazia e a seção some. */
export function ServicosAConfirmar({ area }: { area: Area }) {
  const itens = area.servicos.filter((s) => s.aConfirmar);
  if (!itens.length) return null;
  return (
    <section aria-labelledby="t-confirmar" className="bg-white py-14 lg:py-20">
      <div className="conteudo">
        <h2 id="t-confirmar" className="t-secao">Outros serviços</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {itens.map((s) => (
            <li key={s.ancora} id={s.ancora} className="scroll-mt-24 rounded-lg border border-dashed border-ardosia p-6">
              <Icone nome={s.icone} className="size-8 text-verde" />
              <h3 className="t-card mt-3">{s.nome}</h3>
              <p className="mt-2 text-ardosia">{s.texto}</p>
              <p className="mt-3"><AConfirmar /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function OutrasAreas({ atual }: { atual: string }) {
  const destinos = [
    ...areasDoPortal.map((a) => ({ href: a.href, nome: a.nome, icone: a.icone, texto: a.resumo })),
    { href: "/solucoes-intelbras", nome: "Soluções Intelbras", icone: "certo" as const, texto: "A Betel é distribuidor autorizado Intelbras." },
  ].filter((d) => d.href !== atual);
  return (
    <section aria-labelledby="t-outras" className="border-t border-linha bg-white py-14 lg:py-20">
      <div className="conteudo">
        <h2 id="t-outras" className="t-secao">Conheça também</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {destinos.map((d) => (
            <li key={d.href}>
              <a href={d.href} className="card flex h-full flex-col p-6">
                <Icone nome={d.icone} className="size-8 text-verde" />
                <span className="t-card mt-3">{d.nome}</span>
                <span className="mt-1 text-ardosia">{d.texto}</span>
                <span className="link-verde mt-auto pt-3">Conhecer<Icone nome="seta" className="size-5" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
