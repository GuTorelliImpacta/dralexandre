# Gera public/favicon.svg com o monograma "AT" em Fraunces (contornos, sem depender de fonte).
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.varLib.instancer import instantiateVariableFont

font = TTFont('src/assets/fonts/fraunces-latin-wght-normal.woff2')
font = instantiateVariableFont(font, {'wght': 500})
gs = font.getGlyphSet(); cmap = font.getBestCmap()
upm = font['head'].unitsPerEm
x = 0; parts = []; xmin = 1e9; xmax = -1e9; ymin = 1e9; ymax = -1e9
for ch in 'AT':
    g = cmap[ord(ch)]
    pen = SVGPathPen(gs); gs[g].draw(pen)
    bp = BoundsPen(gs); gs[g].draw(bp)
    b = bp.bounds
    parts.append((pen.getCommands(), x))
    xmin = min(xmin, x + b[0]); xmax = max(xmax, x + b[2]); ymin = min(ymin, b[1]); ymax = max(ymax, b[3])
    x += gs[g].width - 40  # kerning ligeiro
w = xmax - xmin; h = ymax - ymin
size = 64; target = 36
s = target / max(w, h)
tx = (size - w * s) / 2 - xmin * s
ty = (size + h * s) / 2 + ymin * s
paths = ''.join(f'<path transform="translate({tx + px * s:.2f} {ty:.2f}) scale({s:.5f} {-s:.5f})" d="{d}"/>' for d, px in parts)
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}"><rect width="{size}" height="{size}" rx="14" fill="#0E2F35"/><g fill="#F3E8D5">{paths}</g><rect x="14" y="51" width="36" height="1.6" rx=".8" fill="#C6A15B"/></svg>'
open('public/favicon.svg', 'w').write(svg)
print(len(svg), 'bytes')
