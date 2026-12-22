"use client";
import { useEffect, useState, type ReactNode } from "react";

const BTN = "inline-flex min-h-11 items-center rounded-lg border border-[var(--pa-border)] bg-white px-3 py-2 text-sm font-semibold text-[var(--pa-ink)] hover:border-[var(--pa-primary)]";

/** Lettura ad alta voce (voce del dispositivo) e testo più largo. Il contenuto resta nel markup. */
export function Lettura({ testo, children }: { testo: string; children: ReactNode }) {
  const [legge, setLegge] = useState(false);
  const [largo, setLargo] = useState(false);
  const [avviso, setAvviso] = useState("");
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function voce() {
    const s = window.speechSynthesis;
    if (!s) return setAvviso("Questo dispositivo non legge ad alta voce.");
    s.cancel();
    if (legge) return setLegge(false);
    const u = new SpeechSynthesisUtterance(testo);
    u.lang = "it-IT";
    u.rate = 0.9;
    u.onend = () => setLegge(false);
    u.onerror = () => setLegge(false);
    setLegge(true);
    s.speak(u);
  }

  return (
    <div className={largo ? "testo-largo" : undefined}>
      <div className="no-print mb-4 flex flex-wrap gap-2">
        <button type="button" className={BTN} aria-pressed={legge} onClick={voce}>{legge ? "Ferma la lettura" : "Ascolta la spiegazione"}</button>
        <button type="button" className={BTN} aria-pressed={largo} onClick={() => setLargo(!largo)}>{largo ? "Testo normale" : "Testo più largo"}</button>
      </div>
      {avviso ? <p role="status">{avviso}</p> : null}
      {children}
    </div>
  );
}
