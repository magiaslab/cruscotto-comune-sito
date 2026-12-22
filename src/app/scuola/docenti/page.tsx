import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { LEZIONI, scuolaPageMetadata } from "@/lib/scuola";
import Link from "next/link";

export const metadata = scuolaPageMetadata({
  title: "Docenti",
  description: "Da dove partire, quanto tempo serve e tutti gli strumenti: moduli da 55 minuti, slide, soluzioni, kit dati, documenti.",
  path: "/scuola/docenti",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/docenti", label: "Docenti" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Docenti</h1>
      <p className="text-lg">Se hai poco tempo, parti da qui.</p>
      <ol className="passi">
        <li><span className="pt-1"><strong>Scegli il percorso.</strong> Secondaria di primo grado: <Link href="/scuola/cinque-numeri">Il mio comune in 5 numeri</Link>. Primo e secondo grado: <Link href="/scuola/leggere-i-dati">Leggere i dati</Link>. Secondo grado: <Link href="/scuola/costruire-il-cruscotto">Costruire il cruscotto</Link>.</span></li>
        <li><span className="pt-1"><strong>Apri la pagina docente della lezione.</strong> Trovi due moduli da 55 minuti, slide, ruoli, QR per gli studenti e soluzioni.</span></li>
        <li><span className="pt-1"><strong>Stampa il <Link href="/scuola/kit">kit dati</Link>.</strong> È il piano B se la rete cade.</span></li>
      </ol>
      <h2 className="guide-h2">Le lezioni, pronte da usare</h2>
      <ul className="m-0 grid list-none gap-3 p-0">
        {LEZIONI.map((l) => (
          <li key={l.slug} className="guide-card">
            <p className="mb-1 font-bold">{l.numero}. {l.titolo}</p>
            <p className="m-0 flex flex-wrap gap-x-5">
              {[[`/scuola/lezioni/${l.slug}/docente`, "Pagina docente"], [`/scuola/lezioni/${l.slug}/slide`, "Slide"], [`/scuola/studenti/${l.numero}`, "Pagina studenti"]].map(([h, t]) => <Link key={h} href={h} className="inline-flex min-h-11 items-center">{t}</Link>)}
            </p>
          </li>
        ))}
      </ul>
      <h2 className="guide-h2">Strumenti</h2>
      <ul className="list-disc pl-5">
        <li><Link href="/scuola/pacchetto-docente">Pacchetto docente</Link>: PTOF, unità di apprendimento, registro, famiglie, referente informatico, classe pilota</li>
        <li><Link href="/scuola/configuratore">Configuratore</Link> del file del comune, per la lezione 6</li>
        <li><Link href="/scuola/rubrica">Rubrica</Link> con un esempio per ogni livello</li>
        <li><Link href="/scuola/data-report">Modello del data report</Link></li>
        <li><Link href="/scuola/missioni">Missioni sul territorio</Link></li>
        <li><Link href="/scuola/fonti">Fonti in classe</Link> e <Link href="/scuola/strumenti">requisiti tecnici</Link></li>
        <li><Link href="/scuola/materiali">Tutti i file da scaricare</Link>, in PDF e Word</li>
      </ul>
    </ScuolaChrome>
  );
}
