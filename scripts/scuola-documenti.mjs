/** Esporta i contenuti TypeScript in JSON per scuola-documenti.py. */
import { DIDATTICA, DATA_REPORT } from "../src/lib/scuola-didattica.ts";
import { PACCHETTO } from "../src/lib/scuola-risorse.ts";
import { schedaAvanzata } from "../src/lib/scuola-avanzata.ts";
import { LEZIONI } from "../src/lib/scuola-lezioni.ts";

const lezioni = LEZIONI.map((l) => ({
  numero: l.numero,
  titolo: l.titolo,
  passi: DIDATTICA.find((d) => d.numero === l.numero).passi,
  base: DIDATTICA.find((d) => d.numero === l.numero).base,
  avanzata: schedaAvanzata(l.schedaStudente),
}));
process.stdout.write(JSON.stringify({ lezioni, dataReport: DATA_REPORT, pacchetto: PACCHETTO }));
