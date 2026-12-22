"use client";
import { useState } from "react";
import { INDICATORI, dataIt, leggi, type ComuneKit } from "@/lib/scuola-kit";
import { CercaComune } from "./CercaComune";
import { useSalvato } from "./useSalvato";

const PREDEFINITI = ["popolazione", "eta", "differenziata", "letti", "scuole"];
const BTN = "inline-flex min-h-11 items-center rounded-lg border border-[var(--pa-border)] bg-white px-3 py-2 text-sm font-semibold text-[var(--pa-ink)]";

export function Poster({ pronti }: { pronti: ComuneKit[] }) {
  const [comune, setComune] = useState(pronti[0]);
  const { dati, imposta, cancella } = useSalvato(`poster-${comune.istat}`);
  const scelte = PREDEFINITI.map((p, i) => INDICATORI.find((x) => x.id === (dati[`n${i}`] ?? p)) ?? INDICATORI[0]);
  return (
    <div>
      <div className="no-print mb-4 grid gap-3">
        <div className="flex flex-wrap gap-2">
          {pronti.map((c) => <button key={c.istat} type="button" className={BTN} aria-pressed={c.istat === comune.istat} onClick={() => setComune(c)}>{c.nome}</button>)}
        </div>
        <CercaComune etichetta="Oppure cerca il tuo comune" onScelto={setComune} />
      </div>
      <section className="poster" aria-label={`Poster di ${comune.nome}`}>
        <h2>{comune.nome} in 5 numeri</h2>
        <ol>
          {scelte.map((ind, i) => {
            const v = leggi(comune.kpi, ind);
            const frase = dati[`f${i}`] ?? "";
            return (
              <li key={i}>
                <label className="no-print block text-sm font-semibold">
                  Numero {i + 1}
                  <select className="mt-1 block min-h-11 w-full rounded-lg border border-[#6b7f93] bg-white px-2 text-base" value={ind.id} onChange={(e) => imposta(`n${i}`, e.target.value)}>
                    {INDICATORI.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
                  </select>
                </label>
                <p className="poster-numero">{v.testo}</p>
                <p className="poster-nome">{ind.nome}</p>
                <label className="no-print block text-sm font-semibold">
                  Che cosa vuol dire, con parole tue
                  <textarea rows={2} maxLength={160} className="scheda-campo mt-1 w-full rounded-lg border border-[#6b7f93] bg-white px-2 py-1 text-base font-normal" value={frase} onChange={(e) => imposta(`f${i}`, e.target.value)} />
                </label>
                <p className="solo-stampa poster-frase">{frase}</p>
                <p className="poster-fonte">{ind.produttore}, tramite Cruscotto Italia. Anno: {v.numero === null ? "—" : v.periodo}</p>
              </li>
            );
          })}
        </ol>
        <label className="no-print block font-semibold">
          Classe e scuola (niente nomi)
          <input className="mt-1 block min-h-11 w-full rounded-lg border border-[#6b7f93] bg-white px-3 text-base font-normal" value={dati.classe ?? ""} onChange={(e) => imposta("classe", e.target.value)} />
        </label>
        <p className="poster-piede">{dati.classe ? `${dati.classe}. ` : ""}Lavoro scolastico, non è un documento ufficiale del Comune. Dati scaricati il {dataIt(comune.scaricatoIl)}.</p>
      </section>
      <div className="no-print mt-4 flex flex-wrap gap-2">
        <button type="button" className={BTN} onClick={() => window.print()}>Stampa o salva in PDF</button>
        <button type="button" className={BTN} onClick={cancella}>Ricomincia questo poster</button>
      </div>
    </div>
  );
}
