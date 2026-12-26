/* eslint-disable @next/next/no-img-element */
import { midia } from "@/lib/midia";

/** Logo oficial, sem alteração. No JPEG atual só a margem branca do arquivo fica fora do quadro. */
export function Logo({ className = "" }: { className?: string }) {
  const alt = "Betel Security Energia Solar, distribuidor autorizado Intelbras";
  if (midia.logoAlta) return <img src={midia.logoAlta} alt={alt} className={`bg-white object-contain ${className}`} />;
  return (
    <span className={`relative block aspect-[320/394] overflow-hidden bg-white ${className}`}>
      <img
        src="/brand/logo-original/logo-betel-original.jpeg"
        alt={alt}
        width={500}
        height={500}
        className="absolute left-[-28.125%] top-0 h-auto w-[156.25%] max-w-none"
      />
    </span>
  );
}
