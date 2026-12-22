import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import Link from "next/link";
import { MISSIONI, MISSIONI_REGOLE } from "@/lib/scuola-risorse";

export const metadata = scuolaPageMetadata({
  title: "Missioni sul territorio",
  description: "Cinque uscite brevi per controllare a piedi se i dati corrispondono alla realtà. Scheda da stampare e regole.",
  path: "/scuola/missioni",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/missioni", label: "Missioni sul territorio" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Missioni sul territorio</h1>
      <p>Si controlla a piedi se i dati corrispondono a quello che c&apos;è davvero. Ogni missione sta in un&apos;ora.</p>
      <h2 className="guide-h2">Regole</h2>
      <ul className="list-disc pl-5">{MISSIONI_REGOLE.map((r) => <li key={r}>{r}</li>)}</ul>
      {MISSIONI.map((m) => (
        <section key={m.id} className="scheda-studente mt-8">
          <h2 className="guide-h2">{m.titolo}</h2>
          <p>{m.cosa}</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] table-fixed border-collapse text-left text-sm">
              <thead><tr>{m.campi.map((c) => <th key={c} scope="col" className="border border-[var(--pa-border)] p-2">{c}</th>)}</tr></thead>
              <tbody>{[1, 2, 3, 4, 5].map((r) => <tr key={r}>{m.campi.map((c) => <td key={c} className="h-9 border border-[var(--pa-border)]">{"\u00a0"}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3"><strong>Da confrontare con:</strong> {m.link.startsWith("/") ? <><span>{m.confronto} e </span><Link href={m.link}>kit dati</Link></> : <a href={m.link} rel="noopener noreferrer">{m.confronto}</a>}. {m.seNonTorna}</p>
        </section>
      ))}
    </ScuolaChrome>
  );
}
