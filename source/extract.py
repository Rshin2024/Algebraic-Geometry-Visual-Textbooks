"""Extract per-chapter text and figure images from 'rising sea.pdf'."""
import fitz, re, json, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
PDF = os.path.join(os.path.dirname(ROOT), "rising sea.pdf")
TEXT_DIR = os.path.join(ROOT, "text")
FIG_DIR = os.path.join(ROOT, "figures")
os.makedirs(TEXT_DIR, exist_ok=True)
os.makedirs(FIG_DIR, exist_ok=True)

# (slug, title, first_pdf_page, last_pdf_page) -- pdf page == printed page
CHAPTERS = [
    ("preface",  "Preface",                                                        11,  20),
    ("ch01", "Some category theory",                                               23,  70),
    ("ch02", "Sheaves",                                                            71,  96),
    ("ch03", "Toward affine schemes: the underlying set, and topological space",   99, 128),
    ("ch04", "The structure sheaf, and the definition of schemes in general",     129, 152),
    ("ch05", "Some properties of schemes",                                        153, 174),
    ("ch06", "Morphisms of schemes",                                              177, 200),
    ("ch07", "Useful classes of morphisms of schemes",                            201, 224),
    ("ch08", "Closed embeddings and related notions",                             225, 246),
    ("ch09", "Fibered products of schemes, and base change",                      247, 278),
    ("ch10", "Separated and proper morphisms, and (finally!) varieties",          279, 300),
    ("ch11", "Dimension",                                                         303, 330),
    ("ch12", "Regularity and smoothness",                                         331, 366),
    ("ch13", "Quasicoherent and coherent sheaves",                                369, 396),
    ("ch14", "Line bundles: Invertible sheaves and divisors",                     397, 410),
    ("ch15", "Quasicoherent sheaves and projective A-schemes",                    411, 420),
    ("ch16", "Pushforwards and pullbacks of quasicoherent sheaves",               421, 446),
    ("ch17", "Relative versions of Spec and Proj, and projective morphisms",      447, 464),
    ("ch18", "Cech cohomology of quasicoherent sheaves",                          465, 504),
    ("ch19", "Application: Curves",                                               505, 542),
    ("ch20", "Application: A glimpse of intersection theory",                     543, 560),
    ("ch21", "Differentials",                                                     561, 596),
    ("ch22", "Blowing up",                                                        597, 618),
    ("ch23", "Derived functors",                                                  621, 644),
    ("ch24", "Flatness",                                                          645, 672),
    ("ch25", "Smooth and etale morphisms, and flatness",                          673, 684),
    ("ch26", "Depth and Cohen-Macaulayness",                                      685, 696),
    ("ch27", "Twenty-seven lines",                                                697, 706),
    ("ch28", "Cohomology and base change theorems",                               707, 724),
    ("ch29", "Power series and the Theorem on Formal Functions",                  725, 748),
    ("ch30", "Proof of Serre duality",                                            749, 768),
    ("bibliography", "Bibliography",                                              769, 774),
]

FOOTER = "Early (out-of-date) version of The Rising Sea: Foundations of Algebraic Geometry"


def clean_page(text):
    lines = text.split("\n")
    out = []
    for ln in lines:
        s = ln.strip()
        if s.startswith("Early (out-of-date) version") or s.startswith("(c) 2024 Ravi Vakil"):
            continue
        if s.startswith("Published by Princeton University Press"):
            continue
        out.append(ln)
    return "\n".join(out)


def extract_text(doc):
    manifest = []
    for slug, title, p0, p1 in CHAPTERS:
        buf = []
        for i in range(p0 - 1, p1):
            page = doc[i]
            buf.append("\n[[page %d]]\n" % (i + 1) + clean_page(page.get_text("text")))
        body = "\n".join(buf)
        path = os.path.join(TEXT_DIR, slug + ".txt")
        with open(path, "w", encoding="utf-8") as f:
            f.write("# %s  (pages %d-%d)\n" % (title, p0, p1))
            f.write(body)
        manifest.append(dict(slug=slug, title=title, first=p0, last=p1,
                             chars=len(body), path="source/text/%s.txt" % slug))
        print("text %-12s %5d-%-5d %8d chars" % (slug, p0, p1, len(body)))
    return manifest


def chapter_of(pageno):
    for slug, title, p0, p1 in CHAPTERS:
        if p0 <= pageno <= p1:
            return slug
    return "unknown"


CAP_RE = re.compile(r"FIGURE\s*([0-9]+\.[0-9]+)")


HEADER_Y = 110.0      # running head / folio live above this
FOOTER_Y = 760.0      # copyright footer lives below this
MARGIN_X0 = 138.0     # text blocks starting left of this are body paragraphs


def block_text(b):
    # small-caps "Figure" is split into separate spans -> join with no separator
    return "".join(s["text"] for l in b["lines"] for s in l["spans"])


def extract_figures(doc):
    figs = []
    for i, page in enumerate(doc):
        pno = i + 1
        raw = page.get_text("dict")
        tblocks = [b for b in raw["blocks"] if b["type"] == 0]
        iblocks = [b for b in raw["blocks"] if b["type"] != 0]

        caps = []
        for b in tblocks:
            t = block_text(b)
            m = CAP_RE.search(t)
            if m and t.strip().startswith("F") and m.start() < 4:
                caps.append((m.group(1), fitz.Rect(b["bbox"]), t.strip()))
        if not caps:
            continue
        caps.sort(key=lambda c: c[1].y0)

        graphics = [fitz.Rect(b["bbox"]) for b in iblocks]
        for d in page.get_drawings():
            r = fitz.Rect(d["rect"])
            if HEADER_Y < r.y0 and r.y1 < FOOTER_Y and r.width < 500 and r.height < 650:
                graphics.append(r)

        prev_cap_bottom = HEADER_Y
        for fignum, caprect, captext in caps:
            # 1. Caption may be split across blocks (inline math) -- merge overlapping ones.
            cap = fitz.Rect(caprect)
            captxt = captext
            for b in tblocks:
                r = fitz.Rect(b["bbox"])
                if r == caprect:
                    continue
                if r.y0 < caprect.y1 + 2 and r.y1 > caprect.y0 - 2:
                    cap |= r
                elif (caprect.y1 <= r.y0 < caprect.y1 + 16 and r.x0 > MARGIN_X0
                      and abs((r.x0 + r.x1) / 2 - page.rect.width / 2) < 40
                      and not (142 < r.x0 < 148)):  # 144.6 == body paragraph indent
                    cap |= r  # wrapped continuation line of the caption
                    captxt += " " + block_text(b)

            # 2. Floor: bottom of the last body paragraph (or previous caption) above us.
            #    A lone narrow line at the left margin is an equation tag or a display
            #    fragment (e.g. "(29.5.3.1)X"), not prose -- it must not raise the floor.
            floor = prev_cap_bottom
            for b in tblocks:
                r = fitz.Rect(b["bbox"])
                is_prose = r.width > 250 and (len(b["lines"]) >= 2 or r.x1 > 400)
                if is_prose and r.x0 < MARGIN_X0 and HEADER_Y < r.y1 <= cap.y0 and r.y1 < FOOTER_Y:
                    floor = max(floor, r.y1)

            # 3. Graphic elements strictly between the floor and the caption.
            inner = [r for r in graphics if r.y0 >= floor - 2 and r.y1 <= cap.y0 + 2]
            region = fitz.Rect(cap)
            for r in inner:
                region |= r

            # 4. Absorb figure labels: text blocks between the graphics' top and the caption.
            #    With no vector/raster content the figure is drawn out of type (xy-pic
            #    diagrams, spectral-sequence grids) -- take the whole band above the caption.
            gtop = (min([r.y0 for r in inner]) - 24) if inner else floor
            for b in tblocks:
                r = fitz.Rect(b["bbox"])
                if r.y0 >= max(floor, gtop) - 2 and r.y1 <= cap.y0 + 2:
                    region |= r

            clip = fitz.Rect(max(0, region.x0 - 9), max(HEADER_Y - 2, region.y0 - 9),
                             min(page.rect.x1, region.x1 + 9),
                             min(page.rect.y1, region.y1 + 7))
            prev_cap_bottom = cap.y1
            if clip.height < 25 or clip.width < 25:
                print("  !! skipped fig %s p%d (degenerate clip)" % (fignum, pno))
                continue
            pix = page.get_pixmap(clip=clip, dpi=260, colorspace=fitz.csRGB)
            name = "fig-%s.png" % fignum.replace(".", "-")
            pix.save(os.path.join(FIG_DIR, name))
            figs.append(dict(figure=fignum, page=pno, chapter=chapter_of(pno),
                             file="source/figures/" + name,
                             caption=re.sub(r"\s+", " ", captxt),
                             width=round(clip.width, 1), height=round(clip.height, 1)))
    return figs


def main():
    doc = fitz.open(PDF)
    chapters = extract_text(doc)
    figs = extract_figures(doc)
    print("\nfigures extracted:", len(figs))
    by_ch = {}
    for f in figs:
        by_ch.setdefault(f["chapter"], []).append(f["figure"])
    for k in sorted(by_ch):
        print("  %-8s %2d  %s" % (k, len(by_ch[k]), ", ".join(by_ch[k])))
    with open(os.path.join(ROOT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(dict(chapters=chapters, figures=figs), f, indent=2)


if __name__ == "__main__":
    main()
