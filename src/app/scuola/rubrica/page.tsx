import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import { RUBRICA, RUBRICA_PESI } from "@/lib/scuola-risorse";

export const metadata = scuolaPageMetadata({
  title: "Rubrica",
  description: "Sei dimensioni, quattro livelli, un esempio di risposta per ogni livello. Da mostrare alla classe il primo giorno.",
  path: "/scuola/rubrica",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/rubrica", label: "Rubrica" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Rubrica</h1>
      <p>Da mostrare alla classe il primo giorno. Gli esempi aiutano a capire la differenza fra un livello e l&apos;altro.</p>
      {RUBRICA.map((d) => (
        <section key={d.nome}>
          <h2 className="guide-h2">{d.nome}</h2>
          <p>{d.descrizione}</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <thead><tr className="border-b-2 border-[var(--pa-border)]"><th scope="col" className="py-2 pr-3">Livello</th><th scope="col" className="py-2 pr-3">Che cosa fa</th><th scope="col" className="py-2">Esempio</th></tr></thead>
              <tbody>{d.livelli.map((v) => <tr key={v.nome} className="border-b border-[var(--pa-border)] align-top"><th scope="row" className="py-2 pr-3">{v.nome}</th><td className="py-2 pr-3">{v.descrittore}</td><td className="py-2">{v.esempio}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
      ))}
      <h2 className="guide-h2">Quanto pesa ogni dimensione</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
          <thead><tr className="border-b-2 border-[var(--pa-border)]"><th scope="col" className="py-2 pr-3">Dimensione</th><th scope="col" className="py-2 pr-3">Solo A</th><th scope="col" className="py-2 pr-3">Solo B</th><th scope="col" className="py-2">Completo</th></tr></thead>
          <tbody>{RUBRICA_PESI.map((p) => <tr key={p.dimensione} className="border-b border-[var(--pa-border)]"><th scope="row" className="py-2 pr-3 font-medium">{p.dimensione}</th>{[p.a, p.b, p.completo].map((x, i) => <td key={i} className="py-2 pr-3">{x ? `${x}%` : "—"}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </ScuolaChrome>
  );
}
