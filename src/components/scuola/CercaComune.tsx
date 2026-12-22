"use client";
import { useId, useState } from "react";
import { dataIt, type ComuneKit } from "@/lib/scuola-kit";

type Trovato = { istat: string; nome: string; provincia: string; regione: string };
const FERMA = "Cruscotto Italia in questo momento non risponde. Riprova più tardi, oppure usa i comuni già pronti.";

export function CercaComune({ etichetta, onScelto }: { etichetta: string; onScelto: (c: ComuneKit, copia: boolean) => void }) {
  const id = useId();
  const [q, setQ] = useState("");
  const [lista, setLista] = useState<Trovato[]>([]);
  const [stato, setStato] = useState("");

  async function cerca(e: React.FormEvent) {
    e.preventDefault();
    setLista([]);
    setStato("Cerco…");
    try {
      const r = await fetch(`/api/scuola/comuni?q=${encodeURIComponent(q)}`);
      const j = await r.json();
      setLista(j.comuni ?? []);
      setStato(j.comuni?.length ? "Scegli il comune dall'elenco." : (j.error ?? (j.fonteFerma ? FERMA : "Nessun comune con questo nome.")));
    } catch {
      setStato(FERMA);
    }
  }
  async function scegli(c: Trovato) {
    setStato(`Carico ${c.nome}…`);
    try {
      const j = await (await fetch(`/api/scuola/kpi?istat=${c.istat}`)).json();
      if (!j.ok) return setStato(FERMA);
      onScelto(j.comune, Boolean(j.copia));
      setLista([]);
      setQ("");
      setStato(j.copia ? `${c.nome}: uso la copia salvata il ${dataIt(j.comune.scaricatoIl)}.` : `${c.nome} caricato.`);
    } catch {
      setStato(FERMA);
    }
  }
  return (
    <form onSubmit={cerca} className="no-print">
      <label htmlFor={id} className="block font-semibold">{etichetta}</label>
      <div className="mt-1 flex flex-wrap gap-2">
        <input id={id} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" className="min-h-11 min-w-0 flex-1 rounded-lg border border-[#6b7f93] bg-white px-3 text-base" />
        <button className="min-h-11 rounded-lg bg-[var(--pa-primary)] px-4 font-bold text-white">Cerca</button>
      </div>
      <p role="status" className="mt-2 text-sm">{stato}</p>
      {lista.length ? (
        <ul className="m-0 grid list-none gap-1 p-0">
          {lista.map((c) => (
            <li key={c.istat}>
              <button type="button" onClick={() => scegli(c)} className="min-h-11 w-full rounded-lg border border-[var(--pa-border)] bg-white px-3 text-left hover:border-[var(--pa-primary)]">
                <strong>{c.nome}</strong> ({c.provincia}), {c.regione}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
