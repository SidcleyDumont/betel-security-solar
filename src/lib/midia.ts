import "server-only";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { SolucaoId } from "@/content/site";

const primeiro = (...caminhos: string[]) =>
  caminhos.find((c) => existsSync(join(process.cwd(), "public", c))) ?? null;

const cena = (id: SolucaoId) =>
  primeiro(`/images/produtos/${id}.webp`, `/images/produtos/${id}.jpg`) ?? `/images/cenas/${id}.webp`;

/** Sequência de quadros 000.webp, 001.webp... de uma pasta de public. */
export type Sequencia = { pasta: string; total: number };
const sequencia = (pasta: string): Sequencia | null => {
  const dir = join(process.cwd(), "public", pasta);
  const total = existsSync(dir) ? readdirSync(dir).filter((f) => /^\d{3}\.webp$/.test(f)).length : 0;
  return total > 1 ? { pasta, total } : null;
};

const vinheta = primeiro("/brand/logo-animation/vinheta.mp4");

/** Basta colocar o arquivo na pasta com um destes nomes: a página passa a usá-lo no próximo build. */
export const midia = {
  heroVideo: "/videos/hero/hero.mp4",
  heroVideoCelular: primeiro("/videos/hero/hero-celular.mp4"),
  /** Versões menores, para navegadores que leem AV1. O MP4 continua valendo para os demais. */
  heroWebm: primeiro("/videos/hero/hero.webm"),
  heroWebmCelular: primeiro("/videos/hero/hero-celular.webm"),
  heroImagem: primeiro("/images/hero.webp", "/images/hero.jpg") ?? "/images/cenas/fechamento.webp",
  heroImagemCelular: primeiro("/images/hero-celular.webp", "/images/hero-celular.jpg"),
  /** Vista de cima dos painéis, conduzida pela rolagem, que termina dentro do número. */
  descida: sequencia("/images/descida/definitiva-computador"),
  descidaCelular: sequencia("/images/descida/definitiva-celular"),
  videoEnergiaSolar: primeiro("/videos/solucoes/energia-solar.mp4"),
  videoTerreno: primeiro("/videos/institucional/terreno.mp4"),
  cenas: {
    "energia-solar": cena("energia-solar"),
    "mobilidade-eletrica": cena("mobilidade-eletrica"),
    "seguranca-eletronica": cena("seguranca-eletronica"),
    infraestrutura: cena("infraestrutura"),
  } satisfies Record<SolucaoId, string>,
  /** Fotos dos cards das áreas. Para trocar, basta substituir o arquivo em public/images/areas. */
  areas: {
    "energia-solar": primeiro("/images/areas/energia-solar.webp") ?? "/images/projetos/usina-em-solo.webp",
    "seguranca-eletronica": primeiro("/images/areas/seguranca-eletronica.webp") ?? "/images/cenas/seguranca-eletronica.webp",
    "mobilidade-eletrica": primeiro("/images/areas/mobilidade-eletrica.webp") ?? "/images/cenas/mobilidade-eletrica.webp",
  },
  vinheta: vinheta === null ? null : {
    video: vinheta,
    videoCelular: primeiro("/brand/logo-animation/vinheta-celular.mp4"),
    imagem: primeiro("/brand/logo-animation/vinheta.webp"),
    imagemCelular: primeiro("/brand/logo-animation/vinheta-celular.webp"),
  },
  fotoCeo: primeiro("/images/equipe/claudomiro.webp", "/images/equipe/claudomiro.jpg"),
};
