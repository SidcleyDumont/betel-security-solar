import { Filme } from "./Filme";

/** O número é uma janela: a camada branca com texto preto, em modo "screen", deixa ver o filme só nos algarismos. */
/** Com a descida ativa o número já encerra a abertura; esta versão fica para quem navega sem movimento. */
export function Potencia({ naAbertura }: { naAbertura: boolean }) {
  return (
    <section aria-labelledby="t-potencia" className={`bg-white ${naAbertura ? "mov:hidden" : ""}`}>
      <div className="faixa pb-14 pt-16 lg:pb-24 lg:pt-28">
        <h2 id="t-potencia" className="sr-only">Mais de 2,3 MW instalados em energia solar fotovoltaica</h2>
        <div aria-hidden className="surgir">
          <div className="relative isolate overflow-hidden bg-azul">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/cenas/potencia.webp" alt="" width={1280} height={720} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <Filme video="/videos/institucional/potencia.mp4" />
            <p className="relative -m-px whitespace-nowrap bg-white text-center text-[min(23.4vw,25rem)] font-bold leading-[0.98] tracking-[-0.065em] text-black mix-blend-screen lg:text-[min(22.6vw,25rem)]">
              +2,3 MW
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <p aria-hidden className="max-w-[18ch] text-[clamp(1.7rem,3.3vw,3.4rem)] font-medium leading-[1.04] tracking-tight">
            instalados em energia solar fotovoltaica
          </p>
          <p className="max-w-[34ch] text-lg text-ardosia lg:text-xl">
            Projeto e instalação para residências e indústrias. Empresa em atividade desde 2004.
          </p>
        </div>
      </div>
    </section>
  );
}
