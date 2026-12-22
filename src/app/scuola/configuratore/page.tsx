import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import { Configuratore } from "@/components/scuola/Configuratore";

export const metadata = scuolaPageMetadata({
  title: "Configuratore",
  description: "Compila un modulo e scarica comune.json già valido per la lezione 6. Controlla codici, coordinate e moduli.",
  path: "/scuola/configuratore",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/configuratore", label: "Configuratore" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Configuratore</h1>
      <p>
        Per la lezione 6. Si compila il modulo con i dati raccolti dai gruppi, il sito controlla gli errori e
        scarica <code>comune.json</code>. Il docente lo carica nella cartella <code>config</code> della copia su
        GitHub, al posto di quello che c&apos;è. Nulla di quello che scrivi viene inviato o salvato.
      </p>
      <Configuratore />
      <p className="guide-callout">
        <strong>Dopo il caricamento.</strong> Apri <code>/api/kpi</code> sul vostro cruscotto e controlla che il nome sia
        quello giusto. Un codice ISTAT sbagliato ma esistente non dà errore: mostra i numeri di un altro comune.
      </p>
    </ScuolaChrome>
  );
}
