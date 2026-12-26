/* eslint-disable @next/next/no-img-element */

/**
 * As duas marcas lado a lado. Recortes da arte original, sem o resíduo do JPEG em volta e com fundo transparente.
 * A arte original tem só 500 px: acima de uns 160 px de largura ela perde nitidez. PENDENTE: arte em alta ou vetor.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo inline-flex items-center gap-[0.18em] ${className}`}>
      <img src="/brand/logo-limpa/betel.webp" alt="Betel Security Energia Solar" width={312} height={261} className="h-[1em] w-auto max-w-none" />
      <img src="/brand/logo-limpa/selo-intelbras.webp" alt="Distribuidor autorizado Intelbras" width={271} height={124} className="h-[0.56em] w-auto max-w-none" />
    </span>
  );
}
