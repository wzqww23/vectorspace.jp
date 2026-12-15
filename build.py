#!/usr/bin/env python3
"""Builds the HTML pages of the Vector Space Lab site (shared header and footer). Run: python3 build.py"""
import pathlib, sys

ROOT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).parent

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400'
         '&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap" rel="stylesheet">')

GLYPH = ('<svg viewBox="0 0 24 24" aria-hidden="true"><g class="ring" fill="none" stroke-width="1" stroke-linecap="round">'
         '<path d="M22 9.5V14.5"/><path d="M19.95 18.19L18.19 19.95"/><path d="M14.5 22H9.5"/><path d="M5.81 19.95L4.05 18.19"/>'
         '<path d="M2 14.5V9.5"/><path d="M4.05 5.81L5.81 4.05"/><path d="M9.5 2H14.5"/><path d="M18.19 4.05L19.95 5.81"/></g>'
         '<circle class="core" cx="12" cy="12" r="3.2"/></svg>')

ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'

ESSAYS = [
    ('nobody-is-training-ai-to-run-a-company', 'Nobody is training AI to run a company', True),
    (None, "AI agents don’t know how to wait", False),
    (None, "Language models don’t know what anything costs", False),
    (None, 'AI has memory but no institutional memory', False),
    (None, 'The training data for AI that runs companies is inside companies', False),
]


def head(title, desc, search, pre):
    return f'''<!DOCTYPE html>
<html lang="en">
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
<link rel="stylesheet" href="{pre}assets/site.css">
<script>document.documentElement.classList.add('js');try{{if(localStorage.getItem('vsl-motion')==='off')document.documentElement.dataset.motion='off'}}catch(e){{}}</script>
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


def footer(pre, scripts):
    s = ''.join(f'<script src="{pre}assets/{x}"></script>\n' for x in scripts)
    return f'''<footer class="foot">
<div class="wrap">
<p class="mark" aria-hidden="true">Vector Space Lab<span>.</span></p>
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
{s}</body>
</html>
'''


def essay_rows(pre, lead_first, dated):
    rows = []
    for i, (slug, title, live) in enumerate(ESSAYS):
        href = f'{pre}writing/{slug}.html' if slug else f'{pre}writing/index.html'
        meta = ('[DATE]' if dated else 'Read') if live else 'Forthcoming'
        cls = ' class="lead-row"' if (lead_first and i == 0) else ''
        if live:
            rows.append(f'<li{cls}><a href="{href}"><span class="t">{title}</span><span class="m">{meta}{ARROW}</span></a></li>')
        else:
            rows.append(f'<li class="soon"><div class="row"><span class="t">{title}</span><span class="m">{meta}</span></div></li>')
    return '\n'.join(rows)


def words(text):
    return ' '.join(f'<span class="w" aria-hidden="true"><span style="--i:{i}">{w}</span></span>' for i, w in enumerate(text.split()))


# ---------- home ----------
home = head(
    'Vector Space Lab',
    'Vector Space Lab is a research lab studying how AI can run a business on its own.',
    'The home page of Vector Space Lab, a research lab studying how AI can run a business on its own. '
    'A visitor reads the lab’s belief and method, browses its essay series and finds how to get in touch. '
    'A light, editorial page with a serif headline, a live flow-field animation and a dark method band.',
    '') + header('', True) + f'''<main id="main">
<section class="hero" aria-labelledby="h">
<div class="hero-copy">
<h1 id="h" aria-label="AI can do the task. It cannot yet run the company.">{words('AI can do the task. It cannot yet run the company.')}</h1>
<p class="lede">Vector Space Lab is a research lab studying how AI can run a business on its own.</p>
<p class="hero-links">
<a class="go" href="writing/nobody-is-training-ai-to-run-a-company.html"><span class="arr">{ARROW}</span>Read the first essay</a>
<a class="uline" href="#belief">What we believe</a>
</p>
</div>
<figure class="hero-fig" aria-label="Animated diagram: a single task at the centre, with the work of a company flowing around it">
<canvas id="field"></canvas>
<span class="tag core" data-core>the task</span>
<span class="tag" data-a="-158">ordering</span>
<span class="tag" data-a="-100">scheduling</span>
<span class="tag" data-a="-38">hiring</span>
<span class="tag" data-a="18">paying</span>
<span class="tag" data-a="92">answering the phone</span>
<span class="tag" data-a="152">keeping its word</span>
<button class="motion" type="button" aria-pressed="false"><span class="ic" aria-hidden="true"></span><span class="lbl">Pause motion</span></button>
</figure>
</section>

<section id="belief" class="band" aria-labelledby="belief-h">
<div class="wrap">
<p class="label">Belief</p>
<h2 id="belief-h" class="statement">Frontier models are trained and scored on tasks. <em>The economy runs on companies.</em></h2>
<div class="cols">
<div class="prose">
<p class="lead">Most of a company’s work sits around the task it sells. A restaurant is mostly not cooking. It is ordering, scheduling, hiring, paying, answering the phone, and keeping its word to the people it serves.</p>
<p>Until AI can do that surrounding work, it remains a tool someone else has to operate.</p>
<p>A model can rival a PhD. It cannot yet run a university. People achieve things as institutions, and AI will have to as well.</p>
<p>The hard part is ordinary: waiting for a reply, keeping a promise made weeks ago, protecting the company’s interest, knowing what the work will cost. These capabilities are learned from operating data, and that data lives inside companies, not inside labs.</p>
</div>
<figure class="fig">
<svg id="uni" class="uni" viewBox="0 0 560 360" role="img" aria-label="One dot labelled a PhD beside a dense network of connected dots labelled a university"></svg>
<figcaption>One mind, and an institution.</figcaption>
</figure>
</div>
</div>
</section>

<section id="method" class="band deep" aria-labelledby="method-h">
<div class="wrap">
<p class="label">Method</p>
<h2 id="method-h" class="statement">We build and run real businesses with AI agents, with people on call for physical-world work and high-stakes decisions.</h2>
<figure class="loop" aria-labelledby="loop-cap">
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
<span class="lt l" style="left:30.95%;top:31.67%" aria-hidden="true"><small>One</small>Find the gap</span>
<span class="lt rt" style="left:69.05%;top:31.67%" aria-hidden="true"><small>Two</small>Gather the data</span>
<span class="lt b" style="left:50%;top:86.67%" aria-hidden="true"><small>Three</small>Build the agents</span>
<span class="lc" aria-hidden="true">Then again, on the next gap.</span>
<figcaption id="loop-cap" class="sr">The method is a loop: find the gap, gather the data, build the agents, then again on the next gap.</figcaption>
</figure>
<ol class="loop-list">
<li><span>One</span>Find the gap</li>
<li><span>Two</span>Gather the data</li>
<li><span>Three</span>Build the agents</li>
<li><span>Then</span>Again, on the next gap</li>
</ol>
</div>
</section>

<section id="writing" class="band" aria-labelledby="writing-h">
<div class="wrap">
<p class="label">Writing</p>
<div class="series">
<div>
<h2 id="writing-h">Takeover Report</h2>
<p>Field notes from a self-driving company.</p>
</div>
<a class="uline" href="writing/index.html">All writing →</a>
</div>
<ul class="essays">
{essay_rows('', True, False)}
</ul>
</div>
</section>

<section id="contact" class="band" aria-labelledby="contact-h" style="padding-top:0">
<div class="wrap">
<p class="label">Contact</p>
<h2 id="contact-h" class="statement">Work on AI that runs companies, not only tasks.</h2>
<div class="contact">
<div>
<h3>Researchers and engineers</h3>
<p>Send something you have built and a few lines on why this problem matters to you.</p>
<a class="mail" href="mailto:[RESEARCH EMAIL]">[RESEARCH EMAIL]</a>
</div>
<div>
<h3>Investors</h3>
<p>If you share the thesis, we’d like to talk.</p>
<a class="mail" href="mailto:[INVESTOR EMAIL]">[INVESTOR EMAIL]</a>
</div>
</div>
</div>
</section>
</main>
''' + footer('', ['field.js', 'site.js'])
(ROOT / 'index.html').write_text(home)

# ---------- writing index ----------
w = head(
    'Writing — Vector Space Lab',
    'Takeover Report: field notes from a self-driving company, by Vector Space Lab.',
    'The essay index of Vector Space Lab: the Takeover Report series, field notes from a self-driving company. '
    'A visitor scans essay titles and opens one. A light editorial list with large serif titles.',
    '../') + header('../', False) + f'''<main id="main">
<div class="wrap">
<header class="page-head">
<h1>Takeover Report</h1>
<p>Field notes from a self-driving company. One essay every two weeks.</p>
</header>
<ul class="essays">
{essay_rows('../', True, True)}
</ul>
<p class="note">“Self-driving company” is Replit’s term. <a class="inl" href="../rss.xml">Follow by RSS</a></p>
<div style="height:clamp(88px,11vw,160px)"></div>
</div>
</main>
''' + footer('../', ['site.js'])
(ROOT / 'writing' / 'index.html').write_text(w)

# ---------- essay template ----------
e = head(
    'Nobody is training AI to run a company — Vector Space Lab',
    'Models are trained and scored on tasks; the economy runs on companies.',
    'An essay page from Vector Space Lab’s Takeover Report series. A visitor reads a long-form essay in one serif column '
    'with a reading progress line at the top and a link to the next essay.',
    '../') + '<div class="progress" aria-hidden="true"></div>\n' + header('../', False) + f'''<main id="main">
<article class="essay" style="padding-top:clamp(72px,10vw,140px)">
<p class="meta">Takeover Report · [DATE]</p>
<h1>Nobody is training AI to run a company</h1>
<p class="dek">Labs measure models on tasks with a clear end. A company is judged over months and years, and almost everything it does sits around the task it sells.</p>
<div class="body">
<p>Frontier models are trained and scored on tasks: write the function, answer the question, finish the run. The economy does not run on tasks. It runs on companies, and companies are judged over months and years by the people who depend on them.</p>
<p class="hold">[Essay text]</p>
</div>
<div class="end">
<a class="uline" href="index.html">← All writing</a>
<span style="color:var(--mute)">Write to us: <a class="inl" href="mailto:[RESEARCH EMAIL]">[RESEARCH EMAIL]</a></span>
</div>
<div class="next"><small>Next · Forthcoming</small><span>AI agents don’t know how to wait</span></div>
<div style="height:clamp(88px,11vw,160px)"></div>
</article>
</main>
''' + footer('../', ['site.js'])
(ROOT / 'writing' / 'nobody-is-training-ai-to-run-a-company.html').write_text(e)

# ---------- 404 ----------
nf = head(
    'Page not found — Vector Space Lab',
    'This page does not exist.',
    'The not-found page of Vector Space Lab, with a drifting flow-field animation and a link back to the home page.',
    '').replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">') + header('', False) + f'''<main id="main" class="lost">
<div class="hero-copy">
<h1 style="margin:0;font-weight:400;font-size:clamp(44px,6vw,88px);line-height:1.02;letter-spacing:-.022em">This page doesn’t exist.</h1>
<p class="hero-links"><a class="go" href="index.html"><span class="arr">{ARROW}</span>Back to Vector Space Lab</a></p>
</div>
<figure class="hero-fig" aria-hidden="true"><canvas id="field"></canvas><span class="tag core" data-core>lost</span></figure>
</main>
''' + footer('', ['field.js', 'site.js'])
(ROOT / '404.html').write_text(nf)

# ---------- favicon + rss ----------
(ROOT / 'assets' / 'favicon.svg').write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><style>g{stroke:#15161B}circle{fill:#2A3BA8}'
    '@media (prefers-color-scheme:dark){g{stroke:#ECEAE4}circle{fill:#93A4FF}}</style>'
    + GLYPH.split('aria-hidden="true">', 1)[1].replace('class="ring" ', '').replace('class="core" ', ''))
(ROOT / 'rss.xml').write_text('''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>Takeover Report — Vector Space Lab</title>
<link>https://vectorspace.jp/</link>
<description>Field notes from a self-driving company.</description>
<language>en</language>
</channel>
</rss>
''')
print('ok')
