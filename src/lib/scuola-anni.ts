/**
 * Anni che i KPI sintetici non riportano (rifiuti, suolo, farmacie, a volte popolazione), letti dall'API REST di Cruscotto Italia.
 * Documentazione e limiti: https://cruscotto-italia.dati.gov.it/api.html
 * Nessun import con alias: lo usa anche scripts/scuola-kit.mjs con Node, senza build.
 */
export const API_REST = "https://cruscotto-italia.dati.gov.it/data";
/** AgID chiede di farsi riconoscere con nome del progetto e recapito. */
export const USER_AGENT = "CruscottoComune-scuola/1.0 (+https://www.cruscottocomune.it; info@magiaslab.com)";

type Oggetto = Record<string, unknown>;
const ogg = (v: unknown): Oggetto | undefined => (v && typeof v === "object" && !Array.isArray(v) ? (v as Oggetto) : undefined);

async function leggiFile(fonte: string, istat: string): Promise<Oggetto> {
  const base = (typeof process !== "undefined" && process.env.CRUSCOTTO_ITALIA_REST) || API_REST;
  const res = await fetch(`${base}/${fonte}/${istat}.json`, {
    headers: { Accept: "application/json", "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(6000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${fonte}: HTTP ${res.status}`);
  const d = ogg(await res.json());
  if (d?.istat_code !== istat) throw new Error(`${fonte}: comune diverso`);
  return d;
}

/**
 * Aggiunge gli anni a `kpi`, sul posto. Un anno si scrive solo se il valore del file coincide con quello dei KPI:
 * altrimenti potrebbe riferirsi a un'altra edizione. Restituisce false se una fonte non ha risposto.
 */
export async function aggiungiAnni(kpi: Oggetto, istat: string): Promise<boolean> {
  const amb = ogg(kpi.ambiente);
  const san = ogg(kpi.sanita_mds);
  const dem = ogg(kpi.demografia);
  const serveDem = dem && dem.riferimento == null;
  const [ter, sal, pop] = await Promise.allSettled([
    amb ? leggiFile("territorio", istat) : Promise.resolve(undefined),
    san ? leggiFile("sanita_mds", istat) : Promise.resolve(undefined),
    serveDem ? leggiFile("demografia", istat) : Promise.resolve(undefined),
  ]);
  if (amb && ter.status === "fulfilled") {
    const t = ogg(ter.value?.kpi);
    const metti = (campo: string, valore: string, anno: string, dest: string) => {
      if (typeof amb[campo] === "number" && amb[campo] === t?.[valore] && t?.[anno] != null) amb[dest] = t[anno];
    };
    metti("consumo_suolo_pct", "suolo_consumato_pct", "suolo_consumato_anno", "anno_suolo");
    metti("raccolta_differenziata_pct", "rd_pct_ultimo_anno", "rd_ultimo_anno", "anno_differenziata");
    metti("rifiuti_kg_per_abitante", "kg_per_abitante_ultimo_anno", "rd_ultimo_anno", "anno_rifiuti");
  }
  if (san && sal.status === "fulfilled") {
    const data = ogg(ogg(sal.value?._fonti)?.farmacie)?.data_riferimento;
    if (typeof data === "string") san.data_farmacie = data.split("-").reverse().join("/");
  }
  if (serveDem && pop.status === "fulfilled" && pop.value?.popolazione_totale === dem.popolazione && pop.value?._riferimento) {
    dem.riferimento = pop.value._riferimento;
  }
  return [ter, sal, pop].every((r) => r.status === "fulfilled");
}
