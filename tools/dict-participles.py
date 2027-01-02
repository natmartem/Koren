# Koren · participles and gerunds for koren-dict.json (распущенный, зная), which OpenRussian's export doesn't have.
# SPDX-License-Identifier: AGPL-3.0-or-later (this script) · the forms are from OpenCorpora (CC BY-SA 3.0) through pymorphy3
# Run by tools/build-dict.mjs: reads verbs, one a line, and writes "verb<TAB>f1|f2|…": gerund now, gerund before,
# doing, having done, being done, done (all "he", dictionary form), then done short: he, she, it, many. No stress marks.
import sys
import pymorphy3
m = pymorphy3.MorphAnalyzer()
WANT = [("GRND", "pres"), ("GRND", "past"), ("PRTF", "actv", "pres"), ("PRTF", "actv", "past"), ("PRTF", "pssv", "pres"), ("PRTF", "pssv", "past"),
        ("PRTS", "pssv", "past", "masc"), ("PRTS", "pssv", "past", "femn"), ("PRTS", "pssv", "past", "neut"), ("PRTS", "pssv", "past", "plur")]
for line in sys.stdin:
    v = line.strip()
    p = next((x for x in m.parse(v) if "INFN" in x.tag and x.normal_form == v and x.is_known), None)
    out = [""] * len(WANT)
    if p:
        for x in p.lexeme:
            t = x.tag
            if "PRTF" in t and not ("masc" in t and "nomn" in t):
                continue
            pos = str(t.POS)
            # a perfective gerund in -в is tagged past in OpenCorpora
            for i, w in enumerate(WANT):
                if not out[i] and pos == w[0] and all(g in t for g in w[1:]):
                    out[i] = x.word
    while out and not out[-1]:
        out.pop()
    print(v + "\t" + "|".join(out))
