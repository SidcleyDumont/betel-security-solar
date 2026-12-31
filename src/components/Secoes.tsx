/* eslint-disable @next/next/no-img-element */
import { emRevisao, linhasIntelbras, areasDoPortal, type Area } from "@/content/catalogo";
import { ceo, empresa, linkWhatsapp, type SolucaoId } from "@/content/site";
import { midia } from "@/lib/midia";
import { AConfirmar } from "./Cabecalho";
import { Formulario } from "./Formulario";
import { Icone, type NomeIcone } from "./Icones";
import { IconeWhatsapp } from "./Whatsapp";

/** Seções da homepage do portal, na ordem em que aparecem. Só entram fatos de content/site.ts e content/catalogo.ts. */

export function Banner() {
  return (
    <section id="inicio" aria-labelledby="t-inicio" className="relative overflow-hidden bg-white">
      <div className="conteudo relative z-10 grid lg:min-h-[min(41rem,calc(100svh-7.5rem))] lg:grid-cols-[45fr_55fr] lg:items-center">
        <div className="pb-8 pt-10 lg:py-16">
          <h1 id="t-inicio" className="text-[clamp(2rem,9vw,3rem)] font-[650] uppercase leading-[1.06] tracking-[-0.025em] lg:text-[clamp(2.6rem,3.9vw,3.6rem)]">
            Energia e tecnologia <span className="block">a favor do seu negócio.</span>
          </h1>
          <p className="mt-5 max-w-[38ch] text-lg text-ardosia">Soluções integradas em energia solar, mobilidade elétrica e segurança eletrônica.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#orcamento" className="btn">Solicitar orçamento</a>
            <a href="#solucoes" className="btn btn-contorno">Conhecer soluções</a>
          </div>
        </div>
      </div>
      <picture className="corte block h-[clamp(17rem,62vw,30rem)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[54%]">
        <source media="(max-width: 639px)" srcSet="/images/banner/banner-celular.webp" width={780} height={544} />
        <source media="(max-width: 1023px)" srcSet="/images/banner/banner-tablet.webp" width={1200} height={675} />
        <img src="/images/banner/banner.webp" alt="Painéis solares instalados em solo pela Betel" width={1260} height={900} fetchPriority="high" className="h-full w-full object-cover object-[50%_50%]" />
      </picture>
    </section>
  );
}

export const SeloIlustrativa = () => <span className="absolute bottom-2 left-2 whitespace-nowrap rounded bg-white/90 px-2 py-0.5 text-xs text-ardosia">Imagem ilustrativa</span>;

const ilustrativas: Area["id"][] = ["seguranca-eletronica", "mobilidade-eletrica"];
const altDaArea: Record<Area["id"], string> = {
  "seguranca-eletronica": "Imagem ilustrativa: câmera de segurança em uma parede",
  "energia-solar": "Painéis solares fixados em estrutura metálica no solo",
  "mobilidade-eletrica": "Imagem ilustrativa: carregador de veículo elétrico na parede",
};

export function AreasDeAtuacao() {
  return (
    <section id="solucoes" aria-labelledby="t-solucoes" className="bg-papel py-14 lg:py-20">
      <div className="conteudo">
        <h2 id="t-solucoes" className="t-secao">Três áreas, um só atendimento</h2>
        <ul className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-3">
          {areasDoPortal.map((a) => (
            <li key={a.id} className="card surgir flex flex-col md:max-lg:grid md:max-lg:grid-cols-[2fr_3fr]">
              <div className="relative aspect-[4/3] overflow-hidden md:max-lg:aspect-auto">
                <img src={midia.areas[a.id]} alt={altDaArea[a.id]} width={960} height={720} loading="lazy" className="card-foto h-full w-full object-cover md:max-lg:absolute md:max-lg:inset-0" />
                {ilustrativas.includes(a.id) && <SeloIlustrativa />}
              </div>
              <div className="flex grow flex-col p-6">
                <Icone nome={a.icone} className="size-9 text-verde" />
                <h3 className="t-card mt-3">{a.nome}</h3>
                <p className="mt-2 text-ardosia">{a.resumo}</p>
                <ul className="mt-5 space-y-2.5 border-t border-linha pt-5">
                  {a.servicos.map((s) => (
                    <li key={s.ancora} className="flex items-start gap-2.5">
                      <Icone nome={s.icone} className="mt-0.5 size-5 text-verde" /><span>{s.nome} {s.aConfirmar && <AConfirmar />}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-6">
                  <a href={a.href} className="link-verde">Conhecer<span className="sr-only"> {a.nome}</span><Icone nome="seta" className="size-5" /></a>
                  <a href="#orcamento" data-solucao={a.id} className="link-verde">Pedir orçamento<span className="sr-only"> de {a.nome}</span></a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const condicoes = [
  ["Marca brasileira", "Mais de 45 anos de mercado."],
  ["Assistência técnica", "Rede Intelbras presente nas principais regiões do país."],
  ["Garantia", "Conforme as condições oficiais do fabricante."],
  ["Atendimento regional", "Suporte pela equipe da Betel."],
];

export function SolucoesIntelbras() {
  return (
    <section id="intelbras" aria-labelledby="t-intelbras" className="bg-white py-14 lg:py-20">
      <div className="conteudo grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <img src="/brand/logo-limpa/selo-intelbras.webp" alt="Distribuidor autorizado Intelbras" width={271} height={124} loading="lazy" className="h-auto w-44" />
          <h2 id="t-intelbras" className="t-secao mt-6 uppercase">Soluções Intelbras</h2>
          <p className="mt-4 max-w-[42ch] text-lg text-ardosia">A Betel é distribuidor autorizado Intelbras e atende a Paraíba e o Rio Grande do Norte com energia solar da marca.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#orcamento" data-solucao="energia-solar" className="btn">Pedir orçamento com Intelbras</a>
            <a href="/solucoes-intelbras" className="link-verde">Ver soluções<span className="sr-only"> Intelbras</span><Icone nome="seta" className="size-5" /></a>
          </div>
        </div>
        <div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {linhasIntelbras.map((l) => (
              <li key={l.ancora} className="surgir">
                <a href={l.href} className="card flex min-h-20 items-center gap-4 px-5 py-4 font-semibold hover:text-verde">
                  <Icone nome={l.icone} className="size-8 text-verde" /><span>{l.nome} {l.aConfirmar && <AConfirmar />}</span>
                </a>
              </li>
            ))}
            {emRevisao && (
              <li className="flex min-h-20 items-center rounded-lg border border-dashed border-ardosia px-5 py-4 text-sm text-ardosia">Espaço para os equipamentos que a Betel utiliza. Aguarda a lista do cliente.</li>
            )}
          </ul>
          <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-linha pt-8 sm:grid-cols-2">
            {condicoes.map(([t, d]) => <div key={t}><dt className="font-semibold">{t}</dt><dd className="mt-1 text-ardosia">{d}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

const numeros = [
  ["2004", "ano em que a Betel começou"],
  ["+2,3 MW", "instalados em energia solar fotovoltaica"],
  ["+23 anos", "de experiência do CEO em segurança eletrônica e serviços"],
  ["PB e RN", "atendimento na Paraíba e no Rio Grande do Norte"],
];
const historia = [
  ["Betel Segurança Eletrônica", "Fundada em 2004"],
  ["Betel Security", "O nome muda"],
  ["Betel Security Solar", "Energia, tecnologia e segurança"],
];

export function PorQueBetel() {
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="bg-verde-escuro py-14 text-white lg:py-20">
      <div className="conteudo">
        <h2 id="t-sobre" className="t-secao max-w-[24ch]">Da segurança eletrônica à energia solar</h2>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-10 lg:grid-cols-4">
          {numeros.map(([n, t]) => (
            <div key={n} className="surgir flex flex-col-reverse justify-end border-t-2 border-solar pt-4">
              <dt className="mt-1 max-w-[24ch] text-white/85">{t}</dt>
              <dd className="whitespace-nowrap text-[clamp(1.75rem,3.6vw,3rem)] font-[650] leading-tight tracking-[-0.02em]">{n}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 grid gap-10 border-t border-white/25 pt-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="t-card">Nossa história</h3>
            <ol className="mt-5 border-l-2 border-white/30">
              {historia.map(([t, d]) => (
                <li key={t} className="relative pb-5 pl-6 last:pb-0 before:absolute before:-left-[7px] before:top-2 before:size-3 before:rounded-full before:bg-solar">
                  <p className="font-semibold">{t}</p><p className="text-white/85">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className={midia.fotoCeo ? "grid gap-6 sm:grid-cols-[12rem_1fr]" : ""}>
            {midia.fotoCeo && <img src={midia.fotoCeo} alt={ceo.nome} loading="lazy" className="h-auto w-full rounded-lg" />}
            <div>
              <p className="text-white/85">CEO</p>
              <h3 className="t-card">{ceo.nome}</h3>
              <p className="mt-3 max-w-[52ch] text-white/85">Mais de 23 anos de experiência em segurança eletrônica e prestação de serviços, desde antes da fundação da Betel, em 2004.</p>
              <p className="mt-5 font-semibold">Formação</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {ceo.formacao.map((f) => <li key={f} className="rounded-lg border border-white/35 px-3 py-1.5">{f}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const aplicacoes: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "casa", titulo: "Residências", texto: "Energia solar, com ou sem baterias, e carregadores residenciais para veículos elétricos." },
  { icone: "predio", titulo: "Empresas", texto: "Câmeras IP, controle de acesso, telefonia IP, redes e pontos de recarga." },
  { icone: "industria", titulo: "Indústrias", texto: "Projeto e instalação de energia solar fotovoltaica." },
];

export function Aplicacoes() {
  return (
    <section aria-labelledby="t-aplicacoes" className="border-t border-linha bg-white py-14 lg:py-20">
      <div className="conteudo grid gap-8 lg:grid-cols-[1fr_3fr] lg:gap-12">
        <h2 id="t-aplicacoes" className="t-secao">Onde a Betel atua</h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {aplicacoes.map((a) => (
            <li key={a.titulo} className="surgir">
              <Icone nome={a.icone} className="size-10 text-verde" />
              <h3 className="t-card mt-3">{a.titulo}</h3>
              <p className="mt-2 max-w-[40ch] text-ardosia">{a.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type PropsOrcamento = { titulo?: string; texto?: string; inicial?: SolucaoId };

export function Orcamento({ titulo = "Solicite seu orçamento", texto = "Conte o tipo de imóvel, a cidade e o que você quer instalar.", inicial }: PropsOrcamento) {
  const { rua, cidade, uf, mapa } = empresa.endereco;
  const elo = "break-words font-semibold underline decoration-verde decoration-2 underline-offset-4 hover:text-verde";
  return (
    <section id="orcamento" aria-labelledby="t-orcamento" className="bg-papel py-14 lg:py-20">
      <div className="conteudo grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 id="t-orcamento" className="t-secao">{titulo}</h2>
          <p className="mt-4 max-w-[38ch] text-lg text-ardosia">{texto}</p>
          <a href={linkWhatsapp} className="btn mt-6" target="_blank" rel="noopener noreferrer"><IconeWhatsapp className="size-5" />Chamar no WhatsApp</a>
          <dl className="mt-9 space-y-6">
            <Contato icone="telefone" titulo="Telefone e WhatsApp"><a className={elo} href={linkWhatsapp} target="_blank" rel="noopener noreferrer">{empresa.telefone}</a></Contato>
            <Contato icone="email" titulo="E-mail comercial"><a className={elo} href={`mailto:${empresa.emailComercial}`}>{empresa.emailComercial}</a></Contato>
            <Contato icone="email" titulo="E-mail adicional"><a className={elo} href={`mailto:${empresa.emailAdicional}`}>{empresa.emailAdicional}</a></Contato>
            <Contato icone="local" titulo="Endereço"><a className={elo} href={mapa} target="_blank" rel="noopener noreferrer">{rua}, {cidade} – {uf}<span className="sr-only"> (abre o Google Maps em nova aba)</span></a></Contato>
          </dl>
        </div>
        <div className="rounded-lg border border-linha bg-white p-5 sm:p-8"><Formulario inicial={inicial} /></div>
      </div>
    </section>
  );
}

function Contato({ icone, titulo, children }: { icone: NomeIcone; titulo: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[1.75rem_1fr] gap-x-3">
      <dt className="col-start-2 text-ardosia">{titulo}</dt>
      <dd className="col-start-2 min-w-0 py-1">{children}</dd>
      <Icone nome={icone} className="col-start-1 row-start-1 mt-0.5 size-6 text-verde" />
    </div>
  );
}
