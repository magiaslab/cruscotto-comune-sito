"use client";
import { useState } from "react";
import { MODULI, VUOTE, controlla, costruisci, type Risposte } from "@/lib/scuola-configuratore";
import type { ComuneKit } from "@/lib/scuola-kit";
import { CercaComune } from "./CercaComune";
import { scaricaFile } from "./useSalvato";

type Testo = Exclude<keyof Risposte, "moduli" | "mare">;
const GRUPPI: { titolo: string; campi: [Testo, string, string][] }[] = [
  { titolo: "1. Identità", campi: [["nome", "Nome del comune", ""], ["istat", "Codice ISTAT", "Sei cifre, per esempio 049018"], ["provincia", "Sigla della provincia", "Per esempio LI"], ["regione", "Regione", ""], ["catastale", "Codice catastale", "Per esempio I390"]] },
  { titolo: "2. Geografia", campi: [["lat", "Latitudine del municipio", "Per esempio 43.1006"], ["lng", "Longitudine del municipio", "Per esempio 10.5417"], ["raggio", "Raggio della mappa in km", "Di solito 8"]] },
];
const CHI: [Testo, string, string][] = [["scuola", "Classe e scuola", "Per esempio: Classe 3B, Istituto Rossi"], ["email", "Mail del docente o della scuola", "Sarà pubblica sul cruscotto"], ["sitoScuola", "Sito della scuola", "https://…"], ["sito", "Indirizzo del cruscotto", "https://nome-progetto.vercel.app"], ["repo", "Indirizzo della copia su GitHub", "https://github.com/account/cruscotto-comune"]];
const INPUT = "mt-1 block min-h-11 w-full rounded-lg border border-[#6b7f93] bg-white px-3 text-base";

export function Configuratore() {
  const [r, setR] = useState<Risposte>(VUOTE);
  const [mostra, setMostra] = useState(false);
  const errori = controlla(r);
  const n = Object.keys(errori).length;

  function daComune(c: ComuneKit) {
    const a = c.kpi.anagrafica as Record<string, string>;
    setR((v) => ({ ...v, nome: c.nome, istat: c.istat, provincia: a.provincia_sigla ?? "", regione: a.regione ?? "", catastale: a.codice_catastale ?? "" }));
  }
  const err = (k: string) => (mostra && errori[k] ? <span id={`e-${k}`} className="mt-1 block text-sm font-semibold text-[#b3132b]">{errori[k]}</span> : null);
  const campo = ([k, nome, aiuto]: [Testo, string, string]) => (
    <label key={k} className="block font-semibold">
      {nome}
      {aiuto ? <span className="block text-sm font-normal text-[var(--pa-muted)]">{aiuto}</span> : null}
      <input className={INPUT} value={r[k]} aria-invalid={mostra && Boolean(errori[k])} aria-describedby={mostra && errori[k] ? `e-${k}` : undefined} onChange={(e) => setR({ ...r, [k]: e.target.value })} />
      {err(k)}
    </label>
  );
  return (
    <div className="grid gap-6">
      <div className="guide-card"><CercaComune etichetta="Parti dal nome: compila da solo i codici" onScelto={daComune} /></div>
      {GRUPPI.map((g) => (
        <fieldset key={g.titolo} className="guide-card grid gap-4">
          <legend className="float-left mb-2 w-full text-lg font-bold">{g.titolo}</legend>
          {g.campi.map(campo)}
          {g.titolo.startsWith("2") ? (
            <label className="block font-semibold">
              Da che lato è il mare?
              <select className={INPUT} value={r.mare} aria-describedby={mostra && errori.mare ? "e-mare" : undefined} onChange={(e) => setR({ ...r, mare: e.target.value })}>
                <option value="none">Non c&apos;è il mare</option><option value="west">Ovest</option><option value="east">Est</option><option value="south">Sud</option><option value="north">Nord</option>
              </select>
              {err("mare")}
            </label>
          ) : null}
        </fieldset>
      ))}
      <fieldset className="guide-card">
        <legend className="float-left mb-2 w-full text-lg font-bold">3. Moduli</legend>
        <p className="clear-both">Un modulo acceso senza i dati giusti è peggio di un modulo spento.</p>
        {MODULI.map((m) => (
          <label key={m.id} className="flex min-h-11 items-center gap-3">
            <input type="checkbox" className="h-5 w-5 shrink-0" checked={r.moduli[m.id]} onChange={(e) => setR({ ...r, moduli: { ...r.moduli, [m.id]: e.target.checked } })} />
            <span><strong>{m.nome}.</strong> {m.nota}</span>
          </label>
        ))}
        {r.moduli.treni ? campo(["stazione", "Codice della stazione", "Da viaggiatreno.it"]) : null}
      </fieldset>
      <fieldset className="guide-card grid gap-4">
        <legend className="float-left mb-2 w-full text-lg font-bold">4. Chi siamo</legend>
        {CHI.map(campo)}
      </fieldset>
      <div>
        <button type="button" className="min-h-11 rounded-lg bg-[var(--pa-primary)] px-4 py-2 font-bold text-white" onClick={() => { setMostra(true); if (!n) scaricaFile("comune.json", costruisci(r), "application/json"); }}>Controlla e scarica comune.json</button>
        <p role="status" className="mt-3 font-semibold">{mostra ? (n ? `${n} ${n === 1 ? "cosa" : "cose"} da sistemare: guarda le scritte rosse.` : "Il file è valido.") : ""}</p>
      </div>
      {mostra && !n ? (
        <details className="guide-card" open>
          <summary className="font-bold">Guarda il file</summary>
          <pre className="mt-3 max-h-96 overflow-auto rounded-lg bg-[var(--pa-surface-soft)] p-3 text-xs"><code>{costruisci(r)}</code></pre>
        </details>
      ) : null}
    </div>
  );
}
