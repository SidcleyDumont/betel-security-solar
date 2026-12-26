import { Abertura } from "@/components/Abertura";
import { ClipeReal } from "@/components/ClipeReal";
import { Execucao } from "@/components/Execucao";
import { Formulario } from "@/components/Formulario";
import { Logo } from "@/components/Logo";
import { ImagemCena, Palco, type Quadro } from "@/components/Palco";
import { PainelProjeto } from "@/components/PainelProjeto";
import { Potencia } from "@/components/Potencia";
import { Sistemas } from "@/components/Sistemas";
import { Topo } from "@/components/Topo";
import { areas, ceo, empresa, linkWhatsapp, projetos } from "@/content/site";
import { midia } from "@/lib/midia";
import { siteUrl } from "@/lib/url";

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: empresa.nome,
  slogan: empresa.slogan,
  foundingDate: String(empresa.desde),
  email: empresa.emailComercial,
  ...(siteUrl && { url: siteUrl, logo: `${siteUrl}/brand/logo-original/logo-betel-original.jpeg` }),
};

const quadros: Quadro[] = [
  { id: "energia-solar", imagem: midia.cenas["energia-solar"], posicao: "object-[40%_0%]", inteira: true, video: midia.videoEnergiaSolar },
  { id: "mobilidade-eletrica", imagem: midia.cenas["mobilidade-eletrica"], posicao: "object-[62%_50%]" },
  { id: "seguranca-eletronica", imagem: midia.cenas["seguranca-eletronica"], posicao: "object-[82%_50%]" },
  { id: "infraestrutura", imagem: midia.cenas.infraestrutura, posicao: "object-[70%_50%]", borda: "lg:[mask-image:linear-gradient(to_right,transparent_10%,#000_62%)]" },
];

export default function Pagina() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <a href="#conteudo" className="botao fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Ir para o conteúdo</a>
      <Topo logo={<Logo className="h-full" />} vinheta={midia.vinheta} />
      <main id="conteudo">
        <Abertura imagem={midia.heroImagem} imagemCelular={midia.heroImagemCelular} video={midia.heroVideo} videoCelular={midia.heroVideoCelular} webm={midia.heroWebm} webmCelular={midia.heroWebmCelular} descida={midia.descida} descidaCelular={midia.descidaCelular} />
        <Potencia naAbertura={!!midia.descida} />
        <Execucao terreno={midia.videoTerreno} />

        <section id="intelbras" aria-labelledby="t-intelbras" className="relative bg-white">
          <div className="faixa grid items-center gap-14 py-24 lg:min-h-svh lg:grid-cols-[4fr_8fr] lg:gap-24 lg:pb-20 lg:pt-36">
            <Logo className="surgir mx-auto w-full max-w-[17rem] lg:max-w-[24rem]" />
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
          <div className="faixa pb-20 pt-24 lg:pb-28 lg:pt-32">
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

        <section id="projetos" aria-labelledby="t-projetos" className="overflow-clip bg-tinta text-white">
          <div className="faixa pb-10 pt-24 lg:pb-16 lg:pt-32">
            <h2 id="t-projetos" className="medio surgir max-w-[16ch]">Trabalhos filmados pela Betel</h2>
          </div>
          <ul className="space-y-24 pb-28 lg:space-y-28 lg:pb-32">
            {projetos.map((p, i) => {
              const dados = [p.local, p.potencia, p.ano].filter(Boolean).join(", ");
              const texto = (
                <div className="surgir">
                  <h3 className="text-[clamp(2.1rem,5vw,5.4rem)] leading-[0.97] tracking-[-0.035em]">{p.titulo}</h3>
                  <p className="mt-5 max-w-[32ch] text-lg text-nevoa lg:text-xl">{p.texto}</p>
                  {dados && <p className="mt-3 text-lg">{dados}</p>}
                </div>
              );
              if (p.momentos) return <li key={p.id}><PainelProjeto p={p}>{texto}</PainelProjeto></li>;
              if (p.formato === "horizontal")
                return (
                  <li key={p.id}>
                    <ClipeReal id={p.id} titulo={p.titulo} formato="horizontal" />
                    <div className="faixa mt-10">{texto}</div>
                  </li>
                );
              const inverte = i % 2 === 1;
              return (
                <li key={p.id} className={`faixa grid gap-8 lg:items-center lg:gap-20 ${inverte ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"}`}>
                  <div className={`w-full max-w-[36rem] ${inverte ? "lg:order-2 lg:justify-self-end" : ""}`}>
                    <ClipeReal id={p.id} titulo={p.titulo} formato="vertical" />
                  </div>
                  <div>{texto}</div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="empresa" aria-labelledby="t-empresa" className="bg-[linear-gradient(var(--color-tinta),var(--color-azul)_55svh)] text-white">
          <div className="faixa pb-28 pt-28 lg:pb-40 lg:pt-44">
            <h2 id="t-empresa" className="medio surgir max-w-[20ch]">Da segurança eletrônica à energia solar</h2>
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
            <div className={`mt-24 grid gap-14 lg:mt-36 lg:gap-24 ${midia.fotoCeo ? "lg:grid-cols-[5fr_7fr]" : ""}`}>
              {midia.fotoCeo && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={midia.fotoCeo} alt={ceo.nome} loading="lazy" className="h-auto w-full" />
              )}
              <div>
                <p className="text-xl text-white/80">CEO</p>
                <h2 id="t-ceo" className="titulo surgir mt-3">{ceo.nome}</h2>
                <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">
                  <p className="surgir text-[clamp(1.4rem,2.2vw,2.2rem)] font-medium leading-[1.15] tracking-tight">
                    Mais de 23 anos de experiência em segurança eletrônica e prestação de serviços.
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

        <section aria-labelledby="t-futuro" className="relative flex min-h-svh items-end overflow-clip bg-tinta text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cenas/fechamento.webp" alt="" loading="lazy" className="deriva absolute inset-0 h-full w-full object-cover object-[82%_50%] lg:object-[70%_50%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#07090dd9,#07090d40_50%,#07090d00_75%),linear-gradient(var(--color-azul)_4%,#0e2a4f00_30%)]" />
          <div className="faixa relative pb-14 pt-52 lg:pb-20">
            <h2 id="t-futuro" className="colosso max-w-[11ch]">Energia que transforma o futuro</h2>
          </div>
          <div aria-hidden className="nevoa pointer-events-none absolute inset-0 bg-papel" />
        </section>

        <section id="orcamento" aria-labelledby="t-orcamento" className="bg-papel">
          <div className="faixa grid gap-16 pb-28 pt-24 lg:grid-cols-[5fr_7fr] lg:gap-24 lg:pb-32 lg:pt-32">
            <div>
              <h2 id="t-orcamento" className="titulo max-w-[9ch]">Vamos ao seu projeto</h2>
              <p className="mt-7 max-w-[34ch] text-xl text-ardosia">Conte o tipo de imóvel, a cidade e o que você quer instalar.</p>
              {linkWhatsapp && <a href={linkWhatsapp} className="botao mt-9" target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>}
              <dl className="mt-12 space-y-6">
                <div><dt className="text-ardosia">E-mail comercial</dt><dd><a className="elo break-all text-xl" href={`mailto:${empresa.emailComercial}`}>{empresa.emailComercial}</a></dd></div>
                <div><dt className="text-ardosia">E-mail adicional</dt><dd><a className="elo break-all text-xl" href={`mailto:${empresa.emailAdicional}`}>{empresa.emailAdicional}</a></dd></div>
              </dl>
            </div>
            <Formulario />
          </div>
        </section>
      </main>
      <footer className="bg-white">
        <div className="faixa flex flex-col gap-12 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-24">
          <Logo className="w-56" />
          <div className="lg:text-right">
            <p className="text-3xl font-medium tracking-tight">{empresa.nome}</p>
            <p className="mt-2 text-lg text-ardosia">{empresa.slogan}</p>
            <p className="mt-6 text-sm text-ardosia">A vista aérea do terreno e as imagens de soluções são ilustrativas e não mostram obras da Betel. O filme de abertura e os vídeos de execução e de projetos são reais.</p>
            <p className="mt-1 text-sm text-ardosia">© {new Date().getFullYear()} {empresa.nome}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

/** Com movimento, a imagem vem do palco contínuo; sem movimento, cada cena mostra a sua. */
function Cena({ quadro, titulo, primeira, children }: { quadro: Quadro; titulo: string; primeira?: boolean; children: React.ReactNode }) {
  return (
    <article className="relative flex min-h-svh items-end overflow-clip">
      <div aria-hidden className="absolute inset-0 bg-tinta mov:hidden">
        <ImagemCena q={quadro} />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#07090d_38%,#07090db3_55%,#07090d1a_80%)] lg:[mask-image:linear-gradient(to_bottom,transparent_4%,#000_36%)] lg:bg-[linear-gradient(to_right,#07090dd9,#07090d80_38%,#07090d00_66%),linear-gradient(to_top,#07090d,#07090d00_50%)]" />
      </div>
      {primeira && <div aria-hidden className="clareia pointer-events-none absolute inset-0 bg-[linear-gradient(#fff_4%,#ffffffb3_30%,#ffffff00_78%)]" />}
      <div className="faixa ceder relative pb-12 pt-[46svh] lg:pb-16 lg:pt-36">
        <h3 className="titulo mb-7 max-w-[10ch] lg:mb-9">{titulo}</h3>
        {children}
      </div>
    </article>
  );
}
