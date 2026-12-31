"""Trims the brand fonts to what the site uses, so the first load stays light.
Run once: python3 tools/build-fonts.py  (needs: pip install fonttools brotli)

Output (src/assets/fonts):
  fraunces-display.woff2   Fraunces at its display cut (opsz 144), weights 300-600
  fraunces-italic.woff2    Italic, only the letters used in the "if" moments
  manrope.woff2            Manrope, weights 400-700
  manrope-rupee.woff2      Just the rupee sign
"""
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
from pathlib import Path

SRC = Path("node_modules/@fontsource-variable")
OUT = Path("src/assets/fonts")
OUT.mkdir(parents=True, exist_ok=True)
LATIN = "".join(chr(c) for c in range(0x20, 0x7F)) + "\u00a0\u00a9\u00b7\u00d7\u2013\u2014\u2018\u2019\u201c\u201d\u2026&"

def build(src, out, text, limits):
    f = TTFont(SRC / src)
    for g in f.getGlyphOrder():  # some source files omit empty glyphs from gvar
        f["gvar"].variations.setdefault(g, []) if hasattr(f["gvar"].variations, "setdefault") else None
    o = subset.Options()
    o.flavor = "woff2"
    o.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "lnum", "tnum", "pnum"]
    s = subset.Subsetter(o)
    s.populate(text=text)
    s.subset(f)
    axes = {a.axisTag for a in f["fvar"].axes}
    f = instancer.instantiateVariableFont(f, {k: v for k, v in limits.items() if k in axes})
    f.flavor = "woff2"
    f.save(OUT / out)
    print(out, (OUT / out).stat().st_size, "bytes", len(f.getBestCmap()), "chars")

display = dict(opsz=144, wght=(300, 600))
build("fraunces/files/fraunces-latin-opsz-normal.woff2", "fraunces-display.woff2", LATIN, display)
build("fraunces/files/fraunces-latin-opsz-italic.woff2", "fraunces-italic.woff2", "if.?", display)
build("manrope/files/manrope-latin-wght-normal.woff2", "manrope.woff2", LATIN, dict(wght=(400, 700)))
build("manrope/files/manrope-latin-ext-wght-normal.woff2", "manrope-rupee.woff2", "\u20b9", dict(wght=(400, 700)))
