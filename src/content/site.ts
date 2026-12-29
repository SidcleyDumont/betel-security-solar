/** Textos e dados do site. Só entram fatos do briefing ou visíveis no material do cliente. */

// Chave do Web3Forms: define para qual e-mail vão os pedidos de orçamento.
// Deve ser criada com o e-mail de `emailOrcamentos` e cadastrada na Vercel (Production).
// Ela aparece no navegador, como o Web3Forms prevê. Só não fica no código.
export const chaveFormulario = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? "";

// Sem a chave, a publicação falha e o site que está no ar continua funcionando.
if (process.env.VERCEL_ENV === "production" && !chaveFormulario) {
  throw new Error("Falta a variável NEXT_PUBLIC_WEB3FORMS_KEY no ambiente Production da Vercel.");
}

export const empresa = {
  nome: "Betel Security Solar",
  slogan: "Energia e tecnologia a favor do seu negócio.",
  desde: 2004,
  emailComercial: "betelssolar@yahoo.com",
  emailAdicional: "claudomiroo@yahoo.com.br",
  /** Recebe os pedidos de orçamento. */
  emailOrcamentos: "claudomiroo@yahoo.com.br",
  /** Número com DDI e DDD, só dígitos. */
  whatsapp: "5583996353253",
  telefone: "(83) 99635-3253",
  whatsappMensagem: "Olá, Betel. Quero solicitar um orçamento.",
  atendimento: "Paraíba e Rio Grande do Norte",
  /** Confirmado pelo cliente. PENDENTE: CEP e horário de atendimento. */
  endereco: {
    rua: "Rua Rodrigues Alves, nº 10, Planalto",
    cidade: "Mamanguape",
    uf: "PB",
    mapa: "https://www.google.com/maps/search/?api=1&query=Betel+Security+energia+solar%2C+Rua+Rodrigues+Alves%2C+10%2C+Mamanguape%2C+PB",
  },
};

/** Título e descrição que aparecem na busca, na aba do navegador e ao compartilhar o link. */
export const busca = {
  titulo: "Energia solar e segurança em Mamanguape | Betel Security Solar",
  descricao:
    "Energia solar residencial e industrial, com ou sem baterias, carregadores veiculares e segurança eletrônica. Em Mamanguape, atende PB e RN. Peça orçamento.",
};

export const solucoes = [
  { id: "energia-solar", nome: "Energia solar" },
  { id: "mobilidade-eletrica", nome: "Mobilidade elétrica" },
  { id: "seguranca-eletronica", nome: "Segurança eletrônica" },
  { id: "infraestrutura", nome: "Infraestrutura tecnológica" },
] as const;

export type SolucaoId = (typeof solucoes)[number]["id"];

export const sistemas = [
  {
    id: "on-grid",
    nome: "On-grid",
    resumo: "Conectado à rede",
    texto:
      "Os painéis trabalham junto com a rede da concessionária. O que sobra vai para a rede; quando falta, a rede completa.",
  },
  {
    id: "off-grid",
    nome: "Off-grid",
    resumo: "Independente da rede",
    texto:
      "A energia do dia fica guardada em baterias e abastece o local sem ligação com a concessionária.",
  },
  {
    id: "hibrido",
    nome: "Híbrido",
    resumo: "Rede e baterias",
    texto:
      "Une painéis, rede e baterias. A reserva pode manter as cargas definidas no projeto quando a rede cai.",
  },
] as const;

export type SistemaId = (typeof sistemas)[number]["id"];

export const areas = [
  {
    id: "mobilidade-eletrica",
    titulo: "Mobilidade elétrica",
    texto: "Pontos de recarga para casas, empresas e espaços públicos.",
    itens: ["Carregadores residenciais", "Carregadores para veículos elétricos", "Eletropostos"],
    acao: "Pedir orçamento de carregador",
  },
  {
    id: "seguranca-eletronica",
    titulo: "Segurança eletrônica",
    texto: "Imagem, acesso e monitoramento em um só projeto.",
    itens: ["Câmeras IP", "Monitoramento", "Controle de acesso", "Catracas eletrônicas", "Leitores faciais"],
    acao: "Pedir orçamento de segurança",
  },
  {
    id: "infraestrutura",
    titulo: "Infraestrutura tecnológica",
    texto: "A rede que liga computadores, telefones e câmeras da empresa.",
    itens: ["Telefonia digital IP", "Redes de informática e computadores"],
    acao: "Pedir orçamento de rede",
  },
] as const;

/** Registros reais. PENDENTE: confirmar se as etapas pertencem à mesma obra. */
export const etapas = [
  {
    id: "covas",
    titulo: "O terreno marcado e aberto",
    texto: "As covas seguem o alinhamento das fileiras e recebem a base da estrutura.",
    alt: "Covas abertas em fileira no terreno gramado",
  },
  {
    id: "perfis",
    titulo: "Aço no lugar certo",
    texto: "Os perfis metálicos são distribuídos no terreno antes da montagem.",
    alt: "Perfis metálicos distribuídos sobre a grama",
  },
  {
    id: "quadro",
    titulo: "Cobre, aperto e proteção",
    texto: "Barramentos e disjuntores são montados no quadro que protege a instalação.",
    alt: "Quadro elétrico com barramentos de cobre e disjuntores",
  },
  {
    id: "usina",
    titulo: "Painéis voltados para o sol",
    texto: "Usina em solo, com os painéis fixados sobre a estrutura metálica.",
    alt: "Fileira de painéis solares em solo ao lado de um morro",
  },
] as const;

export const QUADROS_POR_ETAPA = 26;

/**
 * Vídeos do carrossel, na ordem em que aparecem. Para incluir mais um, copie um item, troque `id`, título e texto,
 * e coloque os arquivos public/videos/projetos/<id>.mp4 e public/images/projetos/<id>.webp (a capa).
 * PENDENTE: cidade, potência, ano e autorização de cada obra. Com null, o dado não aparece.
 */
export type Projeto = {
  id: string;
  titulo: string;
  texto: string;
  /** Descreve a capa do vídeo. */
  alt: string;
  local: string | null;
  potencia: string | null;
  ano: string | null;
};

export const projetos: Projeto[] = [
  {
    id: "usina-em-solo",
    titulo: "Usina solar em solo",
    texto: "Fileiras de painéis em terreno inclinado.",
    alt: "Painéis solares fixados em estrutura metálica no solo",
    local: null,
    potencia: null,
    ano: null,
  },
  {
    id: "estrutura-e-aterramento",
    titulo: "Estrutura e caixa de inspeção",
    texto: "Postes, contraventamento e caixa no solo.",
    alt: "Caixa de inspeção de concreto no solo, sob a estrutura metálica dos painéis",
    local: null,
    potencia: null,
    ano: null,
  },
  {
    id: "quadro-eletrico",
    titulo: "Montagem de quadro elétrico",
    texto: "Barramentos de cobre e disjuntores.",
    alt: "Disjuntores e barramentos de cobre sobre a placa de montagem de um quadro elétrico",
    local: null,
    potencia: null,
    ano: null,
  },
];

export const ceo = {
  nome: "Claudomiro José de Oliveira",
  formacao: ["Direito", "Técnico em Contabilidade", "Técnico em Eletrotécnica"],
};

export const linkWhatsapp = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(empresa.whatsappMensagem)}`;
