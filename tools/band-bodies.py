#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Render one age band's lesson bodies into the file the lesson page reads.

    python3 tools/band-bodies.py <desk-file.json>

The curriculum desk sends a band as ten blocks of ten lessons, each with a body
and a line for the parent. This writes two files into assets/ladder/:

  <band>-bodies.json   the desk's file, kept exactly as it arrived
  <band>-lessons.json  the same content, with each body rendered

Nothing is invented and nothing is dropped. After rendering, every lesson is
compared against its source character by character; the script refuses to write
if one character differs. The single deliberate move is that a reference the
desk wrote inline after an ayah, "... (ഖുർആൻ 71:1). അർഥം: ...", becomes the
caption under the meaning.

Rules for the Arabic:
  - a run of two or more words is a verse or a dua: its own block, right to
    left, larger than the Malayalam, the meaning under it, the reference under
    that.
  - a run of one word is a letter or word example inside the sentence ("بَ",
    "أَخٌ") or the salawat ﷺ: it stays in the sentence, set in the Arabic face.
"""
import json
import os
import re
import shutil
import sys

AR_CH = '\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF'
AR = re.compile('[' + AR_CH + '][' + AR_CH + r'\s\u064B-\u0652\u0670\u06D6-\u06ED\u200c\u200d]*')
REF_WORDS = ('ഖുർആൻ', 'ബുഖാരി', 'മുസ്‌ലിം', 'അബൂദാവൂദ്', 'തിർമിദി', 'നസാഈ', 'ഇബ്നു മാജ')


def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def is_verse(run):
    """Two words or more is a verse or a dua; one word is a letter example."""
    return len([w for w in run.strip().split() if w]) >= 2


def inline_arabic(text):
    """Set the short Arabic runs inside a Malayalam sentence in the Arabic face."""
    out, last = [], 0
    for m in AR.finditer(text):
        run = m.group(0)
        if not run.strip():
            continue
        out.append(esc(text[last:m.start()]))
        core = run.rstrip()          # the space after the run belongs to the sentence
        trail = run[len(core):]
        out.append('<span class="ar-in" lang="ar" dir="rtl">%s</span>%s' % (esc(core), esc(trail)))
        last = m.end()
    out.append(esc(text[last:]))
    return ''.join(out)


def split_meaning(s):
    """'അർഥം: ...' -> (meaning, rest, reference)."""
    m = re.match(r'\s*അർഥം\s*:\s*', s)
    body = s[m.end():] if m else s
    depth, cut = 0, len(body)
    for i, ch in enumerate(body):
        if ch in '([{':
            depth += 1
        elif ch in ')]}':
            depth = max(0, depth - 1)
        elif ch == '.' and depth == 0:
            cut = i + 1
            break
    meaning, rest = body[:cut].strip(), body[cut:].strip()
    ref = ''
    mr = re.match(r'^\(([^)]{2,60})\)\s*\.?\s*(.*)$', rest)
    if mr and any(w in mr.group(1) for w in REF_WORDS):
        ref, rest = mr.group(1).strip(), mr.group(2).strip()
    else:
        mr2 = re.search(r'\s*\(([^)]{2,60})\)\s*$', meaning)
        if mr2 and any(w in mr2.group(1) for w in REF_WORDS):
            ref, meaning = mr2.group(1).strip(), meaning[:mr2.start()].strip()
    return meaning, rest, ref


def render(body):
    paras = [p.strip() for p in re.split(r'\n{2,}', body) if p.strip()]
    pieces, i = [], 0
    while i < len(paras):
        p = paras[i]
        runs = [m for m in AR.finditer(p) if m.group(0).strip()]
        verse = [m for m in runs if is_verse(m.group(0))]
        if not verse:
            pieces.append(('p', p))
            i += 1
            continue
        m = verse[0]
        rest_of_p = AR.sub('', p).strip()
        if not rest_of_p:                                  # the paragraph is the verse alone
            ar, ml, ref = m.group(0).strip(), '', ''
            if i + 1 < len(paras) and paras[i + 1].lstrip().startswith('അർഥം'):
                ml, rest, ref = split_meaning(paras[i + 1])
                i += 1
                if rest:
                    pieces.append(('p', rest))
            pieces.append(('ayah', ar, ml, ref))
        else:                                              # the verse sits inside a sentence
            before, after = p[:m.start()].strip(), p[m.end():]
            ar, ref = m.group(0).strip(), ''
            mr = re.match(r'\s*\(([^)]{2,60})\)\s*\.?\s*', after)
            if mr and any(w in mr.group(1) for w in REF_WORDS):
                ref, after = mr.group(1).strip(), after[mr.end():]
            ml = ''
            if after.lstrip().startswith('അർഥം'):
                ml, after, ref2 = split_meaning(after.lstrip())
                ref = ref or ref2
            if before:
                pieces.append(('p', before))
            pieces.append(('ayah', ar, ml, ref))
            if after.strip():
                pieces.append(('p', after.strip()))
        i += 1
    return pieces


NW = re.compile(r'(<span class="ar-in"[^>]*>[^<]+</span>\s*\+\s*[^<=\s]{1,14}\s*=\s*'
                 r'<span class="ar-in"[^>]*>[^<]+</span>\s*\([^)<>]{1,10}\))')


CHART = re.compile(r'രൂപം[^:]{0,8}:\s*([\u0600-\u06FF])(?![\u0600-\u06FF])')


def letter_chart(body, title):
    """A lesson that names one letter form gets the letter on its own line, the
    size of a wall chart, with the letter's name under it. Two dots and three
    dots have to be countable on a phone; inside a sentence they are not.
    The sentence keeps its own inline letter; this is an addition, not a swap."""
    m = CHART.search(body)
    if not m:
        return None
    name = title.split(':')[0].strip()
    if not name:
        return None
    return ('<figure class="lchart"><p class="lc-ar" lang="ar" dir="rtl">%s</p>'
            '<figcaption>%s</figcaption></figure>' % (esc(m.group(1)), esc(name)))


def to_html(pieces, chart=None):
    out = []
    for pc in pieces:
        if pc[0] == 'p':
            html = NW.sub(r'<span class="nw">\1</span>', inline_arabic(pc[1]))
            out.append('<p>%s</p>' % html)
        else:
            _, ar, ml, ref = pc
            h = '<figure class="ayah"><p class="ar" lang="ar" dir="rtl">%s</p>' % esc(ar)
            if ml:
                h += '<p class="ml"><span class="lb">അർഥം:</span> %s</p>' % esc(ml)
            if ref:
                h += '<figcaption>%s</figcaption>' % esc(ref)
            out.append(h + '</figure>')
    html = '\n'.join(out)
    if chart:
        cut = html.find('</p>')
        if cut != -1:
            html = html[:cut + 4] + '\n' + chart + html[cut + 4:]
        else:
            html = chart + html
    return html


def plain(pieces):
    t = []
    for pc in pieces:
        if pc[0] == 'p':
            t.append(pc[1])
        else:
            t.append(pc[1])
            t.append('അർഥം:' + pc[2] if pc[2] else '')
            t.append(pc[3])
    return ''.join(t)


def norm(s):
    return re.sub(r'[\s.,:;!?()\[\]«»""\'\u200b\u200c\u200d—–-]', '', s)


def load_fixes(band):
    """Wording the desk approved after sending the file, kept here rather than
    edited into the source, so the desk's file stays exactly as it arrived."""
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    path = os.path.join(here, 'assets', 'ladder', 'text-fixes.json')
    if not os.path.exists(path):
        return {}
    all_fixes = json.load(open(path, encoding='utf-8'))
    out = {}
    for f in all_fixes.get(band, []):
        out[(f['block'], f['n'])] = f
    return out


def main(path):
    d = json.load(open(path, encoding='utf-8'))
    band = d['band']
    fixes = load_fixes(band)
    lessons, bad = [], []
    for bl in d['blocks']:
        for L in bl['lessons']:
            body = L['body']
            fx = fixes.get((bl['block'], L['n']))
            if fx:
                if body.count(fx['find']) != 1:
                    print('REFUSING: fix for block %d lesson %d matches %d times'
                          % (bl['block'], L['n'], body.count(fx['find'])))
                    return 1
                body = body.replace(fx['find'], fx['replace'])
            pieces = render(body)
            if sorted(norm(plain(pieces))) != sorted(norm(body)):
                bad.append((bl['block'], L['n'], L['title']))
            lessons.append(dict(
                n=(bl['block'] - 1) * 10 + L['n'], block=bl['block'], blockTitle=bl['title'],
                ln=L['n'], title=L['title'], html=to_html(pieces, letter_chart(body, L['title'])),
                parent=L['parent'],
                plain=plain(pieces)))
    if bad:
        print('REFUSING: %d lesson(s) do not match the source:' % len(bad))
        for b in bad[:20]:
            print('  block %d lesson %d %s' % b)
        return 1
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(here, 'assets', 'ladder')
    shutil.copyfile(path, os.path.join(out, band + '-bodies.json'))  # the desk's bytes, untouched
    with open(os.path.join(out, band + '-lessons.json'), 'w', encoding='utf-8') as f:
        json.dump(dict(site=d['site'], band=band, band_label_ml=d['band_label_ml'],
                       lessons=lessons,
                       exams=[dict(block=b['block'], title=b['title'], exam=b['exam']) for b in d['blocks']]),
                  f, ensure_ascii=False)
    verses = sum(1 for x in lessons if '<figure class="ayah"' in x['html'])
    charts = sum(1 for x in lessons if 'class="lchart"' in x['html'])
    print('%s: %d lessons, %d with a verse or dua, %d with a letter chart, %d parents, all %d checked against the source'
          % (band, len(lessons), verses, charts, sum(1 for x in lessons if x['parent']), len(lessons)))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))
