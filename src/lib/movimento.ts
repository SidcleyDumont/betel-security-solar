"use client";
import { useSyncExternalStore } from "react";

const ouvir = (f: () => void) => {
  window.addEventListener("movimento", f);
  return () => window.removeEventListener("movimento", f);
};

export const useMovimento = () =>
  useSyncExternalStore(ouvir, () => document.documentElement.dataset.mov === "sim", () => false);

export function definirMovimento(ligado: boolean) {
  const v = ligado ? "sim" : "nao";
  document.documentElement.dataset.mov = v;
  try {
    localStorage.setItem("movimento", v);
  } catch {}
  window.dispatchEvent(new Event("movimento"));
}
