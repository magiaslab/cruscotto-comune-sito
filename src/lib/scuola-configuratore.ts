/** Regole del configuratore: funzioni pure, così si possono provare senza browser. */
import base from "@/data/scuola/comune.example.json";

export type Risposte = {
  nome: string; istat: string; provincia: string; regione: string; catastale: string;
  lat: string; lng: string; raggio: string; mare: string; stazione: string;
  scuola: string; email: string; sitoScuola: string; sito: string; repo: string;
  moduli: Record<string, boolean>;
};

export const MODULI: { id: string; nome: string; nota: string }[] = [
  { id: "porto", nome: "Porto", nota: "Solo se c'è un porto." },
  { id: "balneazione", nome: "Balneazione", nota: "Solo se ci sono spiagge." },
  { id: "treni", nome: "Treni", nota: "Solo se c'è una stazione: serve il suo codice." },
  { id: "ciclabili_pedonali", nome: "Percorsi ciclabili e pedonali", nota: "Da OpenStreetMap." },
  { id: "turismo_flussi", nome: "Turismo", nota: "Dati nazionali." },
  { id: "allerte", nome: "Allerte meteo", nota: "Nazionale." },
  { id: "dae", nome: "Defibrillatori", nota: "Da OpenStreetMap." },
  { id: "rifiuti_ispra", nome: "Rifiuti", nota: "ISPRA, nazionale." },
  { id: "finanza_dvns", nome: "Finanza comunale", nota: "Nazionale." },
  { id: "chi_amministra", nome: "Chi amministra", nota: "Ministero dell'Interno." },
  { id: "terremoti", nome: "Terremoti", nota: "INGV." },
  { id: "ipa", nome: "PEC e contatti dell'ente", nota: "Indice IPA." },
  { id: "demografia_mensile", nome: "Popolazione mese per mese", nota: "ISTAT." },
];

export const VUOTE: Risposte = {
  nome: "", istat: "", provincia: "", regione: "", catastale: "", lat: "", lng: "", raggio: "8", mare: "none", stazione: "",
  scuola: "", email: "", sitoScuola: "", sito: "", repo: "",
  moduli: Object.fromEntries(MODULI.map((m) => [m.id, Boolean((base.features as Record<string, boolean>)[m.id])])),
};

const num = (s: string) => (s.trim() === "" ? NaN : Number(s.trim().replace(",", ".")));
const url = (s: string) => /^https:\/\/[^\s/]+\.[^\s]+$/.test(s.trim());

/** Chiave = campo, valore = messaggio. Vuoto = si può scaricare. */
export function controlla(r: Risposte): Record<string, string> {
  const e: Record<string, string> = {};
  if (r.nome.trim().length < 2) e.nome = "Scrivi il nome del comune.";
  if (!/^\d{6}$/.test(r.istat.trim())) e.istat = "Il codice ISTAT ha sei cifre. Lo zero iniziale conta.";
  if (!/^[A-Z]{2}$/i.test(r.provincia.trim())) e.provincia = "Due lettere, per esempio LI.";
  if (!r.regione.trim()) e.regione = "Scrivi la regione.";
  if (!/^[A-Z]\d{3}$/i.test(r.catastale.trim())) e.catastale = "Una lettera e tre cifre, per esempio I390.";
  const la = num(r.lat), ln = num(r.lng);
  if (!(la >= 35 && la <= 47.5)) e.lat = "In Italia la latitudine sta fra 35 e 47,5. Forse l'hai scambiata con la longitudine.";
  if (!(ln >= 6 && ln <= 19)) e.lng = "In Italia la longitudine sta fra 6 e 19.";
  if (!(num(r.raggio) >= 1 && num(r.raggio) <= 40)) e.raggio = "Un numero fra 1 e 40.";
  if (r.moduli.treni && !/^S\d{5}$/i.test(r.stazione.trim())) e.stazione = "Con i treni accesi serve il codice della stazione (S e cinque cifre). Se non lo trovi, spegni i treni.";
  if (r.mare === "none" && (r.moduli.balneazione || r.moduli.porto)) e.mare = "Hai acceso porto o balneazione: indica da che lato è il mare, oppure spegnili.";
  if (r.scuola.trim().length < 3) e.scuola = "Scrivi classe e scuola, senza nomi di studenti.";
  if (!/^\S+@\S+\.\S+$/.test(r.email.trim())) e.email = "Serve la mail del docente o della scuola.";
  if (!url(r.sitoScuola)) e.sitoScuola = "Un indirizzo che inizia con https://";
  if (!url(r.sito)) e.sito = "L'indirizzo del cruscotto, che inizia con https://";
  if (!url(r.repo) || !r.repo.includes("github.com/")) e.repo = "L'indirizzo della vostra copia su GitHub.";
  return e;
}

export function costruisci(r: Risposte): string {
  const c = structuredClone(base) as typeof base & Record<string, unknown>;
  const nome = r.nome.trim();
  const centro = [num(r.lat), num(r.lng)];
  const slug = nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "");
  Object.assign(c, {
    istat_code: r.istat.trim(),
    nome,
    nome_aliases: [nome.toLowerCase()],
    provincia: r.provincia.trim().toUpperCase(),
    regione: r.regione.trim(),
    miur_codice_catastale: r.catastale.trim().toUpperCase(),
    farmacie_di_turno_cod: r.istat.trim().replace(/^0+/, ""),
  });
  Object.assign(c.geo, { map_center: centro, meteo: centro, bbox_radius_km: num(r.raggio), terrain_sea_side: r.mare });
  c.ferrovie.stazione_viaggiatreno = r.moduli.treni ? r.stazione.trim().toUpperCase() : "";
  c.ferrovie.stazione_nome = r.moduli.treni ? nome : "";
  c.allerte.allertameteo_comune = nome;
  c.urls.comune = "";
  Object.assign(c.brand, { stemma_alt: `Segnaposto per ${nome}`, site_url: r.sito.trim().replace(/\/$/, ""), user_agent: `Cruscotto-${slug}/1.0` });
  Object.assign(c.features, r.moduli, { eventi_comune: false });
  Object.assign(c.fork, {
    maintainer_name: r.scuola.trim(),
    maintainer_email: r.email.trim(),
    maintainer_url: r.sitoScuola.trim(),
    github_repo_url: r.repo.trim(),
  });
  c.site.github_repo_url = r.repo.trim();
  return JSON.stringify(c, null, 2) + "\n";
}
