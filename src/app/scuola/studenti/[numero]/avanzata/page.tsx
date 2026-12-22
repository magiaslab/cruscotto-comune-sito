import { PaginaStudente } from "@/components/scuola/PaginaStudente";
import { LEZIONI, scuolaPageMetadata } from "@/lib/scuola";

export const dynamicParams = false;
export const generateStaticParams = () => LEZIONI.map((l) => ({ numero: String(l.numero) }));

type Props = { params: Promise<{ numero: string }> };

export async function generateMetadata({ params }: Props) {
  const { numero } = await params;
  const l = LEZIONI.find((x) => String(x.numero) === numero)!;
  return scuolaPageMetadata({
    title: `${l.titolo}: scheda studente (avanzata)`,
    description: `Consegna in tre passi, spiegazione breve, parole nuove e scheda da compilare. ${l.descrizione}`,
    path: `/scuola/studenti/${numero}/avanzata`,
  });
}

export default async function Page({ params }: Props) {
  return <PaginaStudente numero={Number((await params).numero)} avanzata={true} />;
}
