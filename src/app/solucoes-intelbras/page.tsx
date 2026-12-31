import { AConfirmar } from "@/components/Cabecalho";
import { Icone } from "@/components/Icones";
import { BannerInterno, Bloco, Definicoes, OutrasAreas, ParaOrcamento, Texto } from "@/components/Interna";
import { Portal } from "@/components/Portal";
import { condicoes, Orcamento } from "@/components/Secoes";
import { emRevisao, linhasIntelbras } from "@/content/catalogo";
import { paginas } from "@/content/paginas";
import { metadadosDa, schemaDa } from "@/lib/seo";

const pagina = paginas.intelbras;
export const metadata = metadadosDa(pagina);

export default function SolucoesIntelbras() {
  const outras = linhasIntelbras.filter((l) => l.ancora !== "energia-solar");
  return (
    <Portal atual={pagina.href} schema={schemaDa(pagina)}>
      <BannerInterno pagina={pagina} solucao="energia-solar" foto={{ src: "/images/projetos/usina-em-solo.webp", alt: "Painéis solares fixados em estrutura metálica no solo" }} />

      <section aria-labelledby="t-papeis" className="bg-papel py-14 lg:py-20">
        <div className="conteudo grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-limpa/selo-intelbras.webp" alt="Distribuidor autorizado Intelbras" width={271} height={124} className="h-auto w-44" />
            <h2 id="t-papeis" className="t-secao mt-6">O fabricante e quem atende você</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Papel titulo="Intelbras" itens={condicoes.slice(0, 3)} />
            <Papel titulo="Betel Security Solar" itens={[["Distribuidor autorizado", "Fornece soluções da marca na Paraíba e no Rio Grande do Norte."], ["Projeto e instalação", "Em energia solar, para residências e indústrias."], condicoes[3]]} destaque />
          </div>
        </div>
      </section>

      <Bloco id="energia-solar" titulo="Energia solar Intelbras">
        <div className="grid gap-x-16 lg:grid-cols-2">
          <div>
            <Texto>A Betel atende a Paraíba e o Rio Grande do Norte com energia solar da marca. Os equipamentos são definidos no projeto, de acordo com o tipo de sistema.</Texto>
            <h3 className="mt-7 font-semibold">Tipos de sistema que a Betel projeta</h3>
            <Definicoes itens={[["On-grid", "Conectado à rede da concessionária."], ["Off-grid", "Independente da rede, com baterias."], ["Híbrido", "Une painéis, rede e baterias."]]} />
            <a href="/energia-solar#sistemas" className="link-verde mt-6">Comparar os três sistemas<Icone nome="seta" className="size-5" /></a>
          </div>
          <ParaOrcamento titulo="Para um orçamento com Intelbras, informe" itens={["A cidade e o tipo de imóvel", "Uma conta de luz recente", "Se você quer reserva em baterias", "Se já tem equipamentos da marca"]} />
        </div>
      </Bloco>

      {emRevisao && (
        <section aria-labelledby="t-linhas" className="border-t border-linha bg-white py-14 lg:py-20">
          <div className="conteudo">
            <h2 id="t-linhas" className="t-secao">Segurança e redes Intelbras</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {outras.map((l) => (
                <li key={l.ancora}>
                  <a href={l.href} className="card flex h-full flex-col gap-3 p-6"><Icone nome={l.icone} className="size-9 text-verde" /><span className="t-card">{l.nome}</span><span><AConfirmar /></span></a>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-lg border border-dashed border-ardosia p-6 text-ardosia">Espaço para os equipamentos Intelbras que a Betel utiliza, com foto e uso de cada um. Aguarda a lista e as imagens autorizadas do cliente.</p>
          </div>
        </section>
      )}

      <Orcamento inicial="energia-solar" titulo="Peça seu orçamento com Intelbras" />
      <OutrasAreas atual={pagina.href} />
      <p className="conteudo pb-10 text-sm text-ardosia">Intelbras é marca de seu titular. Este site pertence à Betel Security Solar, distribuidor autorizado, e não ao fabricante.</p>
    </Portal>
  );
}

function Papel({ titulo, itens, destaque }: { titulo: string; itens: string[][]; destaque?: boolean }) {
  return (
    <div className={`rounded-lg border bg-white p-6 ${destaque ? "border-2 border-verde" : "border-linha"}`}>
      <h3 className="t-card">{titulo}</h3>
      <dl className="mt-4 space-y-4">
        {itens.map(([t, d]) => <div key={t}><dt className="font-semibold">{t}</dt><dd className="mt-0.5 text-ardosia">{d}</dd></div>)}
      </dl>
    </div>
  );
}
