import type { Metadata } from "next";
import type { Area } from "@/content/catalogo";
import type { Pagina } from "@/content/paginas";
import { empresa } from "@/content/site";
import { atendimento, negocio } from "./dados-estruturados";
import { siteUrl } from "./url";

/** Metadados de uma página interna. `openGraph` não herda do layout, por isso vem completo, com a imagem. */
export function metadadosDa({ href, tituloBusca: title, descricao: description }: Pagina): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: href } : undefined,
    openGraph: {
      type: "website",
      url: siteUrl ? href : undefined,
      locale: "pt_BR",
      siteName: empresa.nome,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: empresa.nome }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

/** Schema.org da página: trilha e serviço ligados à mesma empresa da homepage. Serviço sem confirmação fica fora. */
export function schemaDa(pagina: Pagina, area?: Area) {
  const url = `${siteUrl ?? ""}${pagina.href}`;
  const servicos = area?.servicos.filter((s) => !s.aConfirmar) ?? [];
  return {
    "@context": "https://schema.org",
    "@graph": [
      negocio,
      { "@type": "WebPage", "@id": `${url}#pagina`, url, name: pagina.tituloBusca, description: pagina.descricao, inLanguage: "pt-BR", about: { "@id": area ? `${url}#servico` : negocio["@id"] } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl ?? "/" },
          { "@type": "ListItem", position: 2, name: pagina.nome, item: url },
        ],
      },
      ...(area
        ? [{
            "@type": "Service",
            "@id": `${url}#servico`,
            name: area.nome,
            serviceType: area.nome,
            description: pagina.descricao,
            url,
            provider: { "@id": negocio["@id"] },
            areaServed: atendimento,
            hasOfferCatalog: { "@type": "OfferCatalog", name: area.nome, itemListElement: servicos.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.nome } })) },
          }]
        : []),
    ],
  };
}
