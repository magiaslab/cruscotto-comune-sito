"""Genera public/scuola: PDF dei file scuola/*.md, schede e pacchetto in Word, QR delle pagine studenti.

Uso: npm run scuola:documenti
Serve: Node 22.18+, Python con `pip install markdown python-docx segno playwright`, Chromium per Playwright.
Non serve per costruire il sito: i file generati stanno nel repository.
"""
import json, os, re, subprocess
from pathlib import Path

import markdown, segno
from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "scuola"
DOC = OUT / "documenti"
SITO = "https://www.cruscottocomune.it"
PIEDE = "Cruscotto Comune a scuola, www.cruscottocomune.it/scuola. CC BY-SA 4.0. Progetto indipendente, non ufficiale."
for d in (DOC, OUT / "qr"):
    d.mkdir(parents=True, exist_ok=True)

dati = json.loads(subprocess.run(["node", "--no-warnings", str(ROOT / "scripts/scuola-documenti.mjs")], capture_output=True, text=True, check=True).stdout)

for l in dati["lezioni"]:
    segno.make(f"{SITO}/scuola/studenti/{l['numero']}", error="m", micro=False).save(str(OUT / "qr" / f"{l['numero']}.svg"), scale=6, border=3, light="#fff")


def nuovo(titolo):
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin = s.right_margin = Cm(2)
    s.top_margin = s.bottom_margin = Cm(1.8)
    d.core_properties.title = titolo
    d.core_properties.author = "Alessandro Cipriani"
    d.core_properties.language = "it-IT"
    for nome, pt in (("Normal", 12), ("Heading 1", 20), ("Heading 2", 14)):
        st = d.styles[nome]
        st.font.name, st.font.size = "Calibri", Pt(pt)
        rpr = st.element.get_or_add_rPr()
        f = rpr.find(qn("w:rFonts"))
        for a in list(f.attrib):
            if "Theme" in a:
                del f.attrib[a]
        for a in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
            f.set(qn(a), "Calibri")
        lang = OxmlElement("w:lang"); lang.set(qn("w:val"), "it-IT"); rpr.append(lang)
        if nome != "Normal":
            st.font.color.rgb = RGBColor(0x17, 0x32, 0x4D)
    d.styles["Normal"].paragraph_format.space_after = Pt(6)
    r = d.styles.add_style("Riga da scrivere", WD_STYLE_TYPE.PARAGRAPH)
    r.base_style = d.styles["Normal"]
    r.paragraph_format.space_after = Pt(8)
    b = OxmlElement("w:pBdr"); x = OxmlElement("w:bottom")
    for k, v in (("val", "single"), ("sz", "4"), ("space", "1"), ("color", "6B7F93")):
        x.set(qn("w:" + k), v)
    b.append(x)
    btw = OxmlElement("w:between")
    for k, v in (("val", "single"), ("sz", "4"), ("space", "1"), ("color", "6B7F93")):
        btw.set(qn("w:" + k), v)
    b.append(btw)
    r.element.get_or_add_pPr().append(b)
    p = s.footer.paragraphs[0]
    p.text = PIEDE
    p.runs[0].font.size = Pt(9)
    return d


def scheda(d, titolo, s, passi=None):
    h = d.add_heading(titolo, 1)
    h.paragraph_format.page_break_before = len(d.paragraphs) > 1
    d.add_paragraph("Classe ____________    Data ____________")
    for i, p in enumerate(passi or [], 1):
        d.add_paragraph(f"{i}. {p}")
    for c in s["campi"]:
        p = d.add_paragraph()
        p.add_run(c["etichetta"]).bold = True
        p.paragraph_format.keep_with_next = True
        p.paragraph_format.space_after = Pt(0)
        for i in range(c.get("righe", 1)):
            d.add_paragraph(c.get("avvio", "") if i == 0 else "", style="Riga da scrivere")
    if s["controlli"]:
        d.add_heading("Prima di consegnare", 2)
        for c in s["controlli"]:
            d.add_paragraph("☐ " + c)


d = nuovo("Schede studente")
for l in dati["lezioni"]:
    scheda(d, f"Lezione {l['numero']}. {l['base']['titolo']} (base)", l["base"], l["passi"])
    scheda(d, f"Lezione {l['numero']}. {l['avanzata']['titolo']} (avanzata)", l["avanzata"])
scheda(d, dati["dataReport"]["titolo"], dati["dataReport"])
d.save(DOC / "schede-studente.docx")

d = nuovo("Pacchetto docente")
for i, x in enumerate(dati["pacchetto"]):
    h = d.add_heading(x["titolo"], 1)
    h.paragraph_format.page_break_before = i > 0
    d.add_paragraph().add_run(x["quando"]).italic = True
    for t in x["paragrafi"]:
        p = d.add_paragraph()
        for pezzo in re.split(r"(\[[^\]]+\])", t):
            run = p.add_run(pezzo)
            if pezzo.startswith("["):
                run.bold = True
                run.font.color.rgb = RGBColor(0x00, 0x52, 0xA3)
d.save(DOC / "pacchetto-docente.docx")

CSS = """@page{size:A4;margin:18mm 16mm 20mm}body{font:11pt/1.5 Arial,"Liberation Sans",sans-serif;color:#17324d}
h1{font-size:21pt;line-height:1.2;margin:0 0 10pt}h2{font-size:15pt;margin:18pt 0 6pt}h3{font-size:12pt;margin:12pt 0 4pt}
h1,h2,h3{break-after:avoid}h1:not(:first-of-type){break-before:page}hr{display:none}
table{border-collapse:collapse;width:100%;margin:8pt 0;font-size:10pt}td,th{border:1px solid #a9b8c6;padding:4pt 6pt;text-align:left;vertical-align:top;height:14pt}
th:first-child:nth-last-child(2),td:first-child:nth-last-child(2){width:42%}tr{break-inside:avoid}blockquote{margin:8pt 0;padding:4pt 12pt;background:#e8f2fc}code{font-size:9.5pt;overflow-wrap:anywhere}pre{background:#f2f7fb;padding:8pt;white-space:pre-wrap}
a{color:#0052a3}p{overflow-wrap:anywhere}"""
with sync_playwright() as pw:
    exe = os.environ.get("CHROMIUM")
    br = pw.chromium.launch(**({"executable_path": exe} if exe else {}))
    pg = br.new_page()
    for f in sorted((ROOT / "scuola").glob("0*.md")):
        testo = f.read_text(encoding="utf8")
        # Markdown di GitHub: liste attaccate al paragrafo e caselle da spuntare.
        testo = re.sub(r"(?m)^(?!\s|(?:[-*]|\d+\.)\s|[|>])(.+)\n(?=(?:- |\d+\. ))", r"\1\n\n", testo)
        testo = re.sub(r"(?m)^(\s*)- \[ \] ", r"\1- ☐ ", testo)
        testo = re.sub(r"(?m)^---\n(?=---$)", "", testo)
        corpo = markdown.markdown(testo, extensions=["tables", "fenced_code", "toc", "sane_lists"])
        titolo = re.search(r"^# (.+)", testo, re.M).group(1)
        pg.set_content(f'<!doctype html><html lang="it"><title>{titolo}</title><style>{CSS}</style><body>{corpo}</body></html>')
        pg.pdf(path=str(DOC / f"{f.stem}.pdf"), format="A4", prefer_css_page_size=True, display_header_footer=True, tagged=True,
               header_template="<span></span>", footer_template=f'<div style="font:7pt Arial;width:100%;padding:0 16mm;color:#3d5166;display:flex;justify-content:space-between"><span>{PIEDE}</span><span class="pageNumber"></span></div>')
    br.close()
print(*sorted(p.name + f" {p.stat().st_size//1024} KB" for p in DOC.iterdir()), sep="\n")
