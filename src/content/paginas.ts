/** Título, descrição e abertura de cada página interna. Só fatos já presentes no site ou confirmados pelo cliente. */
export type Pagina = {
  href: string;
  /** Nome curto, para a trilha de navegação. */
  nome: string;
  /** Aparecem na busca e ao compartilhar. */
  tituloBusca: string;
  descricao: string;
  titulo: string;
  texto: string;
};

export const paginas = {
  seguranca: {
    href: "/seguranca-eletronica",
    nome: "Segurança Eletrônica",
    tituloBusca: "Câmeras e controle de acesso em Mamanguape | Betel Security Solar",
    descricao: "Câmeras IP, monitoramento, controle de acesso, catracas, leitores faciais, redes e telefonia IP para empresas na Paraíba e no Rio Grande do Norte.",
    titulo: "Segurança eletrônica para ver, controlar e registrar",
    texto: "Câmeras, controle de acesso e a rede que liga tudo, pensados em um só projeto.",
  },
  solar: {
    href: "/energia-solar",
    nome: "Energia Solar",
    tituloBusca: "Energia solar on-grid, off-grid e híbrida na PB e RN | Betel",
    descricao: "Projeto e instalação de energia solar para residências e indústrias. Entenda on-grid, off-grid e híbrido, veja obras filmadas e peça seu orçamento.",
    titulo: "Energia solar, do projeto à usina instalada",
    texto: "Projeto e instalação para residências e indústrias, com ou sem baterias. Já são mais de 2,3 MW instalados.",
  },
  mobilidade: {
    href: "/mobilidade-eletrica",
    nome: "Mobilidade Elétrica",
    tituloBusca: "Carregadores para carros elétricos na PB e RN | Betel",
    descricao: "Carregadores residenciais, carregadores para veículos elétricos e eletropostos para casas, empresas e espaços públicos na Paraíba e no Rio Grande do Norte.",
    titulo: "Recarga para veículos elétricos onde você precisa",
    texto: "Pontos de recarga para casas, empresas e espaços públicos.",
  },
  intelbras: {
    href: "/solucoes-intelbras",
    nome: "Soluções Intelbras",
    tituloBusca: "Distribuidor autorizado Intelbras na PB e RN | Betel",
    descricao: "A Betel Security Solar é distribuidor autorizado Intelbras e atende a Paraíba e o Rio Grande do Norte. Conheça as soluções e peça seu orçamento.",
    titulo: "Soluções Intelbras com atendimento da Betel",
    texto: "Distribuidor autorizado Intelbras, com atendimento na Paraíba e no Rio Grande do Norte.",
  },
} satisfies Record<string, Pagina>;
