import { areas, busca, empresa, sistemas } from "@/content/site";
import { siteUrl } from "@/lib/url";

export const atendimento = ["Paraíba", "Rio Grande do Norte"].map((name) => ({ "@type": "State", name }));

/** Só repete o que está na página ou foi confirmado pelo cliente. */
const servicos = [
  ...sistemas.map((s) => ({ nome: `Energia solar ${s.nome === "Híbrido" ? "híbrida com baterias" : s.nome.toLowerCase()}`, texto: s.texto })),
  ...areas.map((a) => ({ nome: a.titulo, texto: `${a.texto} ${a.itens.join(", ")}.` })),
];

export const negocio = {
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

export const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    negocio,
    ...(siteUrl
      ? [{ "@type": "WebSite", "@id": `${siteUrl}/#site`, url: siteUrl, name: empresa.nome, inLanguage: "pt-BR", publisher: { "@id": negocio["@id"] } }]
      : []),
  ],
};
