/**
 * Endereço público do site. Só a versão oficial (produção) aparece nos buscadores; as de teste continuam bloqueadas.
 * NEXT_PUBLIC_SITE_URL tem prioridade: use quando houver domínio próprio.
 */
const producao =
  process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || producao;
