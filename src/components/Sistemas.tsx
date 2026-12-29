"use client";
import { useId, useRef, useState } from "react";
import { sistemas, type SistemaId } from "@/content/site";

const componentes = [
  ["Painéis", ["on-grid", "off-grid", "hibrido"]],
  ["Inversor", ["on-grid", "off-grid", "hibrido"]],
  ["Baterias", ["off-grid", "hibrido"]],
  ["Rede", ["on-grid", "hibrido"]],
] as const;

export function Sistemas() {
  const [id, setId] = useState<SistemaId>("on-grid");
  const base = useId();
  const abas = useRef<(HTMLButtonElement | null)[]>([]);

  const tecla = (e: React.KeyboardEvent, i: number) => {
    const n = sistemas.length;
    const novo = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i + n - 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (novo === undefined) return;
    e.preventDefault();
    setId(sistemas[novo].id);
    abas.current[novo]?.focus();
  };

  return (
    <div className="w-full max-w-3xl">
      <div role="tablist" aria-label="Tipo de sistema solar" className="flex gap-7 lg:gap-10">
        {sistemas.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => { abas.current[i] = el; }}
            role="tab"
            type="button"
            id={`${base}-${s.id}`}
            aria-selected={s.id === id}
            aria-controls={`${base}-painel`}
            tabIndex={s.id === id ? 0 : -1}
            onClick={() => setId(s.id)}
            onKeyDown={(e) => tecla(e, i)}
            className={`min-h-12 border-b-2 text-xl font-medium transition-colors lg:text-2xl ${
              s.id === id ? "border-solar text-white" : "border-transparent text-white/65 hover:text-white"
            }`}
          >
            {s.nome}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-painel`} aria-labelledby={`${base}-${id}`} className="mt-6">
        {/* Os três textos ficam na página, para os buscadores lerem; só o do sistema escolhido aparece. */}
        {sistemas.map((s) => (
          <p key={s.id} hidden={s.id !== id} className="min-h-[7.5rem] max-w-[46ch] text-lg text-[#dde2ea] sm:min-h-[5.5rem]">{s.texto}</p>
        ))}
        <ul aria-label="Componentes do sistema" className="grid grid-cols-4 gap-1.5 lg:gap-3">
          {componentes.map(([nome, usos]) => {
            const usa = (usos as readonly string[]).includes(id);
            return (
              <li key={nome} aria-hidden={!usa} className={`border-t-[3px] pt-2.5 text-[0.8rem] font-medium transition-colors duration-500 sm:text-base ${usa ? "border-solar text-white" : "border-white/20 text-white/35"}`}>
                {nome}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
