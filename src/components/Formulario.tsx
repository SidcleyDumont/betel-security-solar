"use client";
import { useEffect, useRef, useState } from "react";
import { chaveFormulario, empresa, solucoes, type SolucaoId } from "@/content/site";

const ASSUNTO = "Novo pedido de orçamento | Betel Security Solar";

type Estado = "pronto" | "enviando" | "enviado" | "erro" | "semChave";
const mensagens: Record<string, string> = {
  nome: "Informe seu nome.",
  empresa: "O nome da empresa está longo demais.",
  telefone: "Informe o telefone com DDD.",
  email: "Informe um e-mail válido.",
  solucao: "Escolha uma solução.",
  mensagem: "Conte o que você precisa.",
};

/** `inicial` deixa a solução da página já escolhida. */
export function Formulario({ inicial }: { inicial?: SolucaoId }) {
  const form = useRef<HTMLFormElement>(null);
  const [estado, setEstado] = useState<Estado>("pronto");
  const [erros, setErros] = useState<string[]>([]);
  const [mailto, setMailto] = useState("");
  // Antes de a página terminar de carregar, o navegador enviaria os dados pelo endereço: o botão espera.
  const [carregado, setCarregado] = useState(false);
  useEffect(() => setCarregado(true), []);

  // Os botões das soluções já deixam o assunto escolhido.
  useEffect(() => {
    const clique = (e: MouseEvent) => {
      const id = (e.target as Element).closest?.<HTMLElement>("[data-solucao]")?.dataset.solucao;
      const campo = form.current?.elements.namedItem("solucao") as HTMLSelectElement | null;
      if (id && campo) campo.value = id;
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, []);

  const falhar = (campos: string[]) => {
    setErros(campos);
    setEstado("pronto");
    (form.current?.elements.namedItem(campos[0]) as HTMLElement | null)?.focus();
  };

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const vazios = ["nome", "telefone", "email", "solucao", "mensagem"].filter((c) => !d[c]?.trim());
    if (d.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) vazios.push("email");
    if (d.telefone?.trim() && d.telefone.replace(/\D/g, "").length < 10) vazios.push("telefone");
    if (vazios.length) return falhar(vazios);
    // Campo invisível: só robôs preenchem.
    if (d.site) return setEstado("enviado");
    setErros([]);
    setEstado("enviando");
    const nomeSolucao = solucoes.find((s) => s.id === d.solucao)?.nome ?? "";
    const corpo = `Nome: ${d.nome}\nEmpresa: ${d.empresa || "Não informada"}\nTelefone: ${d.telefone}\nE-mail: ${d.email}\nSolução solicitada: ${nomeSolucao}\n\n${d.mensagem}`;
    setMailto(`mailto:${empresa.emailOrcamentos}?subject=${encodeURIComponent(ASSUNTO)}&body=${encodeURIComponent(corpo)}`);
    // Só acontece fora da versão oficial: sem a chave, o build de produção falha.
    if (!chaveFormulario) return setEstado("semChave");
    const limite = new AbortController();
    const relogio = setTimeout(() => limite.abort(), 20_000);
    try {
      // O Web3Forms recebe o pedido direto do navegador e entrega no e-mail dono da chave.
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: chaveFormulario,
          subject: ASSUNTO,
          from_name: "Betel Security Solar",
          replyto: d.email.trim(),
          Nome: d.nome.trim(),
          Empresa: d.empresa?.trim() || "Não informada",
          Telefone: d.telefone.trim(),
          "E-mail": d.email.trim(),
          "Solução solicitada": nomeSolucao,
          Mensagem: d.mensagem.trim(),
        }),
        signal: limite.signal,
      });
      const j = await r.json();
      if (r.ok && j.success === true) {
        form.current?.reset();
        setEstado("enviado");
      } else {
        // Só o código da resposta: nem a chave nem os dados da pessoa vão para o console.
        console.warn(`Formulário: o Web3Forms recusou o pedido (HTTP ${r.status}).`);
        setEstado("erro");
      }
    } catch {
      console.warn("Formulário: sem resposta válida do Web3Forms (rede, bloqueio ou demora).");
      setEstado("erro");
    } finally {
      clearTimeout(relogio);
    }
  }

  const props = (nome: string) => ({
    id: `f-${nome}`,
    name: nome,
    className: "campo",
    "aria-invalid": erros.includes(nome) || undefined,
    "aria-describedby": erros.includes(nome) ? `e-${nome}` : undefined,
  });
  const erro = (nome: string) =>
    erros.includes(nome) && <p id={`e-${nome}`} className="mt-1.5 text-sm font-medium text-[#b3261e]">{mensagens[nome]}</p>;
  const rotulo = (nome: string, texto: string) => <label htmlFor={`f-${nome}`} className="block font-medium text-ardosia">{texto}</label>;

  return (
    <form ref={form} onSubmit={enviar} noValidate className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>{rotulo("nome", "Nome")}<input {...props("nome")} autoComplete="name" maxLength={120} required />{erro("nome")}</div>
      <div>{rotulo("empresa", "Empresa (opcional)")}<input {...props("empresa")} autoComplete="organization" maxLength={120} />{erro("empresa")}</div>
      <div>{rotulo("telefone", "Telefone com DDD")}<input {...props("telefone")} type="tel" autoComplete="tel" maxLength={30} required />{erro("telefone")}</div>
      <div>{rotulo("email", "E-mail")}<input {...props("email")} type="email" autoComplete="email" maxLength={160} required />{erro("email")}</div>
      <div className="sm:col-span-2">
        {rotulo("solucao", "Tipo de solução")}
        <select {...props("solucao")} defaultValue={inicial ?? ""} required>
          <option value="" disabled>Escolha uma opção</option>
          {solucoes.map((s) => <option key={s.id} value={s.id}>{s.nome}</option>)}
        </select>
        {erro("solucao")}
      </div>
      <div className="sm:col-span-2">{rotulo("mensagem", "Mensagem")}<textarea {...props("mensagem")} rows={3} maxLength={3000} required />{erro("mensagem")}</div>
      <div hidden><label>Não preencha<input name="site" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <button type="submit" className="botao w-full sm:w-auto" disabled={!carregado || estado === "enviando"}>
          {estado === "enviando" ? "Enviando" : "Solicitar orçamento"}
        </button>
        <p className="mt-4 max-w-[52ch] text-sm text-ardosia">Privacidade: usamos os dados deste formulário só para responder ao seu pedido de orçamento.</p>
        <div role="status" className="mt-5 font-medium empty:hidden">
          {estado === "enviado" && "Pedido enviado. A Betel responde pelo telefone ou e-mail informado."}
          {(estado === "erro" || estado === "semChave") && (
            <p>
              {estado === "erro" ? "Não foi possível enviar agora." : "Versão de teste: o envio automático está desligado porque falta a chave do formulário."}{" "}
              <a className="underline decoration-solar decoration-2 underline-offset-4" href={mailto}>Enviar este pedido pelo seu e-mail</a>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
