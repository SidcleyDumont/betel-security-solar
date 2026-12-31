import { Icone, type NomeIcone } from "@/components/Icones";
import { BannerInterno, Bloco, Definicoes, OutrasAreas, ParaOrcamento, ServicosAConfirmar, Texto } from "@/components/Interna";
import { Portal } from "@/components/Portal";
import { Orcamento } from "@/components/Secoes";
import { areaDe } from "@/content/catalogo";
import { paginas } from "@/content/paginas";
import { metadadosDa, schemaDa } from "@/lib/seo";

const pagina = paginas.seguranca;
const area = areaDe("seguranca-eletronica");
export const metadata = metadadosDa(pagina);

const caminho: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "camera", titulo: "Captar", texto: "Câmeras IP, catracas e leitores faciais nos pontos definidos no projeto." },
  { icone: "rede", titulo: "Ligar", texto: "A rede de dados leva imagens e registros até onde eles são usados." },
  { icone: "escudo", titulo: "Acompanhar", texto: "O monitoramento reúne as imagens para quem cuida do local." },
];

export default function SegurancaEletronica() {
  return (
    <Portal atual={pagina.href} schema={schemaDa(pagina, area)}>
      <BannerInterno pagina={pagina} atalhos={area.servicos} solucao={area.id} foto={{ src: "/images/areas/seguranca-eletronica.webp", alt: "Imagem ilustrativa: câmera de segurança em uma parede", ilustrativa: true }} />

      <section aria-labelledby="t-caminho" className="bg-verde-escuro py-14 text-white lg:py-20">
        <div className="conteudo">
          <h2 id="t-caminho" className="t-secao max-w-[26ch]">Imagem, acesso e rede no mesmo projeto</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {caminho.map((c) => (
              <li key={c.titulo} className="border-t-2 border-solar pt-5">
                <Icone nome={c.icone} className="size-9" />
                <h3 className="t-card mt-3">{c.titulo}</h3>
                <p className="mt-2 text-white/85">{c.texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-[70ch] border-t border-white/25 pt-8 text-lg text-white/85">A segurança eletrônica é a origem da empresa: em 2004, ela nasceu como Betel Segurança Eletrônica. O CEO soma mais de 23 anos de experiência no setor.</p>
        </div>
      </section>

      <Bloco id="cameras" titulo="Câmeras IP e monitoramento">
        <div className="grid gap-x-16 lg:grid-cols-2">
          <div>
            <Texto>Câmeras IP enviam a imagem pela rede de dados, a mesma que atende computadores e telefones. Por isso, a posição de cada câmera e a capacidade da rede são pensadas juntas.</Texto>
            <Definicoes itens={[["Câmeras IP", "Cobrem entradas, corredores, estoques, pátios e outros pontos que você precisa ver."], ["Monitoramento", "Reúne as imagens das câmeras para acompanhar o que acontece no local."]]} />
          </div>
          <ParaOrcamento titulo="Para pedir o orçamento, tenha em mente" itens={["Quais pontos precisam aparecer na imagem", "Se são áreas internas, externas ou as duas", "Como é a iluminação à noite", "Se o local já tem câmeras ou rede de dados"]} />
        </div>
      </Bloco>

      <Bloco id="controle-de-acesso" titulo="Controle de acesso" cinza inverter foto={{ src: "/images/areas/controle-de-acesso.webp", alt: "Imagem ilustrativa: leitor facial instalado em uma parede", ilustrativa: true }}>
        <Texto>Define quem entra, por onde e em que momento. Serve para recepções, portarias e áreas restritas de empresas.</Texto>
        <Definicoes itens={[["Catracas eletrônicas", "Organizam a passagem e liberam uma pessoa por vez."], ["Leitores faciais", "Identificam a pessoa pelo rosto, sem chave nem cartão."]]} />
        <a href="#orcamento" data-solucao={area.id} className="link-verde mt-6">Pedir orçamento de controle de acesso<Icone nome="seta" className="size-5" /></a>
      </Bloco>

      <Bloco id="redes-e-telefonia" titulo="Redes e telefonia" foto={{ src: "/images/areas/redes.webp", alt: "Imagem ilustrativa: cabos de rede ligados em um rack", ilustrativa: true }}>
        <Texto>A rede que liga computadores, telefones e câmeras da empresa. Quando ela é bem planejada, voz, dados e imagem dividem a mesma estrutura.</Texto>
        <Definicoes itens={[["Redes de informática e computadores", "Ligam estações de trabalho, equipamentos e câmeras da empresa."], ["Telefonia digital IP", "As ligações passam pela rede de dados, sem uma fiação telefônica separada."]]} />
        <a href="#orcamento" data-solucao="infraestrutura" className="link-verde mt-6">Pedir orçamento de rede ou telefonia<Icone nome="seta" className="size-5" /></a>
      </Bloco>

      <ServicosAConfirmar area={area} />
      <Orcamento inicial={area.id} titulo="Peça seu orçamento de segurança" texto="Conte o tipo de imóvel, a cidade e o que você precisa proteger ou controlar." />
      <OutrasAreas atual={pagina.href} />
    </Portal>
  );
}
