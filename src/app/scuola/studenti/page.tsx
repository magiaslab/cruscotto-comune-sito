import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { LEZIONI, scuolaPageMetadata } from "@/lib/scuola";
import Link from "next/link";

export const metadata = scuolaPageMetadata({
  title: "Studenti",
  description: "Una pagina per ogni lezione: spiegazione breve, consegna in tre passi, scheda da compilare. Nessun account.",
  path: "/scuola/studenti",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/studenti", label: "Studenti" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Studenti</h1>
      <p className="text-lg">Scegli la lezione che ti ha detto il docente. Non serve nessun account.</p>
      <ol className="m-0 grid list-none gap-3 p-0">
        {LEZIONI.map((l) => (
          <li key={l.slug}>
            <Link href={`/scuola/studenti/${l.numero}`} className="guide-card flex items-center gap-4 text-inherit no-underline hover:border-[var(--pa-primary)]">
              <span className="step-num">{l.numero}</span>
              <span className="text-lg font-bold">{l.titolo}</span>
            </Link>
          </li>
        ))}
      </ol>
      <h2 className="guide-h2">Altri lavori</h2>
      <ul className="list-disc pl-5">
        <li><Link href="/scuola/cinque-numeri">Il mio comune in 5 numeri: il poster</Link></li>
        <li><Link href="/scuola/data-report">Data report</Link></li>
        <li><Link href="/scuola/missioni">Missioni sul territorio</Link></li>
        <li><Link href="/scuola/glossario">Glossario</Link></li>
      </ul>
    </ScuolaChrome>
  );
}
