import type { NomeIcone } from "@/components/Icones";

/** As três áreas do portal e seus serviços. Alimenta o menu, o rodapé, os cards e as páginas internas. */
export type Servico = {
  nome: string;
  icone: NomeIcone;
  /** Endereço da seção dentro da página da área. */
  ancora: string;
  /** Pedido pelo cliente, mas ainda sem confirmação de que a Betel presta. Não aparece na versão oficial. */
  aConfirmar?: true;
  /** Descrição neutra, usada enquanto o serviço espera confirmação. */
  texto?: string;
};

export type Area = {
  id: "seguranca-eletronica" | "energia-solar" | "mobilidade-eletrica";
  nome: string;
  href: string;
  icone: NomeIcone;
  resumo: string;
  servicos: Servico[];
};

const catalogo: Area[] = [
  {
    id: "seguranca-eletronica",
    nome: "Segurança Eletrônica",
    href: "/seguranca-eletronica",
    icone: "escudo",
    resumo: "Imagem, acesso e monitoramento em um só projeto.",
    servicos: [
      { nome: "Câmeras", icone: "camera", ancora: "cameras" },
      { nome: "Alarmes", icone: "alarme", ancora: "alarmes", aConfirmar: true, texto: "Sensores que avisam quando há abertura ou movimento no local." },
      { nome: "Controle de acesso", icone: "acesso", ancora: "controle-de-acesso" },
      { nome: "Redes e telefonia", icone: "rede", ancora: "redes-e-telefonia" },
      { nome: "Instalação", icone: "ferramenta", ancora: "instalacao", aConfirmar: true, texto: "Montagem, cabeamento e configuração dos equipamentos no local." },
      { nome: "Manutenção", icone: "ajuste", ancora: "manutencao", aConfirmar: true, texto: "Revisão e correção dos equipamentos já instalados." },
    ],
  },
  {
    id: "energia-solar",
    nome: "Energia Solar",
    href: "/energia-solar",
    icone: "sol",
    resumo: "Projeto e instalação para residências e indústrias.",
    servicos: [
      { nome: "Projetos fotovoltaicos", icone: "projeto", ancora: "projetos" },
      { nome: "Sistemas on-grid, off-grid e híbrido", icone: "bateria", ancora: "sistemas" },
      { nome: "Instalação", icone: "ferramenta", ancora: "instalacao" },
      { nome: "Homologação", icone: "documento", ancora: "homologacao", aConfirmar: true, texto: "Processo que autoriza a ligação do sistema à rede da concessionária." },
      { nome: "Manutenção", icone: "ajuste", ancora: "manutencao", aConfirmar: true, texto: "Revisão dos painéis, do inversor e das conexões do sistema." },
    ],
  },
  {
    id: "mobilidade-eletrica",
    nome: "Mobilidade Elétrica",
    href: "/mobilidade-eletrica",
    icone: "carregador",
    resumo: "Pontos de recarga para casas, empresas e espaços públicos.",
    servicos: [
      { nome: "Carregadores veiculares", icone: "carregador", ancora: "carregadores" },
      { nome: "Wallbox", icone: "tomada", ancora: "wallbox", aConfirmar: true, texto: "Carregador fixado na parede, para a garagem de casa ou da empresa." },
      { nome: "Eletropostos", icone: "local", ancora: "eletropostos" },
      { nome: "Infraestrutura elétrica", icone: "raio", ancora: "infraestrutura-eletrica", aConfirmar: true, texto: "Circuito e proteção dedicados ao ponto de recarga." },
    ],
  },
];

/** Só no servidor: a versão oficial na Vercel nunca mostra serviço sem confirmação. */
const oficial = process.env.VERCEL_ENV === "production";
export const emRevisao = !oficial;

export const areasDoPortal: Area[] = oficial
  ? catalogo.map((a) => ({ ...a, servicos: a.servicos.filter((s) => !s.aConfirmar) }))
  : catalogo;

/** Linhas Intelbras. O site só confirma energia solar; as demais vieram do pedido do cliente. */
type Linha = Servico & { href: string };
const linhas: Linha[] = [
  { nome: "Energia solar", icone: "sol", ancora: "energia-solar", href: "/energia-solar" },
  { nome: "Câmeras de segurança", icone: "camera", ancora: "cameras", href: "/seguranca-eletronica#cameras", aConfirmar: true },
  { nome: "Alarmes", icone: "alarme", ancora: "alarmes", href: "/seguranca-eletronica#alarmes", aConfirmar: true },
  { nome: "Controle de acesso", icone: "acesso", ancora: "controle-de-acesso", href: "/seguranca-eletronica#controle-de-acesso", aConfirmar: true },
  { nome: "Redes e telefonia", icone: "rede", ancora: "redes-e-telefonia", href: "/seguranca-eletronica#redes-e-telefonia", aConfirmar: true },
];
export const linhasIntelbras = linhas.filter((l) => emRevisao || !l.aConfirmar);

export const linksDiretos = [
  { nome: "Soluções Intelbras", href: "/solucoes-intelbras" },
  { nome: "Trabalhos", href: "/#trabalhos" },
  { nome: "Sobre", href: "/#sobre" },
];

/** Toda página do portal tem o seu formulário, já com a área escolhida. */
export const hrefOrcamento = "#orcamento";

export const areaDe = (id: Area["id"]) => areasDoPortal.find((a) => a.id === id)!;
