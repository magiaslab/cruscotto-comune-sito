import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import Link from "next/link";
import { KitComuni } from "@/components/scuola/KitComuni";
import { API_REST } from "@/lib/scuola-anni";
import { COMUNI_KIT } from "@/lib/scuola-kit";

export const metadata = scuolaPageMetadata({
  title: "Kit dati",
  description: "Quindici indicatori con periodo e produttore, tre comuni già pronti, CSV e stampa. Si genera per gli altri comuni italiani.",
  path: "/scuola/kit",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/kit", label: "Kit dati" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Kit dati</h1>
      <p>
        I numeri per le lezioni, già raccolti. Le righe colorate sono i cinque indicatori della lezione 3.
        Scarica o stampa il giorno prima: così la lezione funziona anche senza rete.
      </p>
      <KitComuni iniziali={COMUNI_KIT} />
      <h2 className="guide-h2 no-print">Come leggerlo</h2>
      <ul className="no-print list-disc pl-5">
        <li>«Manca» non vuol dire zero. È materiale per la lezione 4.</li>
        <li>Se in una riga compare «non indicato», l&apos;anno non è arrivato dalla fonte: si cerca da chi produce il dato.</li>
        <li>I tre comuni pronti sono vicini fra loro ma non uguali. Decidere se sono confrontabili fa parte del lavoro.</li>
      </ul>
      <h2 className="guide-h2 no-print">Un dato aperto da vicino</h2>
      <p className="no-print">
        Questi numeri arrivano dai file di Cruscotto Italia, che chiunque può aprire. Ne basta uno per vedere come è fatto
        un dato aperto: <a href={`${API_REST}/demografia/049018.json`} rel="noopener noreferrer">popolazione di San Vincenzo in JSON</a>.
        Le voci che iniziano con il trattino basso dicono chi ha prodotto il dato e a quando si riferisce. Licenza,
        elenco dei file e limiti d&apos;uso sono nella <a href="https://cruscotto-italia.dati.gov.it/api.html" rel="noopener noreferrer">pagina delle API</a>.
      </p>
      <h2 className="guide-h2 no-print">Tutti gli indicatori</h2>
      <ul className="no-print list-disc pl-5">
        {COMUNI_KIT.map((c) => (
          <li key={c.istat}><a href={`/scuola/kit/${c.istat}.csv`} download>{c.nome}, file CSV{c.parziale ? " (pochi indicatori)" : ""}</a></li>
        ))}
      </ul>
      <p className="no-print"><Link href="/scuola/lezioni/leggere-un-cruscotto-senza-farsi-fregare">Vai alla lezione 3</Link></p>
    </ScuolaChrome>
  );
}
