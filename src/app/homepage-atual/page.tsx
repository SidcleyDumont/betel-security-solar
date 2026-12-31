import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Ancora } from "@/components/Ancora";
import { Abertura } from "@/components/Abertura";
import { Carrossel } from "@/components/Carrossel";
import { Execucao } from "@/components/Execucao";
import { Filme } from "@/components/Filme";
import { Formulario } from "@/components/Formulario";
import { Logo } from "@/components/Logo";
import { ImagemCena, Palco, type Quadro } from "@/components/Palco";
import { Potencia } from "@/components/Potencia";
import { Sistemas } from "@/components/Sistemas";
import { Topo } from "@/components/Topo";
import { Whatsapp, IconeWhatsapp } from "@/components/Whatsapp";
import { areas, busca, ceo, empresa, linkWhatsapp, projetos, sistemas } from "@/content/site";
import { midia } from "@/lib/midia";
import { siteUrl } from "@/lib/url";

const atendimento = ["Paraíba", "Rio Grande do Norte"].map((name) => ({ "@type": "State", name }));

/** Só repete o que está na página ou foi confirmado pelo cliente. */
const servicos = [
  ...sistemas.map((s) => ({ nome: `Energia solar ${s.nome === "Híbrido" ? "híbrida com baterias" : s.nome.toLowerCase()}`, texto: s.texto })),
  ...areas.map((a) => ({ nome: a.titulo, texto: `${a.texto} ${a.itens.join(", ")}.` })),
];

const negocio = {
  "@type": "LocalBusiness",
  "@id": `${siteUrl ?? ""}/#empresa`,
  name: empresa.nome,
  description: busca.descricao,
  slogan: empresa.slogan,
  foundingDate: String(empresa.desde),
  email: empresa.emailComercial,
  telephone: `+${empresa.whatsapp}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: empresa.endereco.rua,
    addressLocality: empresa.endereco.cidade,
    addressRegion: empresa.endereco.uf,
    addressCountry: "BR",
  },
  areaServed: atendimento,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Soluções",
    itemListElement: servicos.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.nome, description: s.texto, areaServed: atendimento },
    })),
  },
  ...(siteUrl && {
    url: siteUrl,
    logo: `${siteUrl}/brand/logo-original/logo-betel-original.jpeg`,
    image: `${siteUrl}/brand/logo-original/logo-betel-original.jpeg`,
  }),
};

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    negocio,
    ...(siteUrl
      ? [{ "@type": "WebSite", "@id": `${siteUrl}/#site`, url: siteUrl, name: empresa.nome, inLanguage: "pt-BR", publisher: { "@id": negocio["@id"] } }]
      : []),
  ],
};

const quadros: Quadro[] = [
  { id: "energia-solar", imagem: midia.cenas["energia-solar"], alt: "Imagem ilustrativa: vista aérea de uma usina solar ao amanhecer", posicao: "object-[40%_0%]", inteira: true, video: midia.videoEnergiaSolar },
  { id: "mobilidade-eletrica", imagem: midia.cenas["mobilidade-eletrica"], alt: "Imagem ilustrativa: conector de um carregador para veículo elétrico", posicao: "object-[62%_50%]" },
  { id: "seguranca-eletronica", imagem: midia.cenas["seguranca-eletronica"], alt: "Imagem ilustrativa: câmera de segurança", posicao: "object-[82%_50%]" },
  { id: "infraestrutura", imagem: midia.cenas.infraestrutura, alt: "Imagem ilustrativa: cabos de rede ligados em um rack", posicao: "object-[70%_50%]", borda: "lg:[mask-image:linear-gradient(to_right,transparent_10%,#000_62%)]" },
];

/** TEMPORÁRIA: cópia da homepage publicada, para comparar com a nova. Apagar depois da aprovação final. */
export const metadata: Metadata = { robots: { index: false, follow: false }, alternates: { canonical: null } };

export default function Pagina() {
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <a href="#conteudo" className="botao fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Ir para o conteúdo</a>
      <Ancora />
      <Topo logo={<Logo />} vinheta={midia.vinheta} />
      <main id="conteudo">
        <Abertura imagem={midia.heroImagem} imagemCelular={midia.heroImagemCelular} video={midia.heroVideo} videoCelular={midia.heroVideoCelular} webm={midia.heroWebm} webmCelular={midia.heroWebmCelular} descida={midia.descida} descidaCelular={midia.descidaCelular} />
        <Potencia naAbertura={!!midia.descida} />
        <Execucao terreno={midia.videoTerreno} />

        <section id="intelbras" aria-labelledby="t-intelbras" className="relative bg-white">
          <div className="faixa grid items-center gap-7 py-10 lg:grid-cols-[3fr_9fr] lg:gap-24 lg:py-28">
            <Logo className="surgir text-[4.5rem] lg:text-[6rem]" />
            <div>
              <h2 id="t-intelbras" className="titulo surgir max-w-[13ch]">Distribuidor autorizado Intelbras</h2>
              <p className="surgir mt-8 max-w-[30ch] text-[clamp(1.4rem,2.2vw,2.2rem)] font-medium leading-[1.1] tracking-tight">
                  Energia solar Intelbras na Paraíba e no Rio Grande do Norte.
                </p>
                <dl className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                  {[
                    ["Marca brasileira", "Mais de 45 anos de mercado."],
                    ["Assistência técnica", "Rede Intelbras presente nas principais regiões do país."],
                    ["Garantia", "Conforme as condições oficiais do fabricante."],
                    ["Atendimento regional", "Suporte pela equipe da Betel."],
                  ].map(([t, d]) => (
                    <div key={t} className="surgir border-t border-tinta/25 pt-5">
                      <dt className="text-xl font-semibold">{t}</dt><dd className="mt-2 text-lg text-ardosia">{d}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#orcamento" data-solucao="energia-solar" className="botao mt-10">Pedir orçamento com Intelbras</a>
            </div>
          </div>
        </section>

        <section id="solucoes" aria-labelledby="t-solucoes" className="bg-white">
          <div className="faixa pb-6 pt-6 lg:pb-12 lg:pt-16">
            <h2 id="t-solucoes" className="medio surgir max-w-[16ch]">Soluções que trabalham juntas</h2>
          </div>
          <Palco quadros={quadros}>
            <Cena quadro={quadros[0]} titulo="Energia solar" primeira>
              <Sistemas />
              <a href="#orcamento" data-solucao="energia-solar" className="botao mt-9">Pedir orçamento de energia solar</a>
            </Cena>
            {areas.map((a) => (
              <Cena key={a.id} quadro={quadros.find((q) => q.id === a.id)!} titulo={a.titulo}>
                <p className="max-w-[34ch] text-xl text-[#dde2ea] lg:text-2xl">{a.texto}</p>
                <ul className="mt-7 flex max-w-xl flex-wrap gap-x-8 gap-y-2 text-lg font-medium">
                  {a.itens.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a href="#orcamento" data-solucao={a.id} className="botao mt-9">{a.acao}</a>
              </Cena>
            ))}
          </Palco>
        </section>

        <section id="trabalhos" aria-labelledby="t-trabalhos" className="overflow-clip bg-tinta text-white">
          <div className="faixa pb-7 pt-12 lg:pb-14 lg:pt-28">
            <h2 id="t-trabalhos" className="medio surgir max-w-[16ch]">Trabalhos filmados pela Betel</h2>
          </div>
          <div className="pb-10 lg:pb-20"><Carrossel itens={projetos} /></div>
        </section>

        <section id="sobre" aria-labelledby="t-sobre" className="bg-[linear-gradient(var(--color-tinta),var(--color-azul)_55svh)] text-white">
          <div className="faixa pb-8 pt-10 lg:pb-24 lg:pt-20">
            <h2 id="t-sobre" className="medio surgir max-w-[20ch]">Da segurança eletrônica à energia solar</h2>
            <ol className="mt-12 grid lg:mt-16 lg:grid-cols-3 lg:gap-10">
              {[
                ["Betel Segurança Eletrônica", "Fundada em 2004"],
                ["Betel Security", "O nome muda"],
                ["Betel Security Solar", "Energia, tecnologia e segurança"],
              ].map(([t, d]) => (
                <li key={t} className="surgir border-t border-white/30 py-6">
                  <h3 className="text-[clamp(1.6rem,2.3vw,2.4rem)] leading-tight tracking-[-0.02em]">{t}</h3>
                  <p className="mt-2 text-lg text-white/80">{d}</p>
                </li>
              ))}
            </ol>
            <div className={`mt-10 grid gap-14 lg:mt-24 lg:gap-24 ${midia.fotoCeo ? "lg:grid-cols-[5fr_7fr]" : ""}`}>
              {midia.fotoCeo && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={midia.fotoCeo} alt={ceo.nome} loading="lazy" className="h-auto w-full" />
              )}
              <div>
                <p className="text-xl text-white/80">CEO</p>
                <h2 id="t-ceo" className="titulo surgir mt-3">{ceo.nome}</h2>
                <div className="mt-8 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-20">
                  <p className="surgir text-[clamp(1.4rem,2.2vw,2.2rem)] font-medium leading-[1.15] tracking-tight">
                    Mais de 23 anos de experiência em segurança eletrônica e prestação de serviços, desde antes da fundação da Betel, em 2004.
                  </p>
                  <div>
                    <p className="text-lg text-white/80">Formação</p>
                    <ul className="mt-3 text-xl font-medium">
                      {ceo.formacao.map((f) => <li key={f} className="border-t border-white/25 py-3">{f}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="t-futuro" className="relative flex min-h-[64svh] items-end overflow-clip bg-tinta text-white lg:min-h-[92svh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cenas/fechamento.webp" alt="" width={1920} height={1080} loading="lazy" className="deriva absolute inset-0 h-full w-full object-cover object-[82%_50%] lg:object-[70%_50%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#07090dd9,#07090d40_50%,#07090d00_75%),linear-gradient(var(--color-azul)_4%,#0e2a4f00_30%)]" />
          <div className="faixa relative pb-12 pt-28 lg:pb-20">
            <h2 id="t-futuro" className="colosso max-w-[11ch]">Energia que transforma o futuro</h2>
            <p className="mt-5 max-w-[36ch] text-lg text-[#e4e8ee] lg:mt-8 lg:text-2xl">Conte o que você precisa. A Betel prepara o orçamento do seu projeto.</p>
            <a href="#orcamento" className="botao mt-7">Solicitar orçamento</a>
          </div>
          <div aria-hidden className="nevoa pointer-events-none absolute inset-0 bg-papel" />
        </section>

        <section id="orcamento" aria-labelledby="t-orcamento" className="bg-papel">
          <div className="faixa grid gap-10 pb-12 pt-12 lg:grid-cols-[5fr_7fr] lg:gap-24 lg:pb-28 lg:pt-28">
            <div>
              <h2 id="t-orcamento" className="titulo max-w-[9ch]">Vamos ao seu projeto</h2>
              <p className="mt-7 max-w-[34ch] text-xl text-ardosia">Conte o tipo de imóvel, a cidade e o que você quer instalar.</p>
              <a href={linkWhatsapp} className="botao mt-7 gap-2.5" target="_blank" rel="noopener noreferrer"><IconeWhatsapp className="size-5" />Chamar no WhatsApp</a>
              <dl className="mt-9 space-y-5">
                <div><dt className="text-ardosia">E-mail comercial</dt><dd><a className="elo break-all text-xl" href={`mailto:${empresa.emailComercial}`}>{empresa.emailComercial}</a></dd></div>
                <div><dt className="text-ardosia">E-mail adicional</dt><dd><a className="elo break-all text-xl" href={`mailto:${empresa.emailAdicional}`}>{empresa.emailAdicional}</a></dd></div>
              </dl>
            </div>
            <Formulario />
          </div>
        </section>
      </main>
      <Whatsapp />
      <footer className="bg-white">
        <div className="faixa py-10 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[4fr_3fr_4fr] lg:gap-16">
            <div>
              <Logo className="text-[4rem]" />
              <p className="mt-5 text-2xl font-medium tracking-tight">{empresa.nome}</p>
              <p className="mt-1 text-ardosia">{empresa.slogan}</p>
            </div>
            <nav aria-label="Rodapé" className="sm:justify-self-center">
              <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-1">
                {[["#inicio", "Início"], ["#solucoes", "Soluções"], ["#trabalhos", "Trabalhos"], ["#sobre", "Sobre"], ["#orcamento", "Contato"]].map(([href, nome]) => (
                  <li key={href}><a href={href} className="inline-flex min-h-11 items-center text-lg font-medium decoration-solar decoration-2 underline-offset-8 hover:underline">{nome}</a></li>
                ))}
              </ul>
            </nav>
            <dl className="space-y-4">
              <div><dt className="text-ardosia">Telefone e WhatsApp</dt><dd><a className="elo text-lg" href={linkWhatsapp} target="_blank" rel="noopener noreferrer">{empresa.telefone}</a></dd></div>
              <div><dt className="text-ardosia">E-mail comercial</dt><dd><a className="elo break-all text-lg" href={`mailto:${empresa.emailComercial}`}>{empresa.emailComercial}</a></dd></div>
              <div>
                <dt className="text-ardosia">Endereço</dt>
                <dd className="flex items-start gap-2">
                  <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="mt-[0.7rem] size-5 shrink-0 text-ardosia"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                  <a className="py-2 text-lg font-semibold underline decoration-solar decoration-2 underline-offset-[6px]" href={empresa.endereco.mapa} target="_blank" rel="noopener noreferrer">
                    {empresa.endereco.rua}, {empresa.endereco.cidade} – {empresa.endereco.uf}<span className="sr-only"> (abre o Google Maps em nova aba)</span>
                  </a>
                </dd>
              </div>
              <div><dt className="text-ardosia">Área de atendimento</dt><dd className="mt-1 text-lg font-medium">{empresa.atendimento}</dd></div>
            </dl>
          </div>
          <div className="mt-10 border-t border-tinta/15 pt-6 text-sm text-ardosia">
            <p className="max-w-[90ch]">As vistas aéreas dos painéis e do terreno e as imagens de soluções são ilustrativas e não mostram obras da Betel. O filme de abertura e os vídeos de execução e de projetos são reais.</p>
            <p className="mt-1">© {new Date().getFullYear()} {empresa.nome}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

/** No computador com movimento, a imagem vem do palco contínuo; nos demais casos, cada cena mostra a sua. */
function Cena({ quadro, titulo, primeira, children }: { quadro: Quadro; titulo: string; primeira?: boolean; children: React.ReactNode }) {
  return (
    <article className="relative flex items-end overflow-clip lg:min-h-svh">
      <div aria-hidden className="absolute inset-0 bg-tinta mov:lg:hidden">
        <ImagemCena q={quadro} />
        {quadro.video && <Filme video={quadro.video} className={`max-lg:bottom-auto max-lg:h-[62%] [&_video]:object-cover ${quadro.posicao.replace("object-", "[&_video]:object-")}`} />}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#07090d_38%,#07090db3_55%,#07090d1a_80%)] lg:[mask-image:linear-gradient(to_bottom,transparent_4%,#000_36%)] lg:bg-[linear-gradient(to_right,#07090dd9,#07090d80_38%,#07090d00_66%),linear-gradient(to_top,#07090d,#07090d00_50%)]" />
      </div>
      {primeira && <div aria-hidden className="clareia pointer-events-none absolute inset-0 bg-[linear-gradient(#fff,#ffffff00_9rem)]" />}
      <div className="faixa ceder relative pb-10 pt-[34svh] lg:pb-16 lg:pt-36">
        <h3 className="titulo mb-7 max-w-[10ch] lg:mb-9">{titulo}</h3>
        {children}
      </div>
    </article>
  );
}
