#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["fonttools==4.60.1", "brotli==1.1.0"]
# ///
"""Rebuild the font subsets in this directory: uv run fonts/build.py

The glyph sets are deliberately small. A character outside them falls back to
the system font, so extend the set here before using a new symbol on the page.
IBM reserves the font name "Plex", so the Plex Mono subset is renamed.
"""
import io
import os
import urllib.request
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

SOURCE = "https://raw.githubusercontent.com/google/fonts/ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9/ofl/"
HERE = Path(__file__).resolve().parent
ASCII = "".join(map(chr, range(0x20, 0x7F)))
# Weight 500 is only used for labels with text-transform: uppercase.
UPPERCASE = "".join(c for c in ASCII if not c.islower())


def build(source, target, text, weights=None, family=None):
    with urllib.request.urlopen(SOURCE + source) as response:
        font = TTFont(io.BytesIO(response.read()), recalcTimestamp=False)
    if weights:
        font = instantiateVariableFont(font, {"wght": weights})
    font["name"].names = [n for n in font["name"].names if n.nameID in (0, 1, 2, 3, 4, 5, 6, 13, 14, 16, 17)]
    options = Options(hinting=False, notdef_outline=False, name_IDs=["*"], layout_features=["kern", "liga"])
    options.drop_tables += ["meta"]
    subsetter = Subsetter(options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    if family:
        for record in font["name"].names:
            if record.nameID in (1, 3, 4, 6, 16):
                record.string = family.replace(" ", "") if record.nameID == 6 else family
    missing = set(map(ord, text)) - set(font.getBestCmap())
    if missing:
        raise SystemExit(f"{source}: no glyph for {sorted(map(chr, missing))}")
    font.flavor = "woff2"
    partial = HERE / (target + ".part")
    font.save(partial)
    os.replace(partial, HERE / target)
    print(f"{target}: {(HERE / target).stat().st_size} bytes")


build("spacegrotesk/SpaceGrotesk%5Bwght%5D.ttf", "space-grotesk-latin.woff2", ASCII + "·×–—‘’“”…→↗−", weights=(400, 600))
build("ibmplexmono/IBMPlexMono-Regular.ttf", "xbgst-mono-latin-400.woff2", ASCII + "·×—→−", family="xbgst Mono")
build("ibmplexmono/IBMPlexMono-Medium.ttf", "xbgst-mono-upper-500.woff2", UPPERCASE + "·×—→−", family="xbgst Mono Medium")
build("ibmplexmono/IBMPlexMono-SemiBold.ttf", "xbgst-mono-latin-600.woff2", ASCII + "·×—→−", family="xbgst Mono SemiBold")
