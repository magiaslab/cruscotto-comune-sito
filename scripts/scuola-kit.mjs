/**
 * Aggiorna le copie locali del kit dati per la scuola.
 * Legge /api/pubblico/ dei cruscotti della rete (consentito dal loro robots.txt) e, per gli anni
 * che lì mancano, l'API REST di Cruscotto Italia. Serve Node 22.18+.
 * Se un cruscotto non risponde, la copia precedente resta al suo posto.
 * Uso: npm run scuola:kit
 */
import { readFile, writeFile } from "node:fs/promises";
import { USER_AGENT, aggiungiAnni } from "../src/lib/scuola-anni.ts";

const FILE = new URL("../src/data/scuola/kit.json", import.meta.url);
const CSV_DIR = new URL("../public/scuola/kit/", import.meta.url);

const COMUNI = [
  { istat: "049018", nome: "San Vincenzo", sito: "https://www.cruscottosanvincenzo.it", posizione: "costa" },
  { istat: "049002", nome: "Campiglia Marittima", sito: "https://www.cruscottocampigliamarittima.it", posizione: "costa e collina" },
];

/** Terzo comune del confronto: dal dataset «confronto» arrivano solo alcuni indicatori. I buchi servono alla lezione 4. */
const PARZIALE = { istat: "049006", nome: "Castagneto Carducci", posizione: "costa e collina" };

const vecchio = JSON.parse(await readFile(FILE, "utf8").catch(() => '{"comuni":[]}'));
const comuni = [];
for (const c of COMUNI) {
  try {
    const res = await fetch(`${c.sito}/api/pubblico/kpi`, { headers: { "User-Agent": USER_AGENT }, signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const kpi = await res.json();
    // Un codice ISTAT sbagliato non dà errore: dà i numeri di un altro comune.
    if (kpi?.anagrafica?.istat !== c.istat || kpi.anagrafica.nome !== c.nome) {
      throw new Error(`risponde ${kpi?.anagrafica?.nome ?? "niente"}, atteso ${c.nome}`);
    }
    delete kpi.meteo_italiameteo;
    if (!(await aggiungiAnni(kpi, c.istat))) throw new Error("anni non disponibili");
    comuni.push({ ...c, scaricatoIl: new Date().toISOString().slice(0, 10), kpi });
    console.log(`ok  ${c.nome}`);
  } catch (e) {
    const prima = vecchio.comuni.find((x) => x.istat === c.istat);
    if (prima) comuni.push(prima);
    console.warn(`--  ${c.nome}: ${e.message}. ${prima ? "Tengo la copia del " + prima.scaricatoIl : "Nessuna copia"}`);
  }
}
try {
  const res = await fetch(`${COMUNI[0].sito}/api/pubblico/confronto`, { headers: { "User-Agent": USER_AGENT }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const r = (await res.json()).data.comuni.find((x) => x.istat === PARZIALE.istat);
  if (r?.nome !== PARZIALE.nome || !r.popolazione) throw new Error("riga assente o diversa");
  const kpi = {
    anagrafica: { istat: r.istat, nome: r.nome, provincia_sigla: "LI", regione: "Toscana" },
    demografia: { popolazione: r.popolazione, eta_media: r.etaMedia, indice_vecchiaia: r.indiceVecchiaia },
    ambiente: { raccolta_differenziata_pct: r.rdPct, rifiuti_kg_per_abitante: r.rifiutiKgAb },
  };
  if (!(await aggiungiAnni(kpi, PARZIALE.istat))) throw new Error("anni non disponibili");
  comuni.push({
    ...PARZIALE,
    sito: COMUNI[0].sito,
    parziale: true,
    scaricatoIl: new Date().toISOString().slice(0, 10),
    kpi,
  });
  console.log(`ok  ${PARZIALE.nome} (parziale)`);
} catch (e) {
  const prima = vecchio.comuni.find((x) => x.istat === PARZIALE.istat);
  if (prima) comuni.push(prima);
  console.warn(`--  ${PARZIALE.nome}: ${e.message}`);
}
if (comuni.length === 0) process.exit(1);
await writeFile(FILE, JSON.stringify({ comuni }, null, 2) + "\n");

const esc = (v) => (/[";\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
for (const c of comuni) {
  const righe = ["gruppo;indicatore;valore"];
  for (const [g, voci] of Object.entries(c.kpi)) {
    if (g.startsWith("_") || !voci || typeof voci !== "object") continue;
    for (const [k, v] of Object.entries(voci)) {
      if (k.startsWith("_") || v === null || typeof v === "object") continue;
      righe.push([g, k, typeof v === "number" ? String(v).replace(".", ",") : v].map(esc).join(";"));
    }
  }
  // BOM + punto e virgola: si apre bene in Excel e Fogli in italiano.
  await writeFile(new URL(`${c.istat}.csv`, CSV_DIR), "\uFEFF" + righe.join("\n") + "\n");
}
