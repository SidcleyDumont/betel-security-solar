import { Icone, type NomeIcone } from "@/components/Icones";
import { BannerInterno, Bloco, Definicoes, OutrasAreas, ParaOrcamento, ServicosAConfirmar, Texto } from "@/components/Interna";
import { Portal } from "@/components/Portal";
import { Orcamento } from "@/components/Secoes";
import { Trabalhos } from "@/components/Trabalhos";
import { areaDe } from "@/content/catalogo";
import { paginas } from "@/content/paginas";
import { projetos } from "@/content/site";
import { metadadosDa, schemaDa } from "@/lib/seo";

const pagina = paginas.mobilidade;
const area = areaDe("mobilidade-eletrica");
export const metadata = metadadosDa(pagina);

const lugares: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "casa", titulo: "Em casa", texto: "O carro carrega na garagem, enquanto está parado." },
  { icone: "predio", titulo: "Na empresa", texto: "Recarga para a frota, para a equipe ou para quem visita." },
  { icone: "local", titulo: "Em espaços públicos", texto: "Eletropostos em locais de passagem ou de permanência." },
];

export default function MobilidadeEletrica() {
  return (
    <Portal atual={pagina.href} schema={schemaDa(pagina, area)}>
      <BannerInterno pagina={pagina} atalhos={area.servicos} solucao={area.id} foto={{ src: "/images/areas/mobilidade-eletrica.webp", alt: "Imagem ilustrativa: carregador de veículo elétrico na parede", ilustrativa: true }} />

      <section aria-labelledby="t-lugares" className="bg-verde-escuro py-14 text-white lg:py-20">
        <div className="conteudo">
          <h2 id="t-lugares" className="t-secao">Onde o carro fica parado, ele pode carregar</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {lugares.map((l) => (
              <li key={l.titulo} className="border-t-2 border-solar pt-5">
                <Icone nome={l.icone} className="size-9" />
                <h3 className="t-card mt-3">{l.titulo}</h3>
                <p className="mt-2 max-w-[36ch] text-white/85">{l.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Bloco id="carregadores" titulo="Carregadores veiculares">
        <div className="grid gap-x-16 lg:grid-cols-2">
          <div>
            <Texto>A escolha do carregador depende do veículo, do tempo que ele fica parado e da instalação elétrica do local.</Texto>
            <Definicoes itens={[["Carregadores residenciais", "Para a garagem de casa, no uso do dia a dia."], ["Carregadores para veículos elétricos", "Para empresas e locais que atendem mais de um veículo."]]} />
          </div>
          <ParaOrcamento titulo="O que ajuda no seu orçamento" itens={["O modelo do veículo", "Quantas vagas vão ter recarga", "A distância entre o quadro elétrico e a vaga", "Se a vaga é coberta ou fica ao tempo"]} />
        </div>
      </Bloco>

      <Bloco id="eletropostos" titulo="Eletropostos" cinza inverter foto={{ src: "/images/areas/eletroposto.webp", alt: "Imagem ilustrativa: eletroposto com cabo de recarga", ilustrativa: true }}>
        <Texto>Pontos de recarga para vários motoristas ao longo do dia, em empresas e espaços públicos.</Texto>
        <Definicoes itens={[["Localização", "Vagas de fácil acesso, sem atrapalhar a circulação."], ["Energia disponível", "O número de pontos depende do que a instalação elétrica do local suporta."]]} />
        <a href="#orcamento" data-solucao={area.id} className="link-verde mt-6">Pedir orçamento de eletroposto<Icone nome="seta" className="size-5" /></a>
      </Bloco>

      <Bloco id="recarga-solar" titulo="Recarga e energia solar no mesmo lugar" foto={{ src: "/images/projetos/usina-em-solo.webp", alt: "Painéis solares fixados em estrutura metálica no solo" }}>
        <Texto>A energia gerada pelos painéis também pode abastecer o ponto de recarga. Como a Betel trabalha nas duas áreas, os dois projetos podem ser pensados juntos.</Texto>
        <a href="/energia-solar" className="btn btn-contorno mt-6">Conhecer energia solar</a>
      </Bloco>

      <ServicosAConfirmar area={area} />
      <Trabalhos titulo="Montagem elétrica filmada pela Betel" texto="Barramentos, disjuntores e quadro elétrico: a base de qualquer instalação de energia." itens={projetos.filter((p) => p.id === "quadro-eletrico")} />
      <Orcamento inicial={area.id} titulo="Peça seu orçamento de recarga" texto="Conte onde o carregador vai ficar, a cidade e quantos veículos vão usar." />
      <OutrasAreas atual={pagina.href} />
    </Portal>
  );
}
