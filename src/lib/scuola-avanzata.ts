import type { Campo, SchedaBase } from "./scuola-didattica";
import type { SchedaStudente } from "./scuola";

/** La scheda «avanzata» è quella già esistente, resa compilabile. */
export function schedaAvanzata(s: SchedaStudente): SchedaBase {
  const campi: Campo[] = s.campiIntestazione
    .filter((c) => !["Nomi", "Classe", "Data"].includes(c))
    .map((c, i) => ({ id: `i${i}`, etichetta: c }));
  s.tabelle.forEach((t, ti) =>
    (t.righeEtichette ?? []).forEach((riga, ri) => {
      const colonne = t.colonne.slice(1);
      colonne.forEach((col, ci) =>
        campi.push({ id: `t${ti}-${ri}-${ci}`, etichetta: colonne.length > 1 ? `${riga} — ${col}` : riga }),
      );
    }),
  );
  s.domande.forEach((d, i) => campi.push({ id: `d${i}`, etichetta: d, righe: 2 }));
  return { titolo: s.titolo.replace(/^Scheda studente \d+ — /, ""), campi, controlli: s.checklist };
}
