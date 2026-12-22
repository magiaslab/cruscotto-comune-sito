/** Kit dati: forma comune degli indicatori usati in classe, copie locali comprese. */
import kitJson from "@/data/scuola/kit.json";

export type Kpi = Record<string, unknown>;
export type ComuneKit = {
  istat: string;
  nome: string;
  posizione?: string;
  sito?: string;
  parziale?: boolean;
  scaricatoIl: string;
  kpi: Kpi;
};

export const COMUNI_KIT = (kitJson as { comuni: ComuneKit[] }).comuni;

export function copiaLocale(istat: string): ComuneKit | undefined {
  return COMUNI_KIT.find((c) => c.istat === istat);
}

type Indicatore = {
  id: string;
  gruppo: string;
  campo: string;
  nome: string;
  unita: string;
  /** Campo con il periodo, se la fonte lo dichiara. */
  periodo?: string;
  produttore: string;
  /** I cinque della lezione 3. */
  base?: boolean;
};

export const INDICATORI: Indicatore[] = [
  { id: "popolazione", gruppo: "demografia", campo: "popolazione", nome: "Popolazione", unita: "", periodo: "riferimento", produttore: "ISTAT", base: true },
  { id: "reddito", gruppo: "redditi_mef", campo: "reddito_medio_eur", nome: "Reddito medio", unita: "€", periodo: "anno_fiscale", produttore: "MEF", base: true },
  { id: "differenziata", gruppo: "ambiente", campo: "raccolta_differenziata_pct", nome: "Raccolta differenziata", unita: "%", periodo: "anno_differenziata", produttore: "ISPRA", base: true },
  { id: "suolo", gruppo: "ambiente", campo: "consumo_suolo_pct", nome: "Consumo di suolo", unita: "%", periodo: "anno_suolo", produttore: "ISPRA", base: true },
  { id: "ftth", gruppo: "banda_larga_agcom", campo: "copertura_ftth_pct", nome: "Copertura fibra (FTTH)", unita: "%", periodo: "data_rilevazione", produttore: "AGCOM", base: true },
  { id: "rifiuti", gruppo: "ambiente", campo: "rifiuti_kg_per_abitante", nome: "Rifiuti per abitante", unita: "kg", periodo: "anno_rifiuti", produttore: "ISPRA" },
  { id: "eta", gruppo: "demografia", campo: "eta_media", nome: "Età media", unita: "anni", periodo: "riferimento", produttore: "ISTAT" },
  { id: "nati", gruppo: "demografia", campo: "nati", nome: "Nati nell'anno", unita: "", periodo: "anno_dinamica", produttore: "ISTAT" },
  { id: "morti", gruppo: "demografia", campo: "morti", nome: "Morti nell'anno", unita: "", periodo: "anno_dinamica", produttore: "ISTAT" },
  { id: "diploma", gruppo: "istruzione_profilo", campo: "pct_diploma_oltre", nome: "Diploma o titolo superiore", unita: "%", periodo: "anno", produttore: "ISTAT" },
  { id: "occupazione", gruppo: "lavoro_profilo", campo: "tasso_occupazione", nome: "Tasso di occupazione", unita: "%", periodo: "anno", produttore: "ISTAT" },
  { id: "letti", gruppo: "turismo", campo: "indice_turisticita_per_100ab", nome: "Posti letto turistici ogni 100 abitanti", unita: "", periodo: "anno", produttore: "ISTAT" },
  { id: "auto", gruppo: "veicoli_aci", campo: "tasso_motorizzazione_per_1000_ab", nome: "Auto ogni 1.000 abitanti", unita: "", periodo: "anno", produttore: "ACI" },
  { id: "scuole", gruppo: "scuole_miur", campo: "n_scuole", nome: "Plessi scolastici", unita: "", periodo: "anno_scolastico", produttore: "Ministero dell'Istruzione" },
  { id: "farmacie", gruppo: "sanita_mds", campo: "n_farmacie", nome: "Farmacie", unita: "", periodo: "data_farmacie", produttore: "Ministero della Salute" },
];

export type Valore = { testo: string; numero: number | null; periodo: string };

export function leggi(kpi: Kpi, ind: Indicatore): Valore {
  const g = kpi[ind.gruppo] as Record<string, unknown> | undefined;
  const v = g?.[ind.campo];
  if (typeof v !== "number") return { testo: "manca", numero: null, periodo: "" };
  const n = v.toLocaleString("it-IT", { maximumFractionDigits: 1, useGrouping: "always" } as Intl.NumberFormatOptions);
  const p = ind.periodo ? g?.[ind.periodo] : undefined;
  return {
    testo: ind.unita === "%" ? `${n}%` : ind.unita ? `${n} ${ind.unita}` : n,
    numero: v,
    periodo: p == null ? "non indicato" : String(p),
  };
}

export function periodoRiga(comuni: { kpi: Kpi }[], ind: Indicatore): string {
  const p = new Set(comuni.map((c) => leggi(c.kpi, ind)).filter((v) => v.numero !== null).map((v) => v.periodo));
  return [...p].join(" / ") || "—";
}

/** CSV con punto e virgola e BOM: si apre bene in Excel e Fogli in italiano. */
export function csvConfronto(comuni: { nome: string; kpi: Kpi }[]): string {
  const esc = (s: string) => (/[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const righe = [["Indicatore", ...comuni.map((c) => c.nome), "Periodo", "Produttore"]];
  for (const ind of INDICATORI) {
    righe.push([
      ind.unita ? `${ind.nome} (${ind.unita})` : ind.nome,
      ...comuni.map((c) => {
        const { numero } = leggi(c.kpi, ind);
        return numero === null ? "manca" : String(numero).replace(".", ",");
      }),
      periodoRiga(comuni, ind),
      ind.produttore,
    ]);
  }
  return "\uFEFF" + righe.map((r) => r.map(esc).join(";")).join("\n") + "\n";
}

export function dataIt(iso: string): string {
  return iso.split("-").reverse().join("/");
}
