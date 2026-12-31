import { areasDoPortal, hrefOrcamento, linksDiretos } from "@/content/catalogo";
import { Ancora } from "./Ancora";
import { Cabecalho } from "./Cabecalho";
import { Rodape } from "./Rodape";
import { Whatsapp } from "./Whatsapp";

/** Moldura comum a todas as páginas: cabeçalho, conteúdo, WhatsApp e rodapé. */
export function Portal({ atual, schema, children }: { atual?: string; schema: object; children: React.ReactNode }) {
  return (
    <div className="portal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <a href="#conteudo" className="btn fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Ir para o conteúdo</a>
      <Ancora />
      <Cabecalho areas={areasDoPortal} links={linksDiretos} orcamento={hrefOrcamento} atual={atual} />
      <main id="conteudo">{children}</main>
      <Whatsapp />
      <Rodape />
    </div>
  );
}
