import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { empresa } from "@/content/site";
import { siteUrl } from "@/lib/url";
import { scriptMovimento } from "@/lib/script-movimento";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap", axes: ["wdth"] });

const titulo = "Betel Security Solar | Energia solar, mobilidade elétrica e segurança";
const descricao =
  "Projetos e instalações de energia solar, carregadores veiculares, segurança eletrônica e redes. Mais de 2,3 MW instalados. Solicite um orçamento.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")),
  title: titulo,
  description: descricao,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", locale: "pt_BR", siteName: empresa.nome, title: titulo, description: descricao },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={archivo.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptMovimento }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
