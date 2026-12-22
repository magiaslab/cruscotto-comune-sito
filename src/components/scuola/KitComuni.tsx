"use client";
import { useState } from "react";
import { INDICATORI, csvConfronto, dataIt, leggi, periodoRiga, type ComuneKit } from "@/lib/scuola-kit";
import { CercaComune } from "./CercaComune";
import { scaricaFile } from "./useSalvato";

const BTN = "inline-flex min-h-11 items-center rounded-lg border border-[var(--pa-border)] bg-white px-3 py-2 text-sm font-semibold text-[var(--pa-ink)] hover:border-[var(--pa-primary)]";

export function KitComuni({ iniziali }: { iniziali: ComuneKit[] }) {
  const [comuni, setComuni] = useState(iniziali);
  const aggiungi = (c: ComuneKit) => setComuni((v) => (v.some((x) => x.istat === c.istat) ? v : [...v, c].slice(-3)));
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="mb-2 text-left text-sm text-[var(--pa-muted)]">
            Fonte: Cruscotto Italia (AgID), CC BY 4.0 salvo diversa indicazione. {comuni.map((c) => `${c.nome}: dati scaricati il ${dataIt(c.scaricatoIl)}`).join(". ")}.
          </caption>
          <thead>
            <tr className="border-b-2 border-[var(--pa-border)]">
              <th scope="col" className="py-2 pr-3">Indicatore</th>
              {comuni.map((c) => (
                <th key={c.istat} scope="col" className="py-2 pr-3 align-bottom">
                  {c.nome}
                  <button type="button" className="no-print block min-h-8 text-xs font-semibold text-[var(--pa-primary)] underline" onClick={() => setComuni(comuni.filter((x) => x.istat !== c.istat))} aria-label={`Togli ${c.nome}`}>Togli</button>
                </th>
              ))}
              <th scope="col" className="py-2 pr-3">Periodo</th>
              <th scope="col" className="py-2">Chi lo produce</th>
            </tr>
          </thead>
          <tbody>
            {INDICATORI.map((ind) => (
              <tr key={ind.id} className={`border-b border-[var(--pa-border)] ${ind.base ? "bg-[var(--pa-surface-soft)]" : ""}`}>
                <th scope="row" className="py-2 pl-1 pr-3 font-medium">{ind.nome}</th>
                {comuni.map((c) => <td key={c.istat} className="py-2 pr-3 tabular-nums">{leggi(c.kpi, ind).testo}</td>)}
                <td className="py-2 pr-3">{periodoRiga(comuni, ind)}</td>
                <td className="py-2">{ind.produttore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="no-print my-4 flex flex-wrap gap-2">
        <button type="button" className={BTN} disabled={!comuni.length} onClick={() => scaricaFile("kit-confronto.csv", csvConfronto(comuni), "text/csv;charset=utf-8")}>Scarica la tabella in CSV</button>
        <button type="button" className={BTN} onClick={() => window.print()}>Stampa o salva in PDF</button>
        <button type="button" className={BTN} onClick={() => setComuni(iniziali)}>Torna ai comuni già pronti</button>
      </div>
      <CercaComune etichetta="Aggiungi il tuo comune (massimo tre: il più vecchio esce)" onScelto={aggiungi} />
    </>
  );
}
