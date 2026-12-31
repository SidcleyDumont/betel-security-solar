/* eslint-disable @next/next/no-img-element */
import { BannerInterno, Bloco, Definicoes, OutrasAreas, ParaOrcamento, ServicosAConfirmar, Texto } from "@/components/Interna";
import { Portal } from "@/components/Portal";
import { Orcamento } from "@/components/Secoes";
import { Trabalhos } from "@/components/Trabalhos";
import { areaDe } from "@/content/catalogo";
import { paginas } from "@/content/paginas";
import { etapas, projetos, sistemas, type SistemaId } from "@/content/site";
import { metadadosDa, schemaDa } from "@/lib/seo";

const pagina = paginas.solar;
const area = areaDe("energia-solar");
export const metadata = metadadosDa(pagina);

/** Comparação tirada dos textos dos sistemas em content/site.ts. PENDENTE: revisão técnica do cliente. */
const comparacao: Record<SistemaId, [string, string][]> = {
  "on-grid": [["Usa a rede da concessionária", "Sim"], ["Usa baterias", "Não"], ["Quando a rede cai", "O sistema também para"]],
  "off-grid": [["Usa a rede da concessionária", "Não"], ["Usa baterias", "Sim"], ["Quando a rede cai", "Não depende dela"]],
  hibrido: [["Usa a rede da concessionária", "Sim"], ["Usa baterias", "Sim"], ["Quando a rede cai", "Mantém as cargas definidas no projeto"]],
};

export default function EnergiaSolar() {
  return (
    <Portal atual={pagina.href} schema={schemaDa(pagina, area)}>
      <BannerInterno pagina={pagina} atalhos={area.servicos} solucao={area.id} foto={{ src: "/images/banner/banner.webp", celular: "/images/banner/banner-celular.webp", alt: "Painéis solares instalados em solo pela Betel" }} />

      <Bloco id="projetos" titulo="Projetos fotovoltaicos">
        <div className="grid gap-x-16 lg:grid-cols-2">
          <div>
            <Texto>O projeto parte de quanta energia o imóvel consome, do espaço disponível e do tipo de sistema. É ele que define os painéis, o inversor e, quando há reserva, as baterias.</Texto>
            <Definicoes itens={[["Residências", "Sistemas com ou sem baterias, de acordo com o consumo da casa."], ["Indústrias", "Sistemas dimensionados para o consumo da operação."]]} />
          </div>
          <ParaOrcamento titulo="O que ajuda no seu orçamento" itens={["Uma conta de luz recente", "A cidade e o tipo de imóvel", "Onde os painéis podem ficar: telhado ou terreno", "Se você precisa de energia quando a rede cai"]} />
        </div>
      </Bloco>

      <section id="sistemas" aria-labelledby="t-sistemas" className="bg-papel py-14 lg:py-20">
        <div className="conteudo">
          <h2 id="t-sistemas" className="t-secao">Qual sistema combina com o seu imóvel?</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-ardosia">A diferença está na ligação com a concessionária e no uso de baterias.</p>
          <ul className="mt-8 grid gap-6 lg:grid-cols-3">
            {sistemas.map((s) => (
              <li key={s.id} className="rounded-lg border border-linha bg-white p-6 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
                <h3 className="t-card">{s.nome}</h3>
                <p className="font-semibold text-verde">{s.resumo}</p>
                <p className="mb-5 mt-3 text-ardosia">{s.texto}</p>
                <dl>
                  {comparacao[s.id].map(([t, d]) => (
                    <div key={t} className="flex items-baseline justify-between gap-4 border-t border-linha py-3"><dt className="text-ardosia">{t}</dt><dd className="max-w-[18ch] text-right font-semibold">{d}</dd></div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="instalacao" aria-labelledby="t-instalacao" className="bg-white py-14 lg:py-20">
        <div className="conteudo">
          <h2 id="t-instalacao" className="t-secao">A instalação, etapa por etapa</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-ardosia">Imagens reais da Betel, em campo e na montagem elétrica. Elas reúnem registros distintos.</p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {etapas.map((e, i) => (
              <li key={e.id} className="surgir">
                <img src={`/images/execucao/${e.id}/12.webp`} alt={e.alt} width={432} height={768} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover sm:aspect-[4/5]" />
                <h3 className="mt-4 text-lg font-semibold leading-snug"><span className="text-verde">{i + 1}. </span>{e.titulo}</h3>
                <p className="mt-1.5 text-ardosia">{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ServicosAConfirmar area={area} />
      <Trabalhos titulo="Veja de perto" texto="Vídeos gravados pela Betel em obras e na montagem elétrica." itens={projetos} />
      <Orcamento inicial={area.id} titulo="Peça seu orçamento de energia solar" texto="Conte a cidade, o tipo de imóvel e se você quer ter reserva em baterias." />
      <OutrasAreas atual={pagina.href} />
    </Portal>
  );
}
