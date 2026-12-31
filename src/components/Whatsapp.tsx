"use client";
import { useEffect, useRef } from "react";
import { linkWhatsapp } from "@/content/site";

export function IconeWhatsapp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.5 4 1.7.7 2.3.8 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

const TEXTOS = "main :is(h1,h2,h3,p,li,dt,dd,label,figcaption,button):not(:has(h3,div,img)), footer :is(p,a,dt,dd)";
const FOLGA = 6;

/** Aparece ao rolar. Nunca fica sobre texto, botão ou campo: sobe até um espaço livre e, se não houver, sai de cena. */
export function Whatsapp() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    let raf = 0;
    let subida = 0;
    const ver = () => {
      raf = 0;
      const a = ref.current;
      if (!a) return;
      const lado = a.offsetWidth;
      const margem = parseFloat(getComputedStyle(a).right);
      const x = window.innerWidth - lado - margem - FOLGA;
      const y = window.innerHeight - lado - margem;
      const passo = lado + 12;
      // Só as linhas de texto que chegam à faixa por onde o botão pode passar.
      const linhas: DOMRect[] = [];
      const perto = (r: DOMRect) => r.width > 0 && r.right > x && r.left < window.innerWidth && r.bottom > y - 2 * passo - FOLGA && r.top < window.innerHeight;
      for (const e of document.querySelectorAll<HTMLElement>(`${TEXTOS}, main :is(.botao, .btn, .link-verde, .campo)`)) {
        const caixa = e.getBoundingClientRect();
        if (!perto(caixa) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        if (e.matches(".botao, .btn, .link-verde, .campo, button")) linhas.push(caixa);
        else {
          const texto = document.createRange();
          texto.selectNodeContents(e);
          linhas.push(...[...texto.getClientRects()].filter(perto));
        }
      }
      const livre = (n: number) => !linhas.some((r) => r.bottom > y - n * passo - FOLGA && r.top < y - n * passo + lado + FOLGA);
      const lugar = [subida, 0, 1, 2].find(livre);
      const mostrar = window.scrollY > window.innerHeight * 0.5 && lugar !== undefined;
      if (lugar !== undefined) {
        subida = lugar;
        a.style.setProperty("--subida", `${-lugar * passo}px`);
      }
      a.dataset.visivel = mostrar ? "sim" : "nao";
    };
    const pedir = () => { raf ||= requestAnimationFrame(ver); };
    ver();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);
  return (
    <a ref={ref} href={linkWhatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Betel no WhatsApp" className="flutua fixed bottom-[max(0.625rem,env(safe-area-inset-bottom))] right-2.5 z-40 grid size-13 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_6px_20px_#07090d59] lg:bottom-7 lg:right-7 lg:size-16">
      <IconeWhatsapp className="size-7 lg:size-8" />
    </a>
  );
}
