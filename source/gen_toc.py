"""Derive the chapter/section table of contents from the PDF's own typography.

Section headings are the only 12pt runs in the body; chapter titles are 14.3pt.
Reading them out of the body (rather than the printed Contents) keeps the page
numbers exact and picks up the star markers.
"""
import fitz, re, json, os
from extract import CHAPTERS, PDF, ROOT

SEC_SIZE, CH_SIZE = 12.0, 14.3


def runs_at(page, size):
    out = []
    for b in page.get_text("dict")["blocks"]:
        if b["type"]:
            continue
        for l in b["lines"]:
            txt = "".join(s["text"] for s in l["spans"] if abs(s["size"] - size) < 0.15)
            if txt.strip():
                out.append((l["bbox"][1], txt.strip()))
    return out


def main():
    doc = fitz.open(PDF)
    chapters = []
    for slug, title, p0, p1 in CHAPTERS:
        secs = []
        for i in range(p0 - 1, p1):
            page = doc[i]
            for y, txt in runs_at(page, SEC_SIZE):
                if secs and secs[-1]["_y"] is not None and secs[-1]["page"] == i + 1 \
                        and 0 < y - secs[-1]["_y"] < 20 and not re.match(r"^[⋆*]*\s*\d+\.\d+\s", txt):
                    secs[-1]["title"] += " " + txt          # wrapped heading
                    secs[-1]["_y"] = y
                    continue
                m = re.match(r"^([⋆*]*)\s*(\d+\.\d+)\s+(.*)$", txt)
                if not m:
                    continue
                secs.append(dict(num=m.group(2), title=m.group(3).strip(),
                                 star=len(m.group(1)), page=i + 1, _y=y))
        for s in secs:
            s.pop("_y", None)
            s["title"] = re.sub(r"\s+", " ", s["title"])
        chapters.append(dict(slug=slug, title=title, first=p0, last=p1, sections=secs))
        print("%-12s %2d sections" % (slug, len(secs)))

    with open(os.path.join(ROOT, "toc.json"), "w", encoding="utf-8") as f:
        json.dump(chapters, f, indent=2, ensure_ascii=False)
    print("total sections:", sum(len(c["sections"]) for c in chapters))


if __name__ == "__main__":
    main()
