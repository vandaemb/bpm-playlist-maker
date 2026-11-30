#!/usr/bin/env python3
"""Maakt public/bg.svg: eigen illustratie van joggers met koptelefoon in een weide bij zonsondergang."""
import random

random.seed(7)
W, H = 1600, 900
SIL = "#05080f"


def jogger(x, ground, s, flip, pose):
    # hoogte ± 75 eenheden; voeten komen op ~y=+30 uit; ground = y van de grond
    P = {
        "a": dict(sh=(7, -34), hd=(10, -45), fa=[(16, -24), (24, -31)], ba=[(-4, -24), (-12, -15)], fl=[(18, 4), (9, 28)], bl=[(-9, 16), (-28, 12)]),
        "b": dict(sh=(7, -34), hd=(10, -45), fa=[(-4, -24), (-12, -16)], ba=[(16, -24), (24, -31)], fl=[(-9, 16), (-26, 14)], bl=[(18, 4), (10, 28)]),
    }[pose]

    def pts(*p):
        return " ".join(f"{a},{b}" for a, b in p)

    sx, sy = P["sh"]
    hx, hy = P["hd"]
    limb = lambda a: f'<polyline points="{pts(P["sh"] if a in ("fa","ba") else (0,0), *P[a])}" stroke-width="6"/>'
    body = (
        f'<g fill="none" stroke="{SIL}" stroke-linecap="round" stroke-linejoin="round">'
        f'<line x1="0" y1="0" x2="{sx}" y2="{sy}" stroke-width="10"/>'
        + limb("fa") + limb("ba") + limb("fl") + limb("bl") + "</g>"
        f'<circle cx="{hx}" cy="{hy}" r="5.6" fill="{SIL}"/>'
        # koptelefoon: oranje band + twee oorkappen
        f'<path d="M{hx-6.2},{hy+1} Q{hx},{hy-13} {hx+6.2},{hy+1}" fill="none" stroke="#ff5a1f" stroke-width="2"/>'
        f'<circle cx="{hx-6}" cy="{hy+1.5}" r="3" fill="#ff5a1f"/><circle cx="{hx+6}" cy="{hy+1.5}" r="3" fill="#ff5a1f"/>'
    )
    sc = f"scale({-s},{s})" if flip else f"scale({s})"
    return f'<g transform="translate({x},{ground - 30 * s}) {sc}">{body}</g>'


def blades(y0, y1, n, hmin, hmax, col):
    out = []
    for _ in range(n):
        x = random.uniform(-20, W + 20)
        y = random.uniform(y0, y1)
        h = random.uniform(hmin, hmax)
        lean = random.uniform(-9, 9)
        out.append(f"M{x:.0f},{y:.0f} q{lean/2:.1f},{-h/2:.0f} {lean:.1f},{-h:.0f} q{2 - lean/2:.1f},{h/2:.0f} {3:.0f},{h:.0f}z")
    return f'<path d="{" ".join(out)}" fill="{col}"/>'


svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16224a"/><stop offset=".45" stop-color="#5a3a6b"/><stop offset=".7" stop-color="#e0603a"/><stop offset="1" stop-color="#f9b35a"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient>
<linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3b63"/><stop offset="1" stop-color="#2c2650"/></linearGradient>
<linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a4c"/><stop offset="1" stop-color="#151b38"/></linearGradient>
<linearGradient id="near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16213a"/><stop offset="1" stop-color="#0a101f"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#sky)"/>
<circle cx="1000" cy="560" r="230" fill="url(#glow)"/>
<circle cx="1000" cy="575" r="62" fill="#ffe7b8"/>
<path d="M0,610 C180,560 340,600 520,575 C720,545 860,610 1060,585 C1260,560 1440,600 1600,570 L1600,900 L0,900Z" fill="url(#far)"/>
<path d="M0,670 C240,625 420,665 640,640 C880,612 1100,672 1320,640 C1460,622 1540,640 1600,632 L1600,900 L0,900Z" fill="url(#mid)"/>
<path d="M0,740 C260,705 520,742 800,722 C1080,702 1340,745 1600,715 L1600,900 L0,900Z" fill="url(#near)"/>
{blades(700, 770, 380, 14, 34, "#0d1428")}
<path d="M520,900 C640,820 760,770 900,742 C1000,722 1080,716 1180,722 L1200,732 C1090,730 1010,740 910,762 C790,792 700,840 650,900Z" fill="#2a2f4a" opacity=".55"/>
{jogger(300, 760, 1.55, False, "a")}
{jogger(380, 772, 1.1, True, "b")}
{jogger(760, 800, 2.0, False, "b")}
{jogger(900, 790, 1.75, False, "a")}
{jogger(1010, 805, 2.2, False, "b")}
{jogger(1340, 770, 1.5, True, "a")}
{jogger(1450, 780, 1.2, True, "b")}
{blades(800, 900, 520, 22, 70, SIL)}
</svg>'''
open("public/bg.svg", "w").write(svg)
print(len(svg), "bytes")
