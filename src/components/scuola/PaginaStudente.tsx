import Link from "next/link";
import { Lettura } from "@/components/scuola/Lettura";
import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { SchedaInterattiva } from "@/components/scuola/SchedaInterattiva";
import { GLOSSARIO, LEZIONI } from "@/lib/scuola";
import { schedaAvanzata } from "@/lib/scuola-avanzata";
import { didatticaByNumero } from "@/lib/scuola-didattica";

export function PaginaStudente({ numero, avanzata }: { numero: number; avanzata: boolean }) {
  const d = didatticaByNumero(numero)!;
  const l = LEZIONI.find((x) => x.numero === numero)!;
  const parole = d.glossario.map((id) => GLOSSARIO.find((g) => g.id === id)).filter((g) => g !== undefined);
  const qui = `/scuola/studenti/${numero}`;
  return (
    <ScuolaChrome
      crumbs={[
        { href: "/scuola", label: "Scuola" },
        { href: "/scuola/studenti", label: "Studenti" },
        { href: avanzata ? `${qui}/avanzata` : qui, label: `Lezione ${numero}${avanzata ? ", avanzata" : ""}` },
      ]}
    >
      <h1 className="mb-3 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">{l.titolo}</h1>
      <nav aria-label="Livello della scheda" className="no-print mb-6 flex flex-wrap gap-2">
        {[[qui, "Scheda base", !avanzata], [`${qui}/avanzata`, "Scheda avanzata", avanzata]].map(([href, label, attivo]) => (
          <Link key={String(href)} href={String(href)} aria-current={attivo ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold no-underline ${attivo ? "border-[var(--pa-primary)] bg-[var(--pa-primary)] text-white" : "border-[var(--pa-border)] bg-white"}`}>
            {label}
          </Link>
        ))}
      </nav>
      <Lettura testo={[l.titolo, ...d.facile, "Che cosa devi fare.", ...d.passi].join(" ")}>
        <div className="no-print">
          <h2 className="guide-h2 mt-0">In breve</h2>
          {d.facile.map((f) => <p key={f}>{f}</p>)}
          <h2 className="guide-h2">Che cosa devi fare</h2>
          <ol className="passi">{d.passi.map((p) => <li key={p}><span className="pt-1">{p}</span></li>)}</ol>
          <h2 className="guide-h2">Ti servono</h2>
          <ul className="list-disc pl-5">
            {d.link.map((x) => <li key={x.href} className="py-1">{x.href.startsWith("/") ? <Link href={x.href}>{x.label}</Link> : <a href={x.href} rel="noopener noreferrer">{x.label}</a>}</li>)}
          </ul>
          <h2 className="guide-h2">I ruoli nel gruppo</h2>
          <ul className="list-disc pl-5">{d.ruoli.map((r) => <li key={r.nome}><strong>{r.nome}.</strong> {r.compito}</li>)}</ul>
          <h2 className="guide-h2">La lezione in una mappa</h2>
          <ol className="mappa-lezione">{d.mappa.map((m) => <li key={m}>{m}</li>)}</ol>
          <h2 className="guide-h2">Parole nuove</h2>
          {parole.map((g) => (
            <details key={g.id} className="guide-card"><summary className="font-bold">{g.termine}</summary><p className="mb-0 mt-2">{g.definizione}</p></details>
          ))}
        </div>
        <SchedaInterattiva
          key={avanzata ? "a" : "b"}
          id={`l${numero}-${avanzata ? "avanzata" : "base"}`}
          scheda={avanzata ? schedaAvanzata(l.schedaStudente) : d.base}
          istruzioni={avanzata ? l.schedaStudente.istruzioni : undefined}
        />
      </Lettura>
      <p className="no-print mt-6"><Link href="/scuola/studenti">Tutte le lezioni</Link></p>
    </ScuolaChrome>
  );
}
