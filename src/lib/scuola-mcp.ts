import { USER_AGENT } from "@/lib/scuola-anni";

/** Cruscotto Italia (AgID) dal server: stesso endpoint pubblico usato dal template. */
const ENDPOINT = process.env.CRUSCOTTO_ITALIA_MCP ?? "https://cruscotto-italia-mcp.agid.workers.dev/mcp";

export async function chiamaCruscottoItalia(tool: string, args: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", "User-Agent": USER_AGENT },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: tool, arguments: args } }),
    signal: AbortSignal.timeout(12000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw = await res.text();
  const riga = raw.split("\n").find((l) => l.startsWith("data:"));
  const msg = JSON.parse(riga ? riga.slice(5) : raw) as {
    result?: { isError?: boolean; content?: { type: string; text?: string }[] };
    error?: { message?: string };
  };
  const testo = (msg.result?.content ?? []).map((c) => c.text ?? "").join("");
  if (msg.error || msg.result?.isError || !testo) throw new Error(msg.error?.message ?? "Risposta non valida");
  const dati = JSON.parse(testo) as Record<string, unknown>;
  if (typeof dati.error === "string") throw new Error(dati.error);
  return dati;
}

/** Solo le risposte riuscite vanno in cache: un guasto della fonte non deve durare un giorno. */
export const CACHE_OK = { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" };
/** KPI arrivati ma anni mancanti: si riprova presto. */
export const CACHE_BREVE = { "Cache-Control": "public, s-maxage=600" };
