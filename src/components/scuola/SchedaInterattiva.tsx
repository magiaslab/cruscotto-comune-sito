"use client";
import { useState } from "react";
import type { SchedaBase } from "@/lib/scuola-didattica";
import { useSalvato } from "./useSalvato";

const BTN = "inline-flex min-h-11 items-center rounded-lg border border-[var(--pa-border)] bg-white px-3 py-2 text-sm font-semibold text-[var(--pa-ink)] hover:border-[var(--pa-primary)]";

export function SchedaInterattiva({ id, scheda, istruzioni }: { id: string; scheda: SchedaBase; istruzioni?: string }) {
  const { dati, imposta, cancella } = useSalvato(id);
  const [stato, setStato] = useState("");
  const [conferma, setConferma] = useState(false);
  const val = (c: { id: string; avvio?: string }) => dati[c.id] ?? c.avvio ?? "";

  const testo = () =>
    [
      scheda.titolo,
      "",
      ...scheda.campi.map((c) => `${c.etichetta}\n${val(c).trim() || "—"}\n`),
      ...scheda.controlli.map((c, i) => `[${dati[`ok${i}`] ? "x" : " "}] ${c}`),
    ].join("\n");

  async function copia() {
    try {
      await navigator.clipboard.writeText(testo());
      setStato("Testo copiato. Ora puoi incollarlo dove ti ha detto il docente.");
    } catch {
      setStato("Non riesco a copiare. Usa Stampa e salva in PDF.");
    }
  }

  return (
    <section className="scheda-web guide-card mt-6" aria-labelledby={`t-${id}`}>
      <h2 id={`t-${id}`} className="guide-h2 mt-0">{scheda.titolo}</h2>
      {istruzioni ? <p>{istruzioni}</p> : null}
      <p className="no-print text-sm text-[var(--pa-muted)]">
        Quello che scrivi resta solo in questo dispositivo. Se lo usa anche qualcun altro, alla fine premi Cancella.
      </p>
      <div className="grid gap-4">
        {scheda.campi.map((c) => (
          <div key={c.id}>
            <label htmlFor={`${id}-${c.id}`} className="block font-semibold">{c.etichetta}</label>
            <textarea
              id={`${id}-${c.id}`}
              rows={c.righe ?? 1}
              value={val(c)}
              onChange={(e) => imposta(c.id, e.target.value)}
              className="scheda-campo no-print mt-1 w-full rounded-lg border border-[#6b7f93] bg-white px-3 py-2 text-base"
            />
            <div className="solo-stampa scheda-riga">{val(c)}</div>
          </div>
        ))}
      </div>
      {scheda.controlli.length ? (
        <fieldset className="mt-6">
          <legend className="font-semibold">Prima di consegnare</legend>
          {scheda.controlli.map((c, i) => (
            <label key={c} className="flex min-h-11 items-center gap-3">
              <input type="checkbox" className="h-5 w-5 shrink-0" checked={Boolean(dati[`ok${i}`])} onChange={(e) => imposta(`ok${i}`, e.target.checked ? "1" : "")} />
              {c}
            </label>
          ))}
        </fieldset>
      ) : null}
      <div className="no-print mt-5 flex flex-wrap gap-2">
        <button type="button" className={BTN} onClick={() => window.print()}>Stampa o salva in PDF</button>
        <button type="button" className={BTN} onClick={copia}>Copia il testo</button>
        {conferma ? (
          <>
            <button type="button" className={`${BTN} border-[var(--pa-danger)]`} onClick={() => { cancella(); setConferma(false); setStato("Scheda cancellata."); }}>Sì, cancella tutto</button>
            <button type="button" className={BTN} onClick={() => setConferma(false)}>No, tieni</button>
          </>
        ) : (
          <button type="button" className={BTN} onClick={() => setConferma(true)}>Cancella</button>
        )}
      </div>
      <p className="no-print mb-0 mt-3 text-sm font-semibold" role="status">{stato}</p>
    </section>
  );
}
