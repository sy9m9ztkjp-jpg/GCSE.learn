"""Helper for writing topic knowledge files (see lib/knowledge-types.ts)."""
import json, os
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "content", "knowledge")

def write(subject, topic, summary, sections, terms, qs, mistakes=None, tip=None, title=None, termStyle=None):
    fixed = []
    for q in qs:
        q = list(q)
        # "Give two..." with one list of options: one mark per correct, different point.
        if q[1] == 2 and len(q[3]) == 1:
            q[3] = ["One correct point, e.g. " + q[3][0][0].lower() + q[3][0][1:], "A second, different correct point."]
        fixed.append(q)
    qs = fixed
    for q in qs:
        d, m, text, ms = q[:4]
        assert d in (1, 2, 3), (topic, text)
        assert len(ms) >= m or m >= 6, (topic, text, "short questions need one mark-scheme line per mark")
    data = {"summary": summary, "sections": [{"h": h, "b": b} for h, b in sections], "terms": [list(t) for t in terms], "qs": [list(q) for q in qs]}
    if mistakes: data["mistakes"] = mistakes
    if tip: data["tip"] = tip
    if title: data["title"] = title
    if termStyle: data["termStyle"] = termStyle
    os.makedirs(os.path.join(OUT, subject), exist_ok=True)
    with open(os.path.join(OUT, subject, f"{topic}.json"), "w") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
