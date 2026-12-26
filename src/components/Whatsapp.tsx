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

/** Aparece ao rolar. Sai da frente enquanto um botão de orçamento ou o campo do formulário passa por baixo dele. */
export function Whatsapp() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    let raf = 0;
    const ver = () => {
      raf = 0;
      const a = ref.current;
      if (!a) return;
      const x = window.innerWidth - a.offsetWidth - 28;
      const y = window.innerHeight - a.offsetHeight - 28;
      const encobre = [...document.querySelectorAll<HTMLElement>("main .botao, main .campo, footer a, footer p")].some((b) => {
        const r = b.getBoundingClientRect();
        return r.width > 0 && r.right > x && r.bottom > y && r.top < window.innerHeight;
      });
      a.dataset.visivel = window.scrollY > window.innerHeight * 0.5 && !encobre ? "sim" : "nao";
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
    <a ref={ref} href={linkWhatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Betel no WhatsApp" className="flutua fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_6px_20px_#07090d59] lg:bottom-7 lg:right-7 lg:size-16">
      <IconeWhatsapp className="size-8" />
    </a>
  );
}
