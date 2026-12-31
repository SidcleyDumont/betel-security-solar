import { Portal } from "@/components/Portal";
import { Aplicacoes, AreasDeAtuacao, Banner, Orcamento, PorQueBetel, SolucoesIntelbras } from "@/components/Secoes";
import { Trabalhos } from "@/components/Trabalhos";
import { projetos } from "@/content/site";
import { dadosEstruturados } from "@/lib/dados-estruturados";

export default function Pagina() {
  return (
    <Portal schema={dadosEstruturados}>
      <Banner />
      <AreasDeAtuacao />
      <SolucoesIntelbras />
      <PorQueBetel />
      <Trabalhos titulo="Trabalhos filmados pela Betel" itens={projetos} />
      <Aplicacoes />
      <Orcamento />
    </Portal>
  );
}
