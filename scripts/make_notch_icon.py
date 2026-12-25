"""Vynoriq Promita icon in the Vynoriq notch style:
tile shape (alpha) and the official V badge come from an existing official icon; only the gradient and the white glyph are ours.
Usage: python make_notch_icon.py <src_icon_1024.png> <out_dir> [option]   option = A|B|C (default: all three + a sheet)"""
import sys, os
from PIL import Image, ImageDraw, ImageFilter

src, outdir = sys.argv[1], sys.argv[2]
only = sys.argv[3] if len(sys.argv) > 3 else None
W, S = 1024, 2
base = Image.open(src).convert('RGBA').resize((W, W), Image.LANCZOS)
alpha = base.split()[3]

COLOURS = {  # top-left -> bottom-right
    'A': [(0.0, (255, 214, 110)), (0.5, (255, 160, 40)), (1.0, (230, 105, 20))],    # amber
    'B': [(0.0, (110, 240, 190)), (0.55, (20, 185, 150)), (1.0, (10, 120, 120))],   # emerald / teal
    'C': [(0.0, (120, 200, 255)), (0.55, (60, 120, 245)), (1.0, (50, 60, 200))],    # sky / indigo
}
DEEP = {'A': (214, 110, 20, 255), 'B': (10, 140, 125, 255), 'C': (55, 80, 220, 255)}

def gradient(stops):
    g = Image.new('RGB', (W, W)); px = g.load()
    for y in range(W):
        for x in range(W):
            t = (x * 0.45 + y * 0.55) / (W - 1)
            for i in range(len(stops) - 1):
                t0, c0 = stops[i]; t1, c1 = stops[i + 1]
                if t <= t1: f = (t - t0) / (t1 - t0); break
            px[x, y] = tuple(int(c0[k] + (c1[k] - c0[k]) * f) for k in range(3))
    return g.convert('RGBA')

WHT = (255, 255, 255, 255)
def s(*v): return [int(c * S) for c in v]

def star(d, cx, cy, r, col):
    k = r * 0.28
    d.polygon([tuple(s(cx, cy - r)), tuple(s(cx + k, cy - k)), tuple(s(cx + r, cy)), tuple(s(cx + k, cy + k)),
               tuple(s(cx, cy + r)), tuple(s(cx - k, cy + k)), tuple(s(cx - r, cy)), tuple(s(cx - k, cy - k))], fill=col)

def glyph_A(d, deep):  # Spark Bubble: chat bubble, prompt lines, AI sparkle
    d.rounded_rectangle(s(150, 220, 740, 600), 70 * S, fill=WHT)
    d.polygon([tuple(s(250, 590)), tuple(s(250, 740)), tuple(s(400, 590))], fill=WHT)
    d.rounded_rectangle(s(230, 310, 560, 346), 18 * S, fill=deep)
    d.rounded_rectangle(s(230, 386, 640, 412), 13 * S, fill=deep[:3] + (130,))
    d.rounded_rectangle(s(230, 452, 500, 478), 13 * S, fill=deep[:3] + (130,))
    star(d, 770, 220, 110, WHT); star(d, 870, 380, 46, (255, 255, 255, 230))

def glyph_B(d, deep):  # Brackets: { } template with cursor
    w = 46
    for side in (-1, 1):
        cx = 470 + side * 250
        pts = [(cx - side * 70, 230), (cx - side * 20, 250), (cx - side * 10, 420), (cx + side * 40, 470),
               (cx - side * 10, 520), (cx - side * 20, 690), (cx - side * 70, 710)]
        d.line([tuple(s(*p)) for p in pts], fill=WHT, width=w * S, joint='curve')
        for p in (pts[0], pts[-1]): d.ellipse(s(p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2), fill=WHT)
    d.rounded_rectangle(s(370, 400, 560, 436), 18 * S, fill=WHT)
    d.rounded_rectangle(s(370, 476, 500, 506), 15 * S, fill=(255, 255, 255, 200))
    d.rounded_rectangle(s(588, 380, 616, 560), 14 * S, fill=WHT)

def glyph_C(d, deep):  # Tuned Prompt: document card + magic wand
    d.rounded_rectangle(s(170, 190, 620, 720), 44 * S, fill=WHT)
    d.rounded_rectangle(s(235, 270, 480, 306), 18 * S, fill=deep)
    for i, w2 in enumerate((330, 280, 310, 200)):
        d.rounded_rectangle(s(235, 350 + i * 72, 235 + w2, 376 + i * 72), 13 * S, fill=deep[:3] + (130,))
    d.line(s(520, 760, 790, 430), fill=(255, 255, 255, 255), width=50 * S)
    d.line(s(520, 760, 790, 430), fill=deep, width=22 * S)
    star(d, 810, 400, 96, WHT); star(d, 700, 240, 44, (255, 255, 255, 230))

GLYPHS = {'A': glyph_A, 'B': glyph_B, 'C': glyph_C}

def make(opt):
    tile = Image.new('RGBA', (W, W), (0, 0, 0, 0)); tile.paste(gradient(COLOURS[opt]), (0, 0), alpha)
    g = Image.new('RGBA', (W * S, W * S), (0, 0, 0, 0)); GLYPHS[opt](ImageDraw.Draw(g), DEEP[opt])
    g = g.resize((W, W), Image.LANCZOS)
    sh = Image.new('RGBA', (W, W), (30, 20, 60, 0)); sh.putalpha(g.split()[3].point(lambda v: int(v * 0.35)))
    tile.alpha_composite(sh.filter(ImageFilter.GaussianBlur(24)), (0, 22))
    clip = Image.new('RGBA', (W, W), (0, 0, 0, 0)); clip.paste(g, (0, 0), alpha)  # glyph never leaves the tile
    tile.alpha_composite(clip)
    # official V badge back from source: ring ends at r=159 around (855,855); soft 4x mask so no source colour leaks
    m = Image.new('L', (W * 4, W * 4), 0); ImageDraw.Draw(m).ellipse([(855 - 159) * 4, (855 - 159) * 4, (855 + 159) * 4, (855 + 159) * 4], fill=255)
    m = m.resize((W, W), Image.LANCZOS)
    tile.paste(base, (0, 0), m)
    return tile

os.makedirs(outdir, exist_ok=True)
opts = [only] if only else ['A', 'B', 'C']
imgs = []
for o in opts:
    t = make(o); imgs.append(t)
    t.save(os.path.join(outdir, f'notch-{o}.png'))
    if only:
        t.save(os.path.join(outdir, 'icon.png'))
        t.save(os.path.join(outdir, 'icon.ico'), sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
if not only:
    sheet = Image.new('RGBA', (3 * 560 + 40, 640), (28, 30, 38, 255)); d = ImageDraw.Draw(sheet)
    for i, t in enumerate(imgs):
        sheet.alpha_composite(t.resize((500, 500), Image.LANCZOS), (40 + i * 560, 30))
        small = t.resize((48, 48), Image.LANCZOS); sheet.alpha_composite(small, (40 + i * 560 + 226, 560))
        d.text((40 + i * 560 + 10, 560), opts[i], fill=(230, 230, 240, 255), font_size=48)
    sheet.convert('RGB').save(os.path.join(outdir, 'notch-icons-ABC.png'))
print('ok', outdir)
