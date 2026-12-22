import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import Link from "next/link";
import { KitComuni } from "@/components/scuola/KitComuni";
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
        <li>«Non indicato» vuol dire che la fonte intermedia non riporta l&apos;anno: si cerca da chi produce il dato.</li>
        <li>I tre comuni pronti sono vicini fra loro ma non uguali. Decidere se sono confrontabili fa parte del lavoro.</li>
      </ul>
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
