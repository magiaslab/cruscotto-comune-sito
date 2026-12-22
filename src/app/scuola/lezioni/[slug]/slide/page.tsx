import Link from "next/link";
import { ScuolaChrome } from "@/components/scuola/ScuolaChrome";
import { LEZIONI, lezioneBySlug, scuolaPageMetadata } from "@/lib/scuola";
import { didatticaByNumero } from "@/lib/scuola-didattica";
import { SlideShow } from "@/components/scuola/SlideShow";

export const dynamicParams = false;
export const generateStaticParams = () => LEZIONI.map((l) => ({ slug: l.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const l = lezioneBySlug((await params).slug)!;
  return scuolaPageMetadata({
    title: `Lezione ${l.numero}: slide`,
    description: `Slide da proiettare o stampare. ${l.descrizione}`,
    path: `/scuola/lezioni/${l.slug}/slide`,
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
        { href: `/scuola/lezioni/${l.slug}/slide`, label: "Slide" },
      ]}
    >
      <h1 className="no-print mb-3 mt-0 text-3xl font-bold leading-tight text-[var(--pa-ink)] sm:text-4xl">Slide della lezione {l.numero}</h1>
      <p className="no-print">Si va avanti con le frecce della tastiera. Esc per uscire.</p>
      <SlideShow slide={d.slide} />
      <p className="no-print mt-6"><Link href={`/scuola/lezioni/${l.slug}/docente`}>Torna alla pagina docente</Link></p>
    </ScuolaChrome>
  );
}
