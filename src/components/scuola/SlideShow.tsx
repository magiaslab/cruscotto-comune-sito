"use client";
import { useEffect, useState } from "react";
import type { Slide } from "@/lib/scuola-didattica";

const BTN = "inline-flex min-h-11 items-center rounded-lg border border-[var(--pa-border)] bg-white px-4 py-2 font-semibold text-[var(--pa-ink)] disabled:opacity-50";

/** Senza JavaScript e in stampa si vedono tutte le slide, una sotto l'altra. */
export function SlideShow({ slide }: { slide: Slide[] }) {
  const [i, setI] = useState<number | null>(null);
  const attiva = i !== null;
  useEffect(() => {
    if (!attiva) return;
    const k = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown"].includes(e.key)) setI((n) => Math.min((n ?? 0) + 1, slide.length - 1));
      else if (["ArrowLeft", "PageUp"].includes(e.key)) setI((n) => Math.max((n ?? 0) - 1, 0));
      else if (e.key === "Escape") setI(null);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [attiva, slide.length]);

  return (
    <>
      <p className="no-print">
        <button type="button" className="inline-flex min-h-11 items-center rounded-lg bg-[var(--pa-primary)] px-4 py-2 font-bold text-white" onClick={() => setI(0)}>Proietta</button>{" "}
        <button type="button" className={BTN} onClick={() => window.print()}>Stampa o salva in PDF</button>
      </p>
      <div className={attiva ? "slide-proiezione" : undefined}>
        {slide.map((s, n) => (
          <section key={s.titolo} className={`slide ${attiva && n !== i ? "slide-nascosta" : ""}`} aria-label={`Slide ${n + 1} di ${slide.length}`}>
            <h2>{s.titolo}</h2>
            <ul>{s.punti.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}
        {attiva ? (
          <div className="no-print slide-comandi">
            <button type="button" className={BTN} disabled={i === 0} onClick={() => setI(i - 1)}>Indietro</button>
            <span aria-live="polite">{i + 1} di {slide.length}</span>
            <button type="button" className={BTN} disabled={i === slide.length - 1} onClick={() => setI(i + 1)}>Avanti</button>
            <button type="button" className={BTN} onClick={() => setI(null)}>Chiudi</button>
          </div>
        ) : null}
      </div>
    </>
  );
}
