"use client";
import { useEffect } from "react";

const antigas: Record<string, string> = { projetos: "trabalhos", empresa: "sobre" };

/** Ao abrir o endereço já com âncora, vai até a seção e corrige enquanto a página termina de se montar. */
export function Ancora() {
  useEffect(() => {
    const nome = decodeURIComponent(window.location.hash.slice(1));
    const alvo = nome && document.getElementById(antigas[nome] ?? nome);
    if (!alvo) return;
    const gestos = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const ir = () => alvo.scrollIntoView({ behavior: "instant", block: "start" });
    const obs = new ResizeObserver(ir);
    const parar = () => {
      obs.disconnect();
      window.clearTimeout(fim);
      gestos.forEach((g) => window.removeEventListener(g, parar));
    };
    const fim = window.setTimeout(parar, 4000);
    gestos.forEach((g) => window.addEventListener(g, parar, { passive: true }));
    ir();
    obs.observe(document.body);
    return parar;
  }, []);
  return null;
}
