"""Cuts the site's two fonts down to the shapes, weights and letters it uses. README.md says how to run this."""
import os

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.varLib.hvar import add_HVAR

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(WEB, "node_modules", "@fontsource-variable")
OUT = os.path.join(WEB, "src", "app", "fonts")
RUPEE = 0x20B9
# plain letters, figures and the punctuation of ordinary text
PLAIN = [*range(0x20, 0x7F), 0xA0, 0xB7, 0xD7, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026]

FRAUNCES = "fraunces/files/fraunces-latin-full-normal.woff2"
FRAUNCES_ITALIC = "fraunces/files/fraunces-latin-full-italic.woff2"
FRAUNCES_MORE = "fraunces/files/fraunces-latin-ext-full-normal.woff2"
MANROPE = "manrope/files/manrope-latin-wght-normal.woff2"
MANROPE_MORE = "manrope/files/manrope-latin-ext-wght-normal.woff2"

LARGE = {"opsz": 144, "SOFT": 60, "WONK": 0, "wght": (300, 400, 400)}  # headlines: light and regular
SMALL = {"opsz": 60, "SOFT": 60, "WONK": 0, "wght": (400, 400, 500)}  # card titles and the name of the site
TEXT = {"wght": (400, 400, 800)}  # everything else


def fixed(name, place):
    """The font with its settings fixed at one place, and only the weights asked for."""
    font = TTFont(os.path.join(SOURCE, name), recalcTimestamp=False)  # the same input always gives the same file
    font = instancer.instantiateVariableFont(font, place)
    changes = font["gvar"].variations
    for glyph in font.getGlyphOrder():
        if glyph not in changes:
            changes[glyph] = []
    return font


def add_rupee(font, name, place):
    """The rupee sign lives in another file of the same family. Without this, the browser fetches that whole file for it."""
    other = fixed(name, place)
    glyph = other.getBestCmap()[RUPEE]
    shape = other["glyf"][glyph]
    if shape.isComposite():
        raise SystemExit("The rupee sign is built from other shapes; it needs to be flattened first.")
    font.setGlyphOrder([*font.getGlyphOrder(), "rupee"])
    font["glyf"].glyphs["rupee"] = shape
    font["glyf"].glyphOrder = font.getGlyphOrder()
    font["hmtx"]["rupee"] = other["hmtx"][glyph]
    font["gvar"].variations["rupee"] = other["gvar"].variations.get(glyph, [])
    for table in font["cmap"].tables:
        if table.isUnicode():
            table.cmap[RUPEE] = "rupee"
    # the table of widths has to know the new sign too
    if "HVAR" in font:
        del font["HVAR"]
    add_HVAR(font)


def cut(name, out, place, letters=None, rupee_from=None):
    font = fixed(name, place)
    if rupee_from:
        add_rupee(font, rupee_from, place)
    options = subset.Options()
    options.flavor = "woff2"
    options.hinting = False
    options.layout_features = ["*"]
    options.notdef_outline = True
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=letters or list(font.getBestCmap()))
    cutter.subset(font)
    path = os.path.join(OUT, out)
    subset.save_font(font, path, options)
    made = TTFont(path).getBestCmap()
    print(f"{out:30} {os.path.getsize(path) / 1024:5.1f} KB  {len(made)} letters, rupee sign: {RUPEE in made}")


cut(FRAUNCES, "fraunces-large.woff2", LARGE, rupee_from=FRAUNCES_MORE)
cut(FRAUNCES_ITALIC, "fraunces-large-italic.woff2", LARGE, letters=PLAIN)
cut(FRAUNCES, "fraunces-small.woff2", SMALL, rupee_from=FRAUNCES_MORE)
cut(MANROPE, "manrope.woff2", TEXT, rupee_from=MANROPE_MORE)
