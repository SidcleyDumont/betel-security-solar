/** Ícones do portal: grade de 24, traço único, desenhados no próprio projeto. Sempre decorativos, ao lado de um texto. */
const desenhos = {
  escudo: "M12 3l7.5 2.8v5.4c0 4.6-3.1 8-7.5 9.8-4.4-1.8-7.5-5.2-7.5-9.8V5.8L12 3ZM8.8 12l2.3 2.3 4.2-4.6",
  camera: "M3.5 8.2l12.6-3.6 1.7 5.6-12.6 3.7-1.7-5.7ZM17.4 8.6l2.6-.8.9 3-2.6.8M8.4 13l1.2 4H4M4 14.5v5",
  alarme: "M6 17h12l-1.2-2V11a4.8 4.8 0 0 0-9.6 0v4L6 17ZM10.2 20h3.6M12 6.2V4M4 8.5c.3-1.6 1-2.9 2.1-4M20 8.5c-.3-1.6-1-2.9-2.1-4",
  acesso: "M6 3.5h12v17H6zM9.3 7h5.4M12 11.2a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM12 15v2.4",
  rede: "M9 3.5h6v5H9zM3.5 15.5h6v5h-6zM14.5 15.5h6v5h-6zM12 8.5V12M6.5 15.5V12h11v3.5",
  sol: "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4",
  projeto: "M4 5h16l1.5 11h-19L4 5ZM3.3 10.5h17.4M9.3 5l-.8 11M14.7 5l.8 11M12 16v4M8.5 20h7",
  bateria: "M3 7.5h16v9H3zM21.5 10.5v3M12 9.2 9.4 12.3h3.2L10 15.2",
  ferramenta: "M14.8 6.2a4 4 0 0 1 5-1l-2.6 2.6 1 1.9 2 .2 1-1.7a4.2 4.2 0 0 1-6 4.6L8.2 20a2.1 2.1 0 0 1-3-3l7.2-7a4.2 4.2 0 0 1 2.4-3.8Z",
  ajuste: "M4 7h9M17 7h3M15 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM4 17h3M11 17h9M9 15a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
  documento: "M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 13.5l2 2 4-4.2",
  carregador: "M5 20.5v-15a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v15M3.5 20.5h12M10 7.5l-2 3.5h3l-2 3.5M14 12h1.5a1.5 1.5 0 0 1 1.5 1.5v2.7a1.7 1.7 0 0 0 3.4 0V9.5L17.8 7",
  tomada: "M8 3.5v4M16 3.5v4M5.5 7.5h13V11a6.5 6.5 0 0 1-13 0V7.5ZM12 17.5v3.5",
  raio: "M13.5 3 5.5 13.5h5.5L10 21l8.5-11H13l.5-7Z",
  local: "M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21ZM12 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z",
  telefone: "M6.5 3.5 9.5 4l1.3 4-2 1.6a12 12 0 0 0 5.6 5.6l1.6-2 4 1.3.5 3a2 2 0 0 1-2 2.5A15.5 15.5 0 0 1 4 5.5a2 2 0 0 1 2.5-2Z",
  email: "M3.5 5.5h17v13h-17zM3.5 7l8.5 6 8.5-6",
  casa: "M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5.5h4V20",
  predio: "M5 20.5v-17h9v17M14 9h5v11.5M3 20.5h18M8 7.5h3M8 11h3M8 14.5h3",
  industria: "M3.5 20.5V10l5.5 3.5V10l5.5 3.5V4h4l1.5 16.5H3.5ZM7.5 17h1M12 17h1",
  certo: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17ZM8.3 12.2l2.6 2.6 4.8-5.3",
  play: "M8 5.5v13l10.5-6.5L8 5.5Z",
  seta: "M5 12h14M13 6l6 6-6 6",
  abaixo: "M6 9.5l6 6 6-6",
  menu: "M4 7h16M4 12h16M4 17h16",
  fechar: "M6 6l12 12M18 6 6 18",
} as const;

export type NomeIcone = keyof typeof desenhos;
export const nomesDosIcones = Object.keys(desenhos) as NomeIcone[];

export function Icone({ nome, className = "size-6" }: { nome: NomeIcone; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <path d={desenhos[nome]} />
    </svg>
  );
}
