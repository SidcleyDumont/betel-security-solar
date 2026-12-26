import { solucoes } from "@/content/site";

const LIMITES = { nome: 120, empresa: 120, telefone: 30, email: 160, solucao: 60, mensagem: 3000 } as const;
type Campo = keyof typeof LIMITES;

const erro = (codigo: string, status: number, campos?: Campo[]) =>
  Response.json({ ok: false, codigo, campos }, { status });

export async function POST(request: Request) {
  let corpo: Record<string, unknown>;
  try {
    const texto = await request.text();
    if (texto.length > 12_000) return erro("invalido", 413);
    corpo = JSON.parse(texto);
    if (!corpo || typeof corpo !== "object") throw new Error();
  } catch {
    return erro("invalido", 400);
  }

  // Campo invisível: só robôs preenchem.
  if (corpo.site) return Response.json({ ok: true });

  const dados = {} as Record<Campo, string>;
  const invalidos: Campo[] = [];
  for (const campo of Object.keys(LIMITES) as Campo[]) {
    const valor = typeof corpo[campo] === "string" ? (corpo[campo] as string).trim() : "";
    dados[campo] = valor;
    if (valor.length > LIMITES[campo] || (!valor && campo !== "empresa")) invalidos.push(campo);
  }
  if (!invalidos.includes("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) invalidos.push("email");
  if (!invalidos.includes("telefone") && dados.telefone.replace(/\D/g, "").length < 10) invalidos.push("telefone");
  const solucao = solucoes.find((s) => s.id === dados.solucao);
  if (!solucao && !invalidos.includes("solucao")) invalidos.push("solucao");
  if (invalidos.length) return erro("campos", 422, invalidos);

  if (process.env.ORCAMENTO_ENVIO_ATIVO !== "sim") return erro("inativo", 503);

  const destino = process.env.ORCAMENTO_DESTINO || "betelssolar@yahoo.com";
  const origem = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  try {
    const resposta = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(destino)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Origin: origem, Referer: `${origem}/` },
      body: JSON.stringify({
        Nome: dados.nome,
        Empresa: dados.empresa || "Não informada",
        Telefone: dados.telefone,
        email: dados.email,
        Solução: solucao!.nome,
        Mensagem: dados.mensagem,
        _subject: `Pedido de orçamento: ${solucao!.nome}`,
        _template: "table",
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const retorno = (await resposta.json().catch(() => null)) as { success?: string | boolean } | null;
    if (!resposta.ok || String(retorno?.success) !== "true") return erro("envio", 502);
    return Response.json({ ok: true });
  } catch {
    return erro("envio", 502);
  }
}
