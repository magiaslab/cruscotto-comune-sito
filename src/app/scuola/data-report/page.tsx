import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import { SchedaInterattiva } from "@/components/scuola/SchedaInterattiva";
import { DATA_REPORT } from "@/lib/scuola-didattica";

export const metadata = scuolaPageMetadata({
  title: "Data report",
  description: "Modello in sette parti per il prodotto finale del binario A: domanda, numeri, confronto, significato, limiti, fonti.",
  path: "/scuola/data-report",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/data-report", label: "Data report" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Data report</h1>
      <p className="no-print">
        È il lavoro finale del binario A. Le parti da 1 a 5 si scrivono dopo la lezione 3, le ultime due dopo la lezione 4.
        Una o due pagine bastano.
      </p>
      <SchedaInterattiva id="data-report" scheda={DATA_REPORT} />
    </ScuolaChrome>
  );
}
