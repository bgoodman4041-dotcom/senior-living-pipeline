# Outline a typographic Great Captain Group wordmark to SVG paths (no font needed at render time).
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT = sys.argv[1]; OUT = sys.argv[2]; MODE = sys.argv[3] if len(sys.argv) > 3 else "color"
NAVY, GOLD = ("#1E2B45", "#B08D57") if MODE == "color" else ("#FFFFFF", "#C9A86A")

def inst(w):
    f = TTFont(FONT); return instantiateVariableFont(f, {"wght": w})

def run(font, text, size, track):
    gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font["head"].unitsPerEm
    s = size / upm; x = 0; parts = []
    for i, ch in enumerate(text):
        g = cmap[ord(ch)]
        parts.append((g, x)); x += gs[g].width * s + (track * size if i < len(text) - 1 else 0)
    return gs, parts, s, x

def draw(font, text, size, track, x0, base, fill):
    gs, parts, s, w = run(font, text, size, track)
    pen = SVGPathPen(gs)
    for g, x in parts:
        tp = TransformPen(pen, (s, 0, 0, -s, x0 + x, base)); gs[g].draw(tp)
    return f'<path fill="{fill}" d="{pen.getCommands()}"/>', w


bold, reg = inst(700), inst(500)
W = 300
def fit(font, text, size, W):
    # tracking that makes the line exactly W wide
    _, _, s, w0 = run(font, text, size, 0)
    return (W - w0) / (size * (len(text) - 1))
size1 = 62
t2 = fit(bold, "CAPTAIN", size1, W)
# shrink until CAPTAIN tracking is a tasteful 0.08em
while t2 < 0.08: size1 -= 0.25; t2 = fit(bold, "CAPTAIN", size1, W)
t1 = fit(bold, "GREAT", size1, W)
cap = size1 * 0.70; lead = cap * 1.46
p1, _ = draw(bold, "GREAT", size1, t1, 0, cap, NAVY)
pc, _ = draw(bold, "CAPTAIN", size1, t2, 0, cap + lead, NAVY)
size2 = size1 * 0.34
_, _, _, w2 = run(reg, "GROUP", size2, 0.5)
y2 = cap + lead + size2 * 1.9
x2 = (W - w2) / 2
p2, _ = draw(reg, "GROUP", size2, 0.5, x2, y2, NAVY)
ry = y2 - size2 * 0.36; gap = size2 * 0.9; th = max(1.5, size1 * 0.03)
r1 = f'<rect fill="{GOLD}" x="0" y="{ry - th/2:.2f}" width="{x2 - gap:.2f}" height="{th:.2f}"/>'
r2 = f'<rect fill="{GOLD}" x="{x2 + w2 + gap:.2f}" y="{ry - th/2:.2f}" width="{W - (x2 + w2 + gap):.2f}" height="{th:.2f}"/>'
H = y2 + 1
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -3 {W} {H + 3:.1f}" role="img" aria-label="Great Captain Group"><title>Great Captain Group</title>{p1}{pc}{r1}{p2}{r2}</svg>'
open(OUT, "w").write(svg); print(OUT, W, round(H, 1), round(W / H, 2), round(t1,3), round(t2,3))
