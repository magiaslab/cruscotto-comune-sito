import { aggiungiAnni } from "@/lib/scuola-anni";
import { CACHE_BREVE, CACHE_OK, chiamaCruscottoItalia } from "@/lib/scuola-mcp";
import { copiaLocale } from "@/lib/scuola-kit";

export async function GET(req: Request) {
  const istat = new URL(req.url).searchParams.get("istat") ?? "";
  if (!/^\d{6}$/.test(istat)) return Response.json({ ok: false, error: "Codice ISTAT non valido" }, { status: 400 });
  try {
    const kpi = await chiamaCruscottoItalia("comune_kpi", { istat_code: istat });
    const a = kpi.anagrafica as { istat?: string; nome?: string } | undefined;
    if (a?.istat !== istat || !a.nome) throw new Error("Comune diverso da quello chiesto");
    const completi = await aggiungiAnni(kpi, istat);
    return Response.json(
      { ok: true, comune: { istat, nome: a.nome, scaricatoIl: new Date().toISOString().slice(0, 10), kpi } },
      { headers: completi ? CACHE_OK : CACHE_BREVE },
    );
  } catch {
    const copia = copiaLocale(istat);
    return Response.json(
      copia ? { ok: true, copia: true, comune: copia } : { ok: false, error: "La fonte non risponde" },
      { status: copia ? 200 : 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
