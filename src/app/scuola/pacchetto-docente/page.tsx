import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import { PACCHETTO } from "@/lib/scuola-risorse";

export const metadata = scuolaPageMetadata({
  title: "Pacchetto docente",
  description: "PTOF, unità di apprendimento, registro, famiglie, sblocco siti, accesso civico, classe pilota: testi pronti, anche in Word.",
  path: "/scuola/pacchetto-docente",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/pacchetto-docente", label: "Pacchetto docente" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Pacchetto docente</h1>
      <p>Sette testi pronti. Le parti fra parentesi quadre vanno sostituite.</p>
      <p className="no-print"><a href="/scuola/documenti/pacchetto-docente.docx" download className="inline-flex min-h-11 items-center rounded-lg bg-[var(--pa-primary)] px-4 py-2 font-bold text-white no-underline">Scarica tutto in Word</a></p>
      {PACCHETTO.map((d) => (
        <details key={d.id} className="guide-card">
          <summary className="font-bold">{d.titolo}</summary>
          <p className="mt-2 text-sm text-[var(--pa-muted)]">{d.quando}</p>
          {d.paragrafi.map((p) => <p key={p}>{p}</p>)}
        </details>
      ))}
    </ScuolaChrome>
  );
}
