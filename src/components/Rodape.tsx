import { AConfirmar } from "./Cabecalho";
import { areasDoPortal, hrefOrcamento, linksDiretos } from "@/content/catalogo";
import { empresa, linkWhatsapp } from "@/content/site";
import { Icone } from "./Icones";
import { Logo } from "./Logo";

const elo = "inline-flex min-h-11 items-center gap-2 text-ardosia underline-offset-4 hover:text-verde hover:underline";

export function Rodape() {
  const { rua, cidade, uf, mapa } = empresa.endereco;
  return (
    <footer className="border-t-4 border-verde bg-papel">
      <div className="conteudo py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_2.6fr] lg:gap-16">
          <div>
            <Logo className="text-[4rem] mix-blend-multiply" />
            <p className="mt-5 text-lg font-semibold">{empresa.nome}</p>
            <p className="mt-1 max-w-[26ch] text-ardosia">{empresa.slogan}</p>
            <p className="mt-1 text-ardosia">Desde {empresa.desde}.</p>
            <a href={hrefOrcamento} className="btn mt-6">Solicitar orçamento</a>
          </div>
          <nav aria-label="Rodapé" className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {areasDoPortal.map((a) => (
              <div key={a.id}>
                <a href={a.href} className="inline-flex min-h-11 items-center font-semibold hover:text-verde">{a.nome}</a>
                <ul>
                  {a.servicos.map((s) => (
                    <li key={s.ancora}><a href={`${a.href}#${s.ancora}`} className={`${elo} flex-wrap gap-y-0`}>{s.nome}{s.aConfirmar && <AConfirmar />}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-6 border-t border-linha pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <Contato icone="telefone" titulo="Telefone e WhatsApp">
            <a href={linkWhatsapp} target="_blank" rel="noopener noreferrer" className={elo}>{empresa.telefone}</a>
          </Contato>
          <Contato icone="email" titulo="E-mail">
            <a href={`mailto:${empresa.emailComercial}`} className={`${elo} break-all`}>{empresa.emailComercial}</a>
            <a href={`mailto:${empresa.emailAdicional}`} className={`${elo} break-all`}>{empresa.emailAdicional}</a>
          </Contato>
          <Contato icone="local" titulo="Endereço">
            <a href={mapa} target="_blank" rel="noopener noreferrer" className={`${elo} py-2`}>
              <span>{rua}, {cidade} – {uf}<span className="sr-only"> (abre o Google Maps em nova aba)</span></span>
            </a>
          </Contato>
          <Contato icone="escudo" titulo="Área de atendimento">
            <p className="py-2 text-ardosia">{empresa.atendimento}</p>
          </Contato>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-linha pt-6 text-sm text-ardosia lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6">
            {linksDiretos.map((l) => <li key={l.href}><a href={l.href} className={elo}>{l.nome}</a></li>)}
          </ul>
          <p>© {new Date().getFullYear()} {empresa.nome}</p>
        </div>
        <p className="mt-4 max-w-[90ch] text-sm text-ardosia">As imagens identificadas como ilustrativas não mostram obras da Betel. Os vídeos de trabalhos são reais.</p>
      </div>
    </footer>
  );
}

function Contato({ icone, titulo, children }: { icone: "telefone" | "email" | "local" | "escudo"; titulo: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icone nome={icone} className="mt-0.5 size-6 text-verde" />
      <div className="flex min-w-0 flex-col items-start"><p className="font-semibold">{titulo}</p>{children}</div>
    </div>
  );
}
