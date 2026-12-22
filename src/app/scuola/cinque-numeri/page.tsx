import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { scuolaPageMetadata } from "@/lib/scuola";
import { Poster } from "@/components/scuola/Poster";
import { CINQUE_NUMERI } from "@/lib/scuola-risorse";
import { COMUNI_KIT } from "@/lib/scuola-kit";

export const metadata = scuolaPageMetadata({
  title: "Il mio comune in 5 numeri",
  description: "Percorso di quattro moduli da 55 minuti per la secondaria di primo grado. Si finisce con un poster da stampare, senza account.",
  path: "/scuola/cinque-numeri",
});

export default function Page() {
  return (
    <ScuolaChrome crumbs={[{ href: "/scuola", label: "Scuola" }, { href: "/scuola/cinque-numeri", label: "Il mio comune in 5 numeri" }]}>
      <h1 className="mb-4 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Il mio comune in 5 numeri</h1>
      <p className="no-print">{CINQUE_NUMERI.intro}</p>
      <Poster pronti={COMUNI_KIT.filter((c) => !c.parziale)} />
      <div className="no-print">
        <h2 className="guide-h2">Prima di stampare</h2>
        <ul className="list-disc pl-5">{CINQUE_NUMERI.controlli.map((c) => <li key={c}>{c}</li>)}</ul>
        <h2 className="guide-h2">Per il docente: i quattro moduli</h2>
        {CINQUE_NUMERI.moduli.map((m) => (
          <section key={m.titolo}>
            <h3 className="mb-1 mt-5 font-bold">{m.titolo}</h3>
            <ul className="list-disc pl-5">{m.tappe.map((t) => <li key={t.titolo}><strong>{t.min} min, {t.titolo.toLowerCase()}.</strong> {t.testo}</li>)}</ul>
          </section>
        ))}
      </div>
    </ScuolaChrome>
  );
}
