import Link from "next/link";
import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { LEZIONI, lezioneBySlug, scuolaPageMetadata } from "@/lib/scuola";
import { didatticaByNumero } from "@/lib/scuola-didattica";
import Image from "next/image";

export const dynamicParams = false;
export const generateStaticParams = () => LEZIONI.map((l) => ({ slug: l.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const l = lezioneBySlug((await params).slug)!;
  return scuolaPageMetadata({
    title: `Lezione ${l.numero}: pagina docente`,
    description: `Due moduli da 55 minuti, ruoli, QR per gli studenti e soluzioni. ${l.descrizione}`,
    path: `/scuola/lezioni/${l.slug}/docente`,
    // Ci sono le soluzioni: raggiungibile, ma fuori dai motori di ricerca.
    index: false,
  });
}

export default async function Page({ params }: Props) {
  const l = lezioneBySlug((await params).slug)!;
  const d = didatticaByNumero(l.numero)!;
  return (
    <ScuolaChrome
      crumbs={[
        { href: "/scuola", label: "Scuola" },
        { href: "/scuola/docenti", label: "Docenti" },
        { href: `/scuola/lezioni/${l.slug}`, label: `Lezione ${l.numero}` },
        { href: `/scuola/lezioni/${l.slug}/docente`, label: "Pagina docente" },
      ]}
    >
      <h1 className="mb-3 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Lezione {l.numero}: {l.titolo}</h1>
      <div className="mb-6 flex flex-wrap items-center gap-6">
        <Image src={`/scuola/qr/${l.numero}.svg`} alt={`QR della pagina studenti della lezione ${l.numero}`} width={140} height={140} unoptimized />
        <div>
          <p className="mb-1 font-semibold">Gli studenti aprono:</p>
          <p className="mb-2"><Link href={`/scuola/studenti/${l.numero}`}>cruscottocomune.it/scuola/studenti/{l.numero}</Link></p>
          <p className="no-print m-0"><Link href={`/scuola/lezioni/${l.slug}/slide`} className="inline-flex min-h-11 items-center rounded-lg bg-[var(--pa-primary)] px-4 py-2 font-bold text-white no-underline">Apri le slide</Link></p>
        </div>
      </div>
      {d.moduli.map((m, i) => (
        <section key={i} className="scheda-studente">
          <h2 className="guide-h2">Modulo {i + 1}, 55 minuti</h2>
          <table className="w-full border-collapse text-left">
            <thead><tr className="border-b-2 border-[var(--pa-border)]"><th scope="col" className="w-20 py-2">Minuti</th><th scope="col" className="py-2">Che cosa si fa</th></tr></thead>
            <tbody>{m.map((t) => <tr key={t.titolo} className="border-b border-[var(--pa-border)] align-top"><td className="py-2 text-xl font-bold">{t.min}</td><td className="py-2"><strong>{t.titolo}.</strong> {t.testo}</td></tr>)}</tbody>
          </table>
        </section>
      ))}
      <h2 className="guide-h2">Ruoli nel gruppo</h2>
      <ul className="list-disc pl-5">{d.ruoli.map((r) => <li key={r.nome}><strong>{r.nome}.</strong> {r.compito}</li>)}</ul>
      <h2 className="guide-h2">Da dire alla fine</h2>
      <p>{l.chiusura}</p>
      <h2 className="guide-h2">Compito</h2>
      <p>{l.compitoCasa}</p>
      <h2 className="guide-h2">Soluzioni ed esempi</h2>
      <p>Numeri del kit scaricato a dicembre 2026. Se lo rigeneri, controllali.</p>
      <dl>{d.soluzioni.map((s) => <div key={s.domanda} className="mb-3"><dt className="font-bold">{s.domanda}</dt><dd className="m-0">{s.risposta}</dd></div>)}</dl>
      <h2 className="guide-h2">Se qualcosa va storto</h2>
      <ul className="list-disc pl-5">{l.cosePuoAndareStorto.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="no-print mt-6"><Link href={`/scuola/lezioni/${l.slug}`}>La lezione completa da 120 minuti</Link></p>
    </ScuolaChrome>
  );
}
