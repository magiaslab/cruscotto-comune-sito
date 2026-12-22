import { CACHE_OK, chiamaCruscottoItalia } from "@/lib/scuola-mcp";
import { COMUNI_KIT } from "@/lib/scuola-kit";

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 60);
  if (q.length < 3) return Response.json({ ok: false, error: "Scrivi almeno 3 lettere" }, { status: 400 });
  try {
    const r = await chiamaCruscottoItalia("search_comune", { query: q, limit: 8 });
    const comuni = ((r.results as Record<string, string>[]) ?? []).map((c) => ({
      istat: c.istat_code,
      nome: c.denominazione,
      provincia: c.provincia,
      regione: c.regione,
    }));
    return Response.json({ ok: true, comuni }, { headers: CACHE_OK });
  } catch {
    const comuni = COMUNI_KIT.filter((c) => c.nome.toLowerCase().includes(q.toLowerCase())).map((c) => ({
      istat: c.istat,
      nome: c.nome,
      provincia: "LI",
      regione: "Toscana",
    }));
    return Response.json({ ok: comuni.length > 0, comuni, fonteFerma: true }, { status: comuni.length > 0 ? 200 : 503, headers: { "Cache-Control": "no-store" } });
  }
}
