#!/usr/bin/env python3
"""Builds the Vector Space Lab site: pages, static posters and essay covers. Run: python3 build.py"""
import hashlib, math, pathlib, sys

ROOT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).parent
(ROOT / 'assets' / 'covers').mkdir(parents=True, exist_ok=True)
(ROOT / 'writing').mkdir(parents=True, exist_ok=True)

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400'
         '&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap" rel="stylesheet">')

GLYPH = ('<svg viewBox="0 0 24 24" aria-hidden="true"><g class="ring" fill="none" stroke-width="1" stroke-linecap="round">'
         '<path d="M22 9.5V14.5"/><path d="M19.95 18.19L18.19 19.95"/><path d="M14.5 22H9.5"/><path d="M5.81 19.95L4.05 18.19"/>'
         '<path d="M2 14.5V9.5"/><path d="M4.05 5.81L5.81 4.05"/><path d="M9.5 2H14.5"/><path d="M18.19 4.05L19.95 5.81"/></g>'
         '<circle class="core" cx="12" cy="12" r="3.2"/></svg>')

def ver(name):
    """Short content hash, so a changed file gets a new URL and browsers do not keep the old one."""
    return hashlib.sha1((ROOT / 'assets' / name).read_bytes()).hexdigest()[:8]


ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'

PUBLISHED = {'nobody-is-training-ai-to-run-a-company': '15 December 2026',
             'the-first-ai-run-companies-will-sell-to-governments': '16 December 2026',
             'bureaucracy-is-the-first-job-ai-takes-over-and-it-is-never-finished': '16 December 2026',
             'an-ai-that-says-no-is-telling-you-who-to-become': '16 December 2026',
             'ai-agents-dont-know-how-to-wait': '17 December 2026',
             'ai-can-break-the-master-apprentice-system': '17 December 2026',
             'even-a-perfect-robot-would-have-to-ask-which-key-fits': '18 December 2026'}
PUBDATE = {'nobody-is-training-ai-to-run-a-company': 'Tue, 15 Dec 2026 09:00:00 +0900',
           'the-first-ai-run-companies-will-sell-to-governments': 'Wed, 16 Dec 2026 09:00:00 +0900',
           'bureaucracy-is-the-first-job-ai-takes-over-and-it-is-never-finished': 'Wed, 16 Dec 2026 23:00:00 +0900',
           'an-ai-that-says-no-is-telling-you-who-to-become': 'Wed, 16 Dec 2026 23:55:00 +0900',
           'ai-agents-dont-know-how-to-wait': 'Thu, 17 Dec 2026 13:00:00 +0900',
           'ai-can-break-the-master-apprentice-system': 'Thu, 17 Dec 2026 23:00:00 +0900',
           'even-a-perfect-robot-would-have-to-ask-which-key-fits': 'Fri, 18 Dec 2026 01:45:00 +0900'}

ESSAYS = [
    ('nobody-is-training-ai-to-run-a-company', 'Nobody has trained an AI to run a company', True),
    ('the-first-ai-run-companies-will-sell-to-governments', 'The first AI-run companies will sell to governments', True),
    ('bureaucracy-is-the-first-job-ai-takes-over-and-it-is-never-finished', 'Bureaucracy is the first job AI takes over, and it is never finished', True),
    ('an-ai-that-says-no-is-telling-you-who-to-become', 'An AI that says no is telling you who to become', True),
    ('ai-agents-dont-know-how-to-wait', "AI agents don’t know how to wait", True),
    ('ai-can-break-the-master-apprentice-system', 'AI can break the master-apprentice system', True),
    ('even-a-perfect-robot-would-have-to-ask-which-key-fits', 'Even a perfect robot would have to ask which key fits', True),
    (None, "Language models don’t know what anything costs", False),
    (None, 'AI has memory but no institutional memory', False),
    (None, 'The training data for AI that runs companies is inside companies', False),
]

# The six duties around the task, at the same screen angles the live picture uses.
DUTIES = [('ordering', -158), ('scheduling', -100), ('hiring', -38), ('paying', 18),
          ('answering the phone', 92), ('keeping its word', 152)]
SQUISH = 0.72


# ---------- small maths ----------
def fnv1a(s):
    h = 0x811c9dc5
    for b in s.encode():
        h = ((h ^ b) * 0x01000193) & 0xffffffff
    return h


def mulberry32(seed):
    a = seed & 0xffffffff

    def rnd():
        nonlocal a
        a = (a + 0x6D2B79F5) & 0xffffffff
        t = a
        t = ((t ^ (t >> 15)) * (t | 1)) & 0xffffffff
        t ^= (t + (((t ^ (t >> 7)) * (t | 61)) & 0xffffffff)) & 0xffffffff
        return ((t ^ (t >> 14)) & 0xffffffff) / 4294967296
    return rnd


def gauss(rnd):
    u = max(rnd(), 1e-6)
    return math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * rnd())


def cluster_centres():
    return [(math.cos(math.radians(a)), SQUISH * math.sin(math.radians(a))) for _, a in DUTIES]  # screen convention, y down


def company_field(x, y, sink=0.35, att=0.8):
    """The settled company field in screen units (y down): a weak sink at the task, six swirling attractors."""
    fx = fy = 0.0
    anchors = [(0.0, 0.0, sink, 0.0)] + [(cx, cy, att, (35 if i % 2 == 0 else -35)) for i, (cx, cy) in enumerate(cluster_centres())]
    for cx, cy, s, ph in anchors:
        dx, dy = cx - x, cy - y
        q = dx * dx + dy * dy + 0.12 ** 2
        c, sn = math.cos(math.radians(ph)), math.sin(math.radians(ph))
        fx += s * (c * dx - sn * dy) / q
        fy += s * (sn * dx + c * dy) / q
    return fx, fy


def arrow(x, y, dx, dy, L):
    n = math.hypot(dx, dy) or 1
    ux, uy = dx / n, dy / n
    x0, y0, x1, y1 = x - ux * L / 2, y - uy * L / 2, x + ux * L / 2, y + uy * L / 2
    h = 4
    a = math.radians(35)
    lx = x1 - h * (ux * math.cos(a) - uy * math.sin(a))
    ly = y1 - h * (ux * math.sin(a) + uy * math.cos(a))
    rx = x1 - h * (ux * math.cos(-a) - uy * math.sin(-a))
    ry = y1 - h * (ux * math.sin(-a) + uy * math.cos(-a))
    return f'M{x0:.1f} {y0:.1f}L{x1:.1f} {y1:.1f}M{lx:.1f} {ly:.1f}L{x1:.1f} {y1:.1f}L{rx:.1f} {ry:.1f}'


# ---------- posters (what the page shows without the live picture) ----------
def company_poster(cls, core_word, labels):
    S, C, U = 600, 300, 150
    rnd = mulberry32(7)
    q = []
    sp = S / 18
    for i in range(18):
        for j in range(18):
            x, y = (i + 0.5) * sp, (j + 0.5) * sp
            fx, fy = company_field((x - C) / U, (y - C) / U)
            m = math.hypot(fx, fy)
            L = 0.6 * sp * max(0.25, min(1, 0.25 + 0.75 * math.log(1 + m / 0.5) / math.log(9)))
            q.append(arrow(x, y, fx, fy, L))
    dots = []
    for cx, cy in cluster_centres():
        for _ in range(64):
            dots.append(f'<circle cx="{C + (cx + 0.15 * gauss(rnd)) * U:.1f}" cy="{C + (cy + 0.15 * gauss(rnd)) * U:.1f}" r="1.5"/>')
    for _ in range(140):
        a = rnd() * 2 * math.pi
        r = 1 + 0.1 * gauss(rnd)
        dots.append(f'<circle cx="{C + math.cos(a) * r * U:.1f}" cy="{C + SQUISH * math.sin(a) * r * U:.1f}" r="1"/>')
    txt = ''
    if labels:
        for (word, ang), (cx, cy) in zip(DUTIES, cluster_centres()):
            c = math.cos(math.radians(ang))
            x, y = C + cx * U, C + cy * U
            if c < -0.3:
                txt += f'<text x="{x - 34:.0f}" y="{y + 5:.0f}" text-anchor="end">{word}</text>'
            elif c > 0.3:
                txt += f'<text x="{x + 34:.0f}" y="{y + 5:.0f}">{word}</text>'
            else:
                txt += f'<text x="{x:.0f}" y="{y + (44 if cy > 0 else -32):.0f}" text-anchor="middle">{word}</text>'
    core = (f'<circle class="a" cx="{C}" cy="{C}" r="7"/><circle class="a halo" cx="{C}" cy="{C}" r="20"/>'
            + (f'<text class="cw" x="{C}" y="{C + 30}" text-anchor="middle">{core_word}</text>' if core_word else ''))
    return (f'<svg class="poster {cls}" viewBox="0 0 {S} {S}" aria-hidden="true" focusable="false">'
            f'<path class="q" d="{"".join(q)}"/><g class="d">{"".join(dots)}</g>{core}{txt}</svg>')


def hero_tags():
    """Hero labels with build-time positions, so they read without scripts."""
    S, C, U = 600, 300, 150
    out = ['<span class="tag core" data-core style="left:50%;top:55%">the task</span>']
    for (word, ang), (cx, cy) in zip(DUTIES, cluster_centres()):
        c = math.cos(math.radians(ang))
        side = 'l' if c < -0.3 else ('r' if c > 0.3 else ('b' if cy > 0 else 't'))
        x, y = (C + cx * U) / S * 100, (C + cy * U) / S * 100
        out.append(f'<span class="tag s-{side}" data-a="{ang}" style="left:{x:.2f}%;top:{y:.2f}%;--x:{x:.2f}%">{word}</span>')
    return '\n'.join(out)


def uni_svg():
    N, ux, uy, rx, ry = 38, 382, 158, 150, 118
    pts = []
    for i in range(N):
        r = math.sqrt((i + 0.5) / N)
        a = i * 2.39996
        j = math.sin(i * 12.9898) * 0.06
        pts.append((ux + math.cos(a) * (r + j) * rx, uy + math.sin(a) * (r + j) * ry, 2.6 + ((i * 7) % 5) * 0.45))
    seen, edges = set(), []
    for i, p in enumerate(pts):
        near = sorted(((math.hypot(p[0] - q[0], p[1] - q[1]), k) for k, q in enumerate(pts) if k != i))[:3]
        for d, k in near:
            key = (min(i, k), max(i, k))
            if key not in seen:
                seen.add(key)
                edges.append((i, k, d))
    delay = lambda p: round(math.hypot(p[0] - ux, p[1] - uy) * 5)
    lines = ''.join(f'<line x1="{pts[a][0]:.1f}" y1="{pts[a][1]:.1f}" x2="{pts[b][0]:.1f}" y2="{pts[b][1]:.1f}" '
                    f'style="--l:{d:.1f};--d:{300 + min(delay(pts[a]), delay(pts[b]))}ms"/>' for a, b, d in edges)
    nodes = ''.join(f'<circle class="n{" one" if i == 0 else ""}" cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="{5 if i == 0 else p[2]:.1f}" '
                    f'style="--d:{delay(p)}ms"/>' for i, p in enumerate(pts))
    return ('<svg id="uni" class="uni" viewBox="0 0 560 360" role="img" '
            'aria-label="One dot labelled a PhD beside a dense network of connected dots labelled a university">'
            '<circle class="halo" cx="78" cy="158" r="22"/><circle class="halo" cx="78" cy="158" r="40" style="opacity:.18"/>'
            '<circle class="n one" cx="78" cy="158" r="7" style="--d:0ms"/>'
            '<text x="78" y="322" text-anchor="middle">a PhD</text>' + lines + nodes +
            f'<text x="{ux}" y="322" text-anchor="middle">a university</text></svg>')


def mini_svg():
    dots = ''.join(f'<circle class="k" style="--k:{i}" cx="{60 + 40 * math.cos(math.radians(a)):.1f}" '
                   f'cy="{60 + 40 * math.sin(math.radians(a)):.1f}" r="3.5"/>' for i, (_, a) in enumerate(DUTIES))
    return f'<svg class="mini" viewBox="0 0 120 120" aria-hidden="true" focusable="false">{dots}<circle class="c" cx="60" cy="60" r="5"/></svg>'


# ---------- covers: a phase portrait seeded by the essay ----------
def cover_svg(key, soon=False):
    rnd = mulberry32(fnv1a(key))
    W, H = 1.6, 1.0
    rot = rnd() * 2 * math.pi
    bg = (0.14 * math.cos(rot), 0.14 * math.sin(rot))
    kinds = ['sink', 'spiral', 'saddle', 'center', 'cycle', 'spiral', 'source']
    crit = []
    for _ in range(1 + int(rnd() * 3)):
        crit.append(dict(kind=kinds[int(rnd() * len(kinds))], x=0.2 * W + rnd() * 0.6 * W, y=0.2 + rnd() * 0.6,
                         sw=math.radians(50 + rnd() * 30) * (1 if rnd() < 0.5 else -1), r0=0.18 + rnd() * 0.12,
                         ang=rnd() * math.pi))

    def F(x, y):
        fx, fy = bg
        for c in crit:
            dx, dy = x - c['x'], y - c['y']
            w = math.exp(-(dx * dx + dy * dy) / 0.12)
            k = c['kind']
            if k == 'sink':
                vx, vy = -dx, -dy
            elif k == 'source':
                vx, vy = dx, dy
            elif k == 'spiral':
                s, cs = math.sin(c['sw']), math.cos(c['sw'])
                vx, vy = -(cs * dx - s * dy), -(s * dx + cs * dy)
            elif k == 'saddle':
                ca, sa = math.cos(c['ang']), math.sin(c['ang'])
                u, v = ca * dx + sa * dy, -sa * dx + ca * dy
                u, v = u, -v
                vx, vy = ca * u - sa * v, sa * u + ca * v
            elif k == 'center':
                vx, vy = -dy, dx
            else:
                r = math.hypot(dx, dy) or 1e-6
                vx = (c['r0'] - r) * dx / r * 2 - dy / r * 0.6
                vy = (c['r0'] - r) * dy / r * 2 + dx / r * 0.6
            fx += w * vx * 1.6
            fy += w * vy * 1.6
        return fx, fy

    cell = 0.024
    grid = {}

    def near(x, y, d, line):
        gx, gy = int(x / cell), int(y / cell)
        for i in (-1, 0, 1):
            for j in (-1, 0, 1):
                for (px, py, ln) in grid.get((gx + i, gy + j), ()):
                    if ln != line and (px - x) ** 2 + (py - y) ** 2 < d * d:
                        return True
        return False

    sinks = [(c['x'], c['y']) for c in crit if c['kind'] in ('sink', 'spiral')]
    seeds = [((i + 0.5 + (rnd() - 0.5) * 0.6) / 14 * W, (j + 0.5 + (rnd() - 0.5) * 0.6) / 9) for i in range(14) for j in range(9)]
    seeds += [(rnd() * W, rnd()) for _ in range(40)]
    lines = []
    for n, (sx, sy) in enumerate(seeds):
        if near(sx, sy, cell, -1):
            continue
        halves = []
        for sign in (1, -1):
            x, y, pts = sx, sy, []
            for _ in range(140):
                fx, fy = F(x, y)
                m = math.hypot(fx, fy)
                if m < 0.02:
                    break
                mx, my = x + sign * 0.002 * fx / m, y + sign * 0.002 * fy / m
                fx2, fy2 = F(mx, my)
                m2 = math.hypot(fx2, fy2) or 1e-6
                x, y = x + sign * 0.004 * fx2 / m2, y + sign * 0.004 * fy2 / m2
                if not (0 <= x <= W and 0 <= y <= H) or near(x, y, cell * 0.5, n):
                    break
                if any((x - a) ** 2 + (y - b) ** 2 < 0.015 ** 2 for a, b in sinks):
                    break
                pts.append((x, y))
            halves.append(pts)
        pts = halves[1][::-1] + [(sx, sy)] + halves[0]
        if len(pts) < 12:
            continue
        for x, y in pts:
            grid.setdefault((int(x / cell), int(y / cell)), []).append((x, y, n))
        lines.append(pts)
    if soon:
        lines = lines[::2]
    paths, chev = [], []
    for li, pts in enumerate(lines):
        pp = pts[::3] + [pts[-1]]
        paths.append('M' + 'L'.join(f'{x * 1000:.0f} {y * 1000:.0f}' for x, y in pp))
        if li % 3 == 0:
            m = len(pts) // 2
            (x0, y0), (x1, y1) = pts[m - 1], pts[m + 1]
            chev.append(arrow(pts[m][0] * 1000, pts[m][1] * 1000, x1 - x0, y1 - y0, 0.01))
    c0 = crit[0]
    dot = (f'<circle class="o" cx="{c0["x"] * 1000:.0f}" cy="{c0["y"] * 1000:.0f}" r="9"/>' if soon else
           f'<circle class="a" cx="{c0["x"] * 1000:.0f}" cy="{c0["y"] * 1000:.0f}" r="9"/>')
    dash = ' stroke-dasharray="3 5"' if soon else ''
    return ('<svg xmlns="http://www.w3.org/2000/svg" class="cv" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'
            '<style>.cv{color:#15161B}.cv .a{fill:#2A3BA8}.cv .o{fill:none;stroke:#2A3BA8;stroke-width:2px}'
            '@media (prefers-color-scheme:dark){.cv{color:#ECEAE4}.cv .a{fill:#93A4FF}.cv .o{stroke:#93A4FF}}</style>'
            f'<path class="sl" d="{"".join(paths)}" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity=".5" '
            f'vector-effect="non-scaling-stroke" stroke-linecap="round"{dash}/>'
            f'<path d="{"".join(chev)}" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity=".55" vector-effect="non-scaling-stroke"/>'
            f'{dot}</svg>')


def cover_key(slug, title):
    return slug if slug else 'soon-%08x' % fnv1a(title)


def write_cover(key, soon=False):
    svg = cover_svg(key, soon)
    (ROOT / 'assets' / 'covers' / f'{key}.svg').write_text(svg, encoding='utf-8')
    return svg


for slug, title, live in ESSAYS:
    write_cover(cover_key(slug, title), not live)
write_cover('takeover-report')
write_cover('lost', True)


# ---------- text helpers ----------
def words(text):
    def cls(w):
        return ' kt' if w == 'task.' else ' kc' if w == 'company.' else ''
    return ' '.join(f'<span class="w{cls(w)}" aria-hidden="true"><span style="--i:{i}">{w}</span></span>' for i, w in enumerate(text.split()))


def fill(parts):
    """Each word a span with its place in the sentence; copy, selection and screen readers see plain text."""
    allw = [(w, em) for text, em in parts for w in text.split()]
    n = len(allw)
    out, i = [], 0
    for text, em in parts:
        ws = []
        for w in text.split():
            ws.append(f'<span class="fw" style="--k:{i / n:.3f}">{w}</span>')
            i += 1
        seg = ' '.join(ws)
        out.append(f'<em>{seg}</em>' if em else seg)
    return ' '.join(out)


HEAD_JS = ("(function(){var d=document.documentElement;d.classList.add('js');"
           "try{if(localStorage.getItem('vsl-motion')==='off')d.dataset.motion='off'}catch(e){}"
           "var m=location.search.match(/[?&]tier=(\\w)/),q=m&&m[1];"
           "var rm=matchMedia('(prefers-reduced-motion: reduce)').matches||q==='0';"
           "var c=navigator.connection,sd=c&&c.saveData;"
           "if(!rm)d.classList.add('fx');"
           "if(HOME&&!rm){if(!sd&&q!=='c'&&('WebGL2RenderingContext' in window))d.classList.add('stage');else d.classList.add('tierc')}"
           "})()")


def head(title, desc, search, pre, home=False, extra=''):
    js = HEAD_JS.replace('HOME', 'true' if home else 'false')
    return f'''<!DOCTYPE html>
<html lang="en" data-wv="{ver('world.js')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{search}">
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#F7F6F2">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0D0E13">
<link rel="icon" href="{pre}assets/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Takeover Report" href="{pre}rss.xml">
{FONTS}
<link rel="stylesheet" href="{pre}assets/site.css?v={ver('site.css')}">
<script>{js}</script>{extra}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''


def header(pre, home):
    h = '' if home else pre + 'index.html'
    return f'''<header class="top">
<div class="wrap">
<a class="brand" href="{pre}index.html" aria-label="Vector Space Lab, home">{GLYPH}<span>Vector Space Lab</span></a>
<nav aria-label="Main">
<a href="{h}#belief">Belief</a>
<a href="{h}#method">Method</a>
<a href="{pre}writing/index.html">Writing</a>
<a href="{h}#contact">Contact</a>
</nav>
</div>
</header>
'''


PILL = '<button class="motion" type="button" hidden aria-pressed="false"><span class="ic" aria-hidden="true"></span><span class="lbl">Pause motion</span></button>\n'


def footer(pre, scripts):
    s = ''.join(f'<script src="{pre}assets/{x}?v={ver(x)}" defer></script>\n' for x in scripts)
    return f'''<footer class="foot">
<div class="wrap">
<p class="mark" aria-hidden="true"><span class="mk">Vector Space Lab</span><span class="dot">.</span></p>
<div class="foot-row">
<span>© 2026 Vector Space Lab</span>
<nav aria-label="Footer">
<a href="{pre}writing/index.html">Writing</a>
<a href="{pre}index.html#contact">Contact</a>
<a href="{pre}rss.xml">RSS</a>
</nav>
</div>
</div>
</footer>
{PILL}{s}</body>
</html>
'''


def essay_ver(slug, name):
    """Short content hash of an essay's own file, so a replaced cover gets a new URL."""
    return hashlib.sha1((ROOT / 'essays' / slug / name).read_bytes()).hexdigest()[:8]


def thumb_img(cls, pre, slug, key):
    """A small cover: the essay's own cover thumbnail if it has one, else its generated line field."""
    if slug and (ROOT / 'essays' / slug / 'cover-thumb.png').exists():
        return f'<img class="{cls} art" src="{pre}essays/{slug}/cover-thumb.png?v={essay_ver(slug, 'cover-thumb.png')}" alt="" width="160" height="100" loading="lazy">'
    return f'<img class="{cls}" src="{pre}assets/covers/{key}.svg" alt="" width="160" height="100" loading="lazy">'


def essay_rows(pre, home):
    rows = []
    for i, (slug, title, live) in enumerate(ESSAYS):
        key = cover_key(slug, title)
        thumb = thumb_img('th', pre, slug, key)
        if live:
            href = f'{pre}writing/{slug}.html'
            meta = 'Read' if home else PUBLISHED.get(slug, '')
            cls = ' class="lead-row"' if i == 0 else ''
            img = (f' data-img="{pre}essays/{slug}/cover-thumb.png?v={essay_ver(slug, "cover-thumb.png")}"'
                   if (ROOT / 'essays' / slug / 'cover-thumb.png').exists() else '')
            rows.append(f'<li{cls} style="--i:{i}" data-cover="{key}"{img}><a href="{href}">{thumb}'
                        f'<span class="t" style="view-transition-name:e-{slug}">{title}</span><span class="m">{meta}{ARROW}</span></a></li>')
        else:
            rows.append(f'<li class="soon" style="--i:{i}" data-cover="{key}"><div class="row">{thumb}<span class="t">{title}</span>'
                        f'<span class="m" data-decode>Forthcoming</span></div></li>')
    return '\n'.join(rows)


# ---------- home ----------
TERMS = ['ordering', 'scheduling', 'hiring', 'paying', 'answering the phone', 'keeping its word']
rest = ('Most of a company’s work sits around the task it sells. A restaurant is mostly not cooking. It is '
        + ', '.join(f'<span class="term" style="--t:{0.25 + 0.09 * i:.2f}" data-i="{i}">{t}</span>' for i, t in enumerate(TERMS[:-1]))
        + f', and <span class="term" style="--t:{0.25 + 0.09 * 5:.2f}" data-i="5">{TERMS[-1]}</span> to the people it serves.')

home = head(
    'Vector Space Lab',
    'Vector Space Lab is a research lab studying how AI can run a business on its own.',
    'The home page of Vector Space Lab, a research lab studying how AI can run a business on its own. '
    'A visitor reads the lab’s belief and method, browses its essay series and finds how to get in touch. '
    'A light editorial page with a serif headline and a live particle picture that follows the scroll: a single task grows into a company, '
    'the company becomes one node of an institution, and everything settles into the lab’s method loop on a dark band.',
    '', home=True) + header('', True) + f'''<div class="progress" aria-hidden="true"></div>
<nav class="rail" aria-label="Chapters">
<a href="#belief"><i></i><span>Belief</span></a>
<a href="#method"><i></i><span>Method</span></a>
<a href="#writing"><i></i><span>Writing</span></a>
<a href="#contact"><i></i><span>Contact</span></a>
</nav>
<main id="main">
<section class="hero" aria-labelledby="h" data-beat="hero">
<div class="hero-copy">
<h1 id="h" aria-label="AI can do the task. It cannot yet run the company.">{words('AI can do the task. It cannot yet run the company.')}</h1>
<p class="lede">Vector Space Lab is a research lab studying how AI can run a business on its own.</p>
<p class="hero-links">
<a class="go" href="writing/nobody-is-training-ai-to-run-a-company.html"><span class="arr"><span class="mg">{ARROW}</span></span>Read the first essay</a>
<a class="uline" href="#belief">What we believe</a>
</p>
</div>
<figure class="hero-fig" data-frame="hero" aria-label="Diagram: a single task at the centre, with the work of a company gathered around it">
{company_poster('p-hero', '', False)}
<canvas id="field"></canvas>
{hero_tags()}
</figure>
</section>

<section id="belief" class="band belief" aria-labelledby="belief-h">
<div class="wrap steps">
<div class="step s-statement" data-beat="b-statement">
<p class="label" data-decode>Belief</p>
<h2 id="belief-h" class="statement fill">{fill([('Frontier models are trained and scored on tasks.', False), ('The economy runs on companies.', True)])}</h2>
</div>
<div class="step" data-beat="b-rest"><p class="lead terms">{rest}</p></div>
<div class="step" data-beat="b-tool"><p>Until AI can do that surrounding work, it remains a tool someone else has to operate.</p></div>
<div class="step" data-beat="b-uni"><p>A model can rival a PhD. It cannot yet run a university. People achieve things as institutions, and AI will have to as well.</p></div>
<div class="step" data-beat="b-hard"><p>The hard part is ordinary: waiting for a reply, keeping a promise made weeks ago, protecting the company’s interest, knowing what the work will cost. These capabilities are learned from operating data, and that data lives inside companies, not inside labs.</p></div>
<div class="runway" data-beat="b-exit" aria-hidden="true"></div>
<div class="frame" data-frame="belief" data-show="rest">
{company_poster('p-rest', 'cooking', True)}
<figure class="fig">
{uni_svg()}
<figcaption>One mind, and an institution.</figcaption>
</figure>
</div>
</div>
</section>

<section id="method" class="band deep" aria-labelledby="method-h" data-beat="m-ap">
<div class="wrap">
<p class="label" data-decode>Method</p>
<h2 id="method-h" class="statement fill">{fill([('We build and run real businesses with AI agents, with people on call for physical-world work and high-stakes decisions.', False)])}</h2>
<div class="loop-stage" data-beat="m-loop">
<figure class="loop" data-frame="loop" aria-labelledby="loop-cap">
<svg viewBox="0 0 1000 600" aria-hidden="true">
<circle class="track" cx="500" cy="300" r="220"/>
<path class="chev" d="M490 70 L502 80 L490 90"/>
<path class="chev" transform="translate(690.5 410) rotate(120)" d="M-8 -10 L4 0 L-8 10"/>
<path class="chev" transform="translate(309.5 410) rotate(-120)" d="M-8 -10 L4 0 L-8 10"/>
<g id="comet"></g>
<circle class="st" data-st="-150" cx="309.5" cy="190" r="9"/>
<circle class="st" data-st="-30" cx="690.5" cy="190" r="9"/>
<circle class="st" data-st="90" cx="500" cy="520" r="9"/>
</svg>
<span class="lt l" style="left:30.95%;top:31.67%" aria-hidden="true"><small data-decode>One</small>Find the gap</span>
<span class="lt rt" style="left:69.05%;top:31.67%" aria-hidden="true"><small data-decode>Two</small>Gather the data</span>
<span class="lt b" style="left:50%;top:86.67%" aria-hidden="true"><small data-decode>Three</small>Build the agents</span>
<span class="lc fill" aria-hidden="true">{fill([('Then again, on the next gap.', False)])}</span>
<figcaption id="loop-cap" class="sr">The method is a loop: find the gap, gather the data, build the agents, then again on the next gap.</figcaption>
</figure>
</div>
<ol class="loop-list">
<li><span>One</span>Find the gap</li>
<li><span>Two</span>Gather the data</li>
<li><span>Three</span>Build the agents</li>
<li><span>Then</span>Again, on the next gap</li>
</ol>
</div>
</section>

<section id="writing" class="band sheet" aria-labelledby="writing-h">
<div class="wrap">
<p class="label" data-decode>Writing</p>
<div class="series">
<div>
<h2 id="writing-h">Takeover Report</h2>
<p>Field notes from a self-driving company.</p>
</div>
<a class="uline" href="writing/index.html"><span class="mg">All writing →</span></a>
</div>
<ul class="essays home-list">
{essay_rows('', True)}
<li class="cover-float" aria-hidden="true"></li>
</ul>
</div>
</section>

<section id="contact" class="band sheet" aria-labelledby="contact-h" style="padding-top:0">
<div class="wrap">
<p class="label" data-decode>Contact</p>
<div class="c-head">
<h2 id="contact-h" class="statement fill">{fill([('Work on AI that runs companies, not only tasks.', False)])}</h2>
{mini_svg()}
</div>
<div class="contact one">
<div>
<p>Researchers and engineers: send something you have built and a few lines on why this problem matters to you. Investors: if you share the thesis, we’d like to talk.</p>
<a class="mail" href="mailto:info@vectorspace.jp"><span class="mi">info@vectorspace.jp</span></a>
</div>
</div>
</div>
</section>
</main>
''' + footer('', ['field.js', 'core.js'])
(ROOT / 'index.html').write_text(home, encoding='utf-8')

# ---------- writing index ----------
w = head(
    'Writing — Vector Space Lab',
    'Takeover Report: field notes from a self-driving company, by Vector Space Lab.',
    'The essay index of Vector Space Lab: the Takeover Report series, field notes from a self-driving company. '
    'A visitor scans essay titles and opens one. A light editorial list with large serif titles and a generated line-drawing cover for each essay.',
    '../') + header('../', False) + f'''<main id="main">
<div class="wrap">
<header class="page-head">
<h1 aria-label="Takeover Report">{words('Takeover Report')}</h1>
<p>Field notes from a self-driving company. One essay every two weeks.</p>
</header>
<div class="series-band">{cover_svg('takeover-report')}</div>
<ul class="essays index-list">
{essay_rows('../', False)}
</ul>
<p class="note">“Self-driving company” is Replit’s term. <a class="inl" href="../rss.xml">Follow by RSS</a></p>
<div style="height:clamp(88px,11vw,160px)"></div>
</div>
</main>
''' + footer('../', ['core.js'])
(ROOT / 'writing' / 'index.html').write_text(w, encoding='utf-8')


# ---------- essay text from Markdown ----------
import html as _html, re as _re


def _inline(t):
    t = _html.escape(t, quote=False)
    t = _re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = _re.sub(r'\*(.+?)\*', r'<em>\1</em>', t)
    t = t.replace("'", '’')
    t = _re.sub(r'"([^"]+)"', r'“\1”', t)
    return t


def essay_from_md(slug):
    src = ROOT / 'essays' / slug
    blocks = (src / 'essay.md').read_text(encoding='utf-8').strip().split('\n\n')
    title = blocks[0].lstrip('# ').strip()
    dek = blocks[1].strip().strip('*')
    out = []
    for b in blocks[2:]:
        b = b.strip()
        m = _re.fullmatch(r'!\[(.*)\]\((?:figures/)?(.+\.svg)\)', b, _re.S)
        if m:
            alt, fn = m.groups()
            svg = (src / fn).read_text(encoding='utf-8')
            svg = _re.sub(r'<\?xml[^>]*>\s*', '', svg)
            svg = svg.replace('<svg ', '<svg class="fg" ', 1)
            svg = _re.sub(r'aria-label="[^"]*"', 'aria-label="' + _html.escape(alt) + '"', svg, count=1)
            out.append(f'<figure class="fig-wide">{svg}</figure>')
        elif b.startswith('## '):
            out.append(f'<h2>{_inline(b[3:])}</h2>')
        else:
            out.append(f'<p>{_inline(" ".join(b.split()))}</p>')
    return title, dek, '\n'.join(out)

# ---------- essay template ----------
def top_cover(slug):
    """The band at the top of an essay: the essay's own cover (essays/<slug>/cover.png, the X cover with the
    series number, title and title image) when it has one, else the generated line field."""
    if slug and (ROOT / 'essays' / slug / 'cover.png').exists():
        return (f'<div class="cover-band art" style="view-transition-name:c-{slug}">'
                f'<img src="../essays/{slug}/cover.png?v={essay_ver(slug, 'cover.png')}" alt="" width="1500" height="600" decoding="async"></div>')
    return f'<div class="cover-band" style="view-transition-name:c-{slug}">{cover_svg(slug)}</div>'


def essay_page(SLUG, NEXT):
  E_TITLE, E_DEK, E_BODY = essay_from_md(SLUG)
  n_slug, n_title, n_live = NEXT
  if n_live:
    nxt = (f'<a class="next" href="{n_slug}.html"><small>Next · Read</small><span>{n_title}</span>'
           + thumb_img('nx', '../', n_slug, cover_key(n_slug, n_title)) + '</a>')
  else:
    nxt = (f'<div class="next"><small>Next · Forthcoming</small><span>{n_title}</span>'
           f'<img class="nx" src="../assets/covers/{cover_key(None, n_title)}.svg" alt="" width="160" height="100" loading="lazy"></div>')
  e = head(
    E_TITLE + ' — Vector Space Lab',
    E_DEK,
    'An essay page from Vector Space Lab’s Takeover Report series. A visitor reads a long-form essay in one serif column '
    'with wide line drawings between sections, under a line-drawing cover, with a reading progress line at the top and a link to the next essay.',
    '../') + '<div class="progress" aria-hidden="true"></div>\n' + header('../', False) + f'''<main id="main">
<article class="essay">
{top_cover(SLUG)}
<p class="meta" data-decode>Takeover Report · {PUBLISHED[SLUG]}</p>
<h1 style="view-transition-name:e-{SLUG}" aria-label="{E_TITLE}">{words(E_TITLE)}</h1>
<p class="dek">{_inline(E_DEK)}</p>
<div class="body">
{E_BODY}
</div>
<div class="end">
<a class="uline" href="index.html">← All writing</a>
<span style="color:var(--mute)">Write to us: <a class="inl" href="mailto:info@vectorspace.jp">info@vectorspace.jp</a></span>
</div>
{nxt}
<div style="height:clamp(88px,11vw,160px)"></div>
</article>
</main>
''' + footer('../', ['core.js'])
  (ROOT / 'writing' / f'{SLUG}.html').write_text(e, encoding='utf-8')


for _i, (_slug, _title, _live) in enumerate(ESSAYS):
    if _live:
        essay_page(_slug, ESSAYS[_i + 1])

# ---------- 404 ----------
nf = head(
    'Page not found — Vector Space Lab',
    'This page does not exist.',
    'The not-found page of Vector Space Lab, with a drifting flow-field animation and a link back to the home page.',
    '').replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">') + header('', False) + f'''<main id="main" class="lost">
<div class="hero-copy">
<h1 style="margin:0;font-weight:400;font-size:clamp(44px,6vw,88px);line-height:1.02;letter-spacing:-.022em">This page doesn’t exist.</h1>
<p class="hero-links"><a class="go" href="index.html"><span class="arr"><span class="mg">{ARROW}</span></span>Back to Vector Space Lab</a></p>
</div>
<figure class="hero-fig" aria-hidden="true"><canvas id="field"></canvas><span class="tag core" data-core>lost</span></figure>
</main>
''' + footer('', ['field.js', 'core.js'])
(ROOT / '404.html').write_text(nf, encoding='utf-8')

# ---------- favicon + rss ----------
(ROOT / 'assets' / 'favicon.svg').write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><style>g{stroke:#15161B}circle{fill:#2A3BA8}'
    '@media (prefers-color-scheme:dark){g{stroke:#ECEAE4}circle{fill:#93A4FF}}</style>'
    + GLYPH.split('aria-hidden="true">', 1)[1].replace('class="ring" ', '').replace('class="core" ', ''))
(ROOT / 'rss.xml').write_text(encoding='utf-8', data='''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>Takeover Report — Vector Space Lab</title>
<link>https://vectorspace.jp/</link>
<description>Field notes from a self-driving company.</description>
<language>en</language>
'''
    + ''.join(f'<item><title>{t}</title><link>https://vectorspace.jp/writing/{sl}.html</link><guid>https://vectorspace.jp/writing/{sl}.html</guid><pubDate>{PUBDATE[sl]}</pubDate></item>\n' for sl, t, live in ESSAYS if live)
    + '''</channel>
</rss>
''')
print('ok')
