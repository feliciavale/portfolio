"""Rose-vine ornaments (line-engraved roses, thorny stems, curling tendrils), drawn in code.
Symbols fill/stroke with currentColor; inner detail lines use var(--fl-bg) so they read as
'cut' lines on whatever ground the ornament sits on."""
import math, random

# Regenerate the ornaments with:  python scripts/gen_floral.py

BG = "var(--fl-bg,#f4ecdf)"

def f(v): return f"{v:.1f}"
def P(p): return f"{p[0]:.1f},{p[1]:.1f}"

def cubic(p0, p1, p2, p3, t):
    u = 1 - t
    return (u**3*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t**3*p3[0],
            u**3*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t**3*p3[1])

def tangent(seg, t, h=1e-3):
    a = cubic(*seg, max(0, t-h)); b = cubic(*seg, min(1, t+h))
    return math.atan2(b[1]-a[1], b[0]-a[0])

def seg_d(seg):
    p0, p1, p2, p3 = seg
    return f"M{P(p0)} C{P(p1)} {P(p2)} {P(p3)}"

def stem(seg, w=1.5):
    return f'<path d="{seg_d(seg)}" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round"/>'

def spiral(cx, cy, r, turns=1.4, a0=0.0, cw=True, w=1.3):
    pts = []
    n = 60
    for i in range(n+1):
        t = i/n
        a = a0 + (1 if cw else -1) * t * turns * 2*math.pi
        rr = r * (1 - 0.82*t)
        pts.append((cx + rr*math.cos(a), cy + rr*math.sin(a)))
    return f'<path d="M{" L".join(P(p) for p in pts)}" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round"/>'

def curl_end(x, y, ang, r=6, cw=True, w=1.2):
    """A tendril that leaves (x,y) heading `ang` and rolls into a spiral."""
    side = 1 if cw else -1
    cx = x + r*math.cos(ang + side*math.pi/2)
    cy = y + r*math.sin(ang + side*math.pi/2)
    a0 = math.atan2(y-cy, x-cx)
    return spiral(cx, cy, r, 1.35, a0, cw, w)

def leaf(x, y, ang, L=11, W=4.6):
    tip = (x + L*math.cos(ang), y + L*math.sin(ang))
    nx, ny = -math.sin(ang), math.cos(ang)
    m1 = (x + .5*L*math.cos(ang) + W*nx, y + .5*L*math.sin(ang) + W*ny)
    m2 = (x + .5*L*math.cos(ang) - W*nx, y + .5*L*math.sin(ang) - W*ny)
    vein_end = (x + .8*L*math.cos(ang), y + .8*L*math.sin(ang))
    return (f'<path d="M{P((x,y))} Q{P(m1)} {P(tip)} Q{P(m2)} {P((x,y))}Z" fill="currentColor"/>'
            f'<path d="M{P((x,y))} L{P(vein_end)}" stroke="{BG}" stroke-width=".55" stroke-linecap="round"/>')

def thorn(x, y, ang, s=2.2):
    b1 = (x + s*.45*math.cos(ang+math.pi/2), y + s*.45*math.sin(ang+math.pi/2))
    tip = (x + s*math.cos(ang - 0.5), y + s*math.sin(ang - 0.5))
    return f'<path d="M{P((x,y))} L{P(tip)} L{P(b1)}Z" fill="currentColor"/>'

def rose(cx, cy, r, rot=0):
    out = []
    # outer petals
    for k in range(6):
        a = math.radians(rot + k*60)
        out.append(f'<circle cx="{f(cx + r*.42*math.cos(a))}" cy="{f(cy + r*.42*math.sin(a))}" r="{f(r*.6)}"/>')
    out.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r*.7)}"/>')
    g = f'<g fill="currentColor">{"".join(out)}</g>'
    # cut lines: a cupped spiral heart + petal edges
    lines = []
    sp = []
    for i in range(48):
        t = i/47
        a = math.radians(rot) + t*2.2*2*math.pi
        rr = r*(0.08 + 0.55*t)
        sp.append((cx + rr*math.cos(a), cy + rr*math.sin(a)*0.92))
    lines.append(f'<path d="M{" L".join(P(p) for p in sp)}" fill="none" stroke="{BG}" stroke-width="{f(max(.5, r*.075))}" stroke-linecap="round"/>')
    for k in range(5):
        a = math.radians(rot + 20 + k*72)
        a1, a2 = a - .5, a + .5
        rr = r*.86
        p1 = (cx + rr*math.cos(a1), cy + rr*math.sin(a1)); p2 = (cx + rr*math.cos(a2), cy + rr*math.sin(a2))
        lines.append(f'<path d="M{P(p1)} Q{P((cx + r*1.02*math.cos(a), cy + r*1.02*math.sin(a)))} {P(p2)}" fill="none" stroke="{BG}" stroke-width="{f(max(.45, r*.06))}"/>')
    return g + "".join(lines)

def bud(x, y, ang, s=5):
    tip = (x + s*1.5*math.cos(ang), y + s*1.5*math.sin(ang))
    nx, ny = -math.sin(ang), math.cos(ang)
    c1 = (x + s*.9*math.cos(ang) + s*.7*nx, y + s*.9*math.sin(ang) + s*.7*ny)
    c2 = (x + s*.9*math.cos(ang) - s*.7*nx, y + s*.9*math.sin(ang) - s*.7*ny)
    return (f'<path d="M{P((x,y))} Q{P(c1)} {P(tip)} Q{P(c2)} {P((x,y))}Z" fill="currentColor"/>'
            + leaf(x, y, ang + .9, s*1.1, s*.35) + leaf(x, y, ang - .9, s*1.1, s*.35))

def vine(seg, *, w=1.5, leaves=6, leaf_len=11, thorns=5, side0=1, roses=(), buds=(), curls=(), seed=1, leaf_from=0.08, leaf_to=0.95):
    """Draw a stem along a cubic segment, dressed with leaves, thorns, roses, buds and tendrils.
    roses: [(t, r, offset_side, dist)], buds: [(t, side)], curls: [(t, side, r)]"""
    rnd = random.Random(seed)
    out = [stem(seg, w)]
    for i in range(leaves):
        t = leaf_from + (leaf_to - leaf_from) * (i + .5) / leaves
        x, y = cubic(*seg, t); a = tangent(seg, t)
        s = side0 if i % 2 == 0 else -side0
        la = a + s*(0.75 + rnd.uniform(-.15, .15))
        L = leaf_len * rnd.uniform(.8, 1.1)
        # short petiole then the leaf
        px, py = x + 2*math.cos(la), y + 2*math.sin(la)
        out.append(f'<path d="M{P((x,y))} L{P((px,py))}" stroke="currentColor" stroke-width=".9"/>')
        out.append(leaf(px, py, la, L, L*.42))
    for i in range(thorns):
        t = (i + .3) / thorns
        x, y = cubic(*seg, t); a = tangent(seg, t)
        s = 1 if i % 2 else -1
        out.append(thorn(x, y, a + s*math.pi/2 * .9 - .4*s, 2.3))
    for (t, side, r) in curls:
        x, y = cubic(*seg, t); a = tangent(seg, t)
        b = a + side*0.9
        ex, ey = x + 10*math.cos(b), y + 10*math.sin(b)
        out.append(f'<path d="M{P((x,y))} Q{P((x + 6*math.cos(a+side*.4), y + 6*math.sin(a+side*.4)))} {P((ex,ey))}" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>')
        out.append(curl_end(ex, ey, b, r, side > 0, 1))
    for (t, side) in buds:
        x, y = cubic(*seg, t); a = tangent(seg, t)
        b = a + side*0.8
        ex, ey = x + 7*math.cos(b), y + 7*math.sin(b)
        out.append(f'<path d="M{P((x,y))} L{P((ex,ey))}" stroke="currentColor" stroke-width="1"/>')
        out.append(bud(ex, ey, b, 4.2))
    for (t, r, side, dist) in roses:
        x, y = cubic(*seg, t); a = tangent(seg, t)
        b = a + side*1.1
        cx, cy = x + dist*math.cos(b), y + dist*math.sin(b)
        if dist > 0:
            out.append(f'<path d="M{P((x,y))} L{P((cx,cy))}" stroke="currentColor" stroke-width="1.1"/>')
            out.append(leaf(cx - r*.6*math.cos(b) , cy - r*.6*math.sin(b), b + 2.2*side, r*1.2, r*.45))
        out.append(rose(cx, cy, r, rnd.uniform(0, 60)))
    return "".join(out)

# ───────────── symbols ─────────────

def corner():
    # a spray growing from the top-left corner along both edges (img: corner spray)
    top = ((16, 22), (90, 4), (170, 30), (292, 12))
    top2 = ((40, 30), (80, 56), (120, 40), (150, 62))   # a lower branch
    top3 = ((150, 24), (170, 50), (200, 44), (214, 66))   # hanging branch
    top4 = ((230, 18), (250, 34), (262, 30), (272, 44))
    body = (vine(top, leaves=18, leaf_len=13, thorns=10, roses=[(.3, 8, -1, 9), (.52, 9, 1, 10), (.78, 7, -1, 8)],
                 buds=[(.42, 1), (.64, -1), (.93, -1)], curls=[(.22, 1, 5), (.58, -1, 5), (.72, 1, 4.5), (.88, 1, 4)], seed=3)
            + vine(top2, leaves=7, leaf_len=11, thorns=3, roses=[(.98, 8, 1, 0)], curls=[(.5, -1, 4)], buds=[(.3, 1)], seed=5)
            + vine(top3, leaves=5, leaf_len=10, thorns=2, roses=[(1, 6.5, 1, 0)], curls=[(.45, 1, 4)], seed=6)
            + vine(top4, leaves=4, leaf_len=9, thorns=2, buds=[(1, 1)], curls=[(.5, -1, 3.5)], seed=7))
    mirrored = f'<g transform="matrix(0 1 1 0 0 0)">{body}</g>'
    cluster = rose(30, 30, 15, 10) + rose(56, 22, 10, 30) + rose(22, 56, 10, 50) + leaf(46, 44, .8, 16, 6) + bud(64, 40, .6, 5) + bud(40, 64, 1.0, 5)
    return f'<symbol id="fl-corner" viewBox="0 0 300 300" overflow="visible"><g fill="currentColor">{body}{mirrored}{cluster}</g></symbol>'

def wreath():
    # circular wreath of thorny vines with little roses at the quarters
    R = 104
    k = 0.5523 * R
    left_top = ((0, -R), (-k, -R), (-R, -k), (-R, 0))
    left_bot = ((-R, 0), (-R, k), (-k, R), (0, R))
    half = (vine(left_top, leaves=11, leaf_len=12, thorns=4, side0=-1, curls=[(.35, -1, 5), (.75, 1, 4)], buds=[(.55, -1)], seed=11)
            + vine(left_bot, leaves=11, leaf_len=12, thorns=4, side0=-1, curls=[(.3, 1, 4), (.7, -1, 5)], buds=[(.5, -1)], seed=12)
            + rose(-R, 0, 9, 15) + rose(-R*.72, -R*.72, 6, 40) + rose(-R*.72, R*.72, 6, 20))
    heart = (f'<path d="M0,{-R} C-10,{-R-16} -22,{-R-4} -12,{-R+6}" fill="none" stroke="currentColor" stroke-width="1.3"/>'
             f'<path d="M0,{R} C-8,{R+12} -20,{R+2} -11,{R-6}" fill="none" stroke="currentColor" stroke-width="1.3"/>')
    full = half + heart
    return (f'<symbol id="fl-wreath" viewBox="-140 -140 280 280" overflow="visible"><g fill="currentColor">'
            f'{full}<g transform="scale(-1,1)">{full}</g>{bud(0, -R-14, -math.pi/2, 4.5)}</g></symbol>')

def sprig():
    right = ((10, 0), (50, -14), (90, 14), (138, -2))
    v = vine(right, leaves=10, leaf_len=10, thorns=4, roses=[(.62, 6, -1, 7)], buds=[(.35, 1), (.8, -1)], curls=[(.2, -1, 4), (.88, 1, 4)], seed=21)
    end = curl_end(138, -2, -0.3, 6, False, 1.3)
    half = v + end
    return (f'<symbol id="fl-sprig" viewBox="-160 -34 320 68" overflow="visible"><g fill="currentColor">'
            f'{half}<g transform="scale(-1,1)">{half}</g>{rose(0, 0, 12, 0)}{leaf(-6, 9, 2.3, 12, 4.5)}{leaf(6, 9, .85, 12, 4.5)}</g></symbol>')

def rose_sym():
    return f'<symbol id="fl-rose" viewBox="-20 -20 40 40"><g fill="currentColor">{rose(0, 0, 15, 0)}</g></symbol>'

def bloom():
    # a single stem with a rose, buds and leaves — for small spots and the Leafy specimen
    seg = ((0, 120), (6, 80), (-10, 40), (4, 0))
    body = vine(seg, leaves=10, leaf_len=16, thorns=6, buds=[(.45, 1)], curls=[(.25, -1, 6), (.7, 1, 5)], seed=31)
    branch = ((-2, 70), (-24, 56), (-30, 34), (-26, 18))
    body += vine(branch, leaves=3, leaf_len=12, thorns=2, roses=[(1, 8, 1, 0)], seed=32)
    return f'<symbol id="fl-bloom" viewBox="-50 -22 100 150" overflow="visible"><g fill="currentColor">{body}{rose(4, 0, 15, 20)}</g></symbol>'

def pattern_tile(id_, size=150):
    # scattered sprigs, like printed rose-vine paper
    def small(x, y, rot, seed):
        seg = ((0, 0), (14, -10), (28, 8), (44, -2))
        inner = vine(seg, leaves=4, leaf_len=7, thorns=2, roses=[(1, 5.5, 1, 0)], curls=[(.4, -1, 3)], seed=seed, w=1)
        return f'<g transform="translate({x},{y}) rotate({rot})">{inner}{rose(0, 0, 4.5, 10)}</g>'
    content = (small(14, 30, 20, 1) + small(92, 18, 150, 2) + small(40, 102, -40, 3) + small(110, 92, 70, 4)
               + small(70, 60, 200, 5) + small(-6, 140, -10, 6) + small(150, 70, 110, 7))
    return (f'<pattern id="{id_}" width="{size}" height="{size}" patternUnits="userSpaceOnUse">'
            f'<g fill="currentColor" style="color:var(--pat-fg,#8f5d5a);--fl-bg:var(--pat-bg,#f4ecdf)">{content}</g></pattern>')

# ───────── calligraphic flourishes (for the prologue frame) ─────────

def swash(pts, wmax, taper=(0.15, 0.85)):
    """Filled calligraphic stroke along a polyline with a swelling width."""
    n = len(pts)
    L, R = [], []
    for i, p in enumerate(pts):
        t = i/(n-1)
        a = math.atan2(pts[min(n-1, i+1)][1]-pts[max(0, i-1)][1], pts[min(n-1, i+1)][0]-pts[max(0, i-1)][0])
        w = wmax * math.sin(math.pi * t) ** 0.9 + 0.35
        nx, ny = -math.sin(a), math.cos(a)
        L.append((p[0] + nx*w/2, p[1] + ny*w/2)); R.append((p[0] - nx*w/2, p[1] - ny*w/2))
    return f'<path d="M{" L".join(P(p) for p in L)} L{" L".join(P(p) for p in R[::-1])}Z"/>'

def bez_pts(seg, n=50):
    return [cubic(*seg, i/n) for i in range(n+1)]

def spiral_pts(cx, cy, r, a0, turns, cw=True, n=50):
    s = 1 if cw else -1
    return [(cx + r*(1-.8*i/n)*math.cos(a0 + s*i/n*turns*2*math.pi), cy + r*(1-.8*i/n)*math.sin(a0 + s*i/n*turns*2*math.pi)) for i in range(n+1)]

def flourish_corner():
    """Top-left corner flourish: a sweeping C-scroll with spiral ends and a teardrop."""
    parts = []
    # big scroll along the top
    s1 = bez_pts(((40, 70), (10, 40), (40, 8), (90, 18))) + bez_pts(((90, 18), (140, 28), (170, 10), (210, 22)))[1:]
    parts.append(swash(s1, 7))
    parts.append(swash(spiral_pts(52, 52, 18, math.pi*1.1, 1.1, False), 5))
    # down the side
    s2 = bez_pts(((70, 40), (40, 70), (8, 40), (18, 90))) + bez_pts(((18, 90), (28, 140), (10, 170), (22, 210)))[1:]
    parts.append(swash(s2, 6))
    # inner hairline scroll
    parts.append(f'<path d="M60,60 C100,40 120,70 150,48 C170,34 190,46 200,40" fill="none" stroke="currentColor" stroke-width="1.1"/>')
    parts.append(f'<path d="M60,60 C40,100 70,120 48,150 C34,170 46,190 40,200" fill="none" stroke="currentColor" stroke-width="1.1"/>')
    parts.append(swash(spiral_pts(205, 30, 9, math.pi, 1.2, True), 3.4))
    parts.append(swash(spiral_pts(30, 205, 9, -math.pi/2, 1.2, False), 3.4))
    parts.append('<path d="M74,74 C82,64 92,66 94,74 C96,84 84,90 74,74Z"/>')
    return f'<symbol id="fx-corner" viewBox="0 0 230 230" overflow="visible"><g fill="currentColor">{"".join(parts)}</g></symbol>'

def flourish_head():
    """Headpiece: mirrored scrolls rising from a centre, entwined with small rose sprigs."""
    half = []
    s = bez_pts(((0, 70), (10, 40), (40, 30), (60, 46))) + bez_pts(((60, 46), (78, 60), (92, 40), (80, 26)))[1:]
    half.append(swash(s, 4.5))
    half.append(swash(spiral_pts(76, 32, 8, 0.3, 1.1, False), 3))
    s2 = bez_pts(((4, 70), (40, 80), (90, 66), (130, 78)))
    half.append(swash(s2, 3))
    half.append(swash(spiral_pts(132, 70, 8, math.pi*.5, 1.2, False), 2.6))
    half.append(f'<path d="M24,48 C30,20 58,8 70,0" fill="none" stroke="currentColor" stroke-width="1.1"/>')
    half.append(curl_end(70, 0, -.6, 5, True, 1.1))
    sprig_seg = ((14, 60), (30, 30), (44, 20), (54, 6))
    half.append(vine(sprig_seg, leaves=5, leaf_len=9, thorns=2, roses=[(.55, 5, 1, 6)], seed=41, w=1.1))
    h = "".join(half)
    return (f'<symbol id="fx-head" viewBox="-150 -10 300 100" overflow="visible"><g fill="currentColor">'
            f'{h}<g transform="scale(-1,1)">{h}</g>{rose(0, 62, 8, 0)}</g></symbol>')

def flourish_foot():
    """Footpiece: a long swag with curls, centred on a small heart-leaf."""
    half = []
    s = bez_pts(((0, 10), (40, -10), (90, -6), (130, 12))) + bez_pts(((130, 12), (160, 24), (190, 20), (210, 6)))[1:]
    half.append(swash(s, 3.6))
    half.append(swash(spiral_pts(212, 0, 9, math.pi*.6, 1.2, True), 3))
    h = "".join(half)
    heart = '<path d="M0,30 C-12,20 -10,8 0,14 C10,8 12,20 0,30Z"/><path d="M0,14 L0,26" stroke="var(--fl-bg,#f4ecdf)" stroke-width=".8"/>'
    return (f'<symbol id="fx-foot" viewBox="-240 -20 480 60" overflow="visible"><g fill="currentColor">'
            f'{h}<g transform="scale(-1,1)">{h}</g>{heart}</g></symbol>')

def sprite():
    defs = '<defs>' + pattern_tile("fl-pattern") + '</defs>'
    return ('<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true">'
            + defs + corner() + wreath() + sprig() + rose_sym() + bloom()
            + flourish_corner() + flourish_head() + flourish_foot() + '</svg>')

if __name__ == "__main__":
    import os
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "components", "sprite-markup.ts")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("// Rose-vine ornaments and calligraphic flourishes, drawn in code (scripts/gen_floral.py).\n"
                 "// Inlined so <use href> works everywhere.\nexport const spriteMarkup = " + repr(sprite()).replace("\\'", "'") + ";\n")
    print("wrote", out)
