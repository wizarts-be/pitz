#!/usr/bin/env python3
"""Maakt versie B (v2/) en C (v3/) uit index.html (versie A).
Wijzig enkel index.html en voer daarna uit: python3 maak-versies.py"""
import re
from pathlib import Path

ROOT = Path(__file__).parent
A = (ROOT / 'index.html').read_text(encoding='utf-8')


def vervang(s, paren):
    for oud, nieuw in paren:
        if oud not in s:
            raise SystemExit(f'Niet gevonden in index.html: {oud}')
        s = s.replace(oud, nieuw)
    return s


def schrijf(map_, s):
    s = re.sub(r'((?:src|href)=")assets/', r'\1../assets/', s)
    doel = ROOT / map_ / 'index.html'
    doel.parent.mkdir(exist_ok=True)
    doel.write_text(s, encoding='utf-8')


STIJL = re.search(r'<link rel="stylesheet" href="assets/css/style.css[^>]*>', A).group(0)
L = 'assets/logo/'
NAV = re.search(r'    <img class="logo-c".*\n    <img class="logo-r".*', A).group(0)
WOORD = re.search(r'<img class="pic-word"[^>]*>', A).group(0)
VOET = re.search(r'<img class="foot-mark"[^>]*>', A).group(0)
BADGE = L + 'oud/pitz-badge.png'

# B: oud logo
schrijf('v2', vervang(A, [
    ('<title>PITZ -', '<title>PITZ (v2) -'),
    (L + 'favicon', L + 'oud/favicon'),
    (STIJL, STIJL + '\n<link rel="stylesheet" href="assets/css/v2-oud-logo.css?v=1">'),
    (NAV, f'    <img class="badge" src="{BADGE}" alt="" width="428" height="428">'),
    (WOORD, f'<img class="pic-word badge-hero" src="{BADGE}" alt="" aria-hidden="true" width="428" height="428">'),
    (VOET, f'<img class="foot-mark badge-foot" src="{BADGE}" alt="PITZ ijs, ambachtelijk roomijs" width="428" height="428" loading="lazy">'),
]))

# C: zwart
c = vervang(A, [
    ('<title>PITZ -', '<title>PITZ (v3) -'),
    ('content="#C8221F"', 'content="#1C1917"'),
    (L + 'favicon', L + 'zwart/favicon'),
    (L + 'pitz-logo-liggend-creme', L + 'zwart/pitz-logo-liggend-creme'),
    (L + 'pitz-logo-liggend-rood', L + 'zwart/pitz-logo-liggend-zwart'),
    (L + 'pitz-woordmerk-creme', L + 'zwart/pitz-woordmerk-creme'),
    (L + 'pitz-woordmerk-rood', L + 'zwart/pitz-woordmerk-zwart'),
    ('<section class="red" aria-label="Vers gedraaid">', '<section class="red licht" aria-label="Vers gedraaid">'),
    (STIJL, STIJL + '\n<link rel="stylesheet" href="assets/css/v3-zwart.css?v=3">'),
    ('in Stekene.</span>', 'in Stekene<span class="punt">.</span></span>'),
])
# rood leesteken achter elke sectietitel
c = re.sub(r'(<h2 class="l[^>]*>(?:(?!</h2>).)*?)([.?])(\s*</h2>)', r'\1<span class="punt">\2</span>\3', c, flags=re.S)
schrijf('v3', c)
print('v2/ en v3/ bijgewerkt')
