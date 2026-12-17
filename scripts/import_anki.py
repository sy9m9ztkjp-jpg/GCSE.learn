"""
Import Anki decks (.apkg, already unzipped and decompressed to c.db) into
content/flashcards-anki/<subject>.json, organised subject > topic > subtopic.

Usage: python3 scripts/import_anki.py /tmp/anki
Each source folder must contain c.db (the decompressed collection.anki21b).

What it does:
- maps each deck path onto our AQA topic ids (TOPIC_MAP)
- turns HTML into plain text, drops images (the images aren't imported)
- skips cards that only make sense with their image
- skips cards quoting more than 8 words of an in-copyright text
"""
import html, json, re, sqlite3, sys, os
from collections import defaultdict

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), "..", "content", "flashcards-anki")

FIX = {"Lifestlye": "Lifestyle", "Vacination": "Vaccination", "Blood Vestles": "Blood vessels", "Mesures": "Measures",
       "Temperatuure": "Temperature", "resourses": "resources", "Ceramincs": "Ceramics", "Metalic": "Metallic", "Halade": "Halide",
       "Reversable": "Reversible", "Soluable": "Soluble", "Yeild": "Yield", "Photosythesis": "Photosynthesis", "LCA's": "Life cycle assessments",
       "SA:VR": "Surface area to volume ratio", "effectivness": "effectiveness"}

def tidy_name(s):
    s = re.sub(r"\((?:not|Not) in\)", "", s)
    s = re.sub(r"^[A-Z]\d+\s*-\s*|^[A-Z]\d+(?:\s*&\s*[A-Z]?\d+)?\s*-\s*|^\d+\s+", "", s).strip()
    s = re.sub(r"^[+-]\s*", "", s)
    for a, b in FIX.items(): s = s.replace(a, b)
    s = s.strip()
    return s[:1].upper() + s[1:] if s else s

def clean(h):
    h = re.sub(r"<img[^>]*>", " ", h)
    h = re.sub(r"<br\s*/?>|</div>|</p>|</li>|<div[^>]*>|<li[^>]*>", "\n", h, flags=re.I)
    h = re.sub(r"<[^>]+>", "", h)
    h = html.unescape(h).replace("\xa0", " ")
    h = re.sub(r"[ \t]+", " ", h)
    h = re.sub(r" *\n *", "\n", h)
    h = re.sub(r"\n{3,}", "\n\n", h)
    return h.strip()

def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

BIO = {"B1": "cell-biology", "B2": "cell-biology", "B3": "organisation", "B4": "organisation", "B5": "infection-and-response",
       "B6": "infection-and-response", "B8": "bioenergetics", "B9": "bioenergetics", "B10": "homeostasis-and-response",
       "B11": "homeostasis-and-response", "B12": "homeostasis-and-response", "B13": "inheritance-variation-and-evolution",
       "B14": "inheritance-variation-and-evolution", "B15": "inheritance-variation-and-evolution", "B16": "ecology", "B17": "ecology", "B18": "ecology"}
CHEM = {"C1": "atomic-structure-and-the-periodic-table", "C2": "atomic-structure-and-the-periodic-table", "C3": "bonding-structure-and-the-properties-of-matter",
        "C4": "quantitative-chemistry", "C5": "chemical-changes", "C6": "chemical-changes", "C7": "energy-changes", "C8": "the-rate-and-extent-of-chemical-change",
        "C9": "organic-chemistry", "C10": "organic-chemistry", "C11": "organic-chemistry", "C12": "chemical-analysis", "C13": "chemistry-of-the-atmosphere",
        "C14": "using-resources", "C15": "using-resources"}
PHYS = {"P1": "energy", "P2": "energy", "P3": "energy", "P4": "electricity", "P5": "electricity", "P6": "particle-model-of-matter", "P7": "atomic-structure",
        "P8": "forces", "P9": "forces", "P10": "forces", "P11": "forces", "P12": "waves", "P13": "waves", "P14": "waves",
        "P15": "magnetism-and-electromagnetism", "P16": "space-physics"}
VIRTUAL = {"required-practicals": "Required practicals and skills", "equations": "Equations to learn", "an-inspector-calls": "An Inspector Calls"}

def place(source, path):
    """(subject, topic, group, subtopic) for a deck path, or None to skip."""
    if source == "biology" or source == "chemistry":
        table = BIO if source == "biology" else CHEM
        if len(path) < 2: return None
        if "Experimental Knowhow" in path[1]: return (source, "required-practicals", "Experimental know-how", tidy_name(path[2]) if len(path) > 2 else "Key ideas")
        if len(path) < 3: return None
        code = re.match(r"([A-Z]\d+)", path[2]).group(1)
        topic = table.get(code)
        if not topic: return None
        return (source, topic, tidy_name(path[2]), tidy_name(path[3]) if len(path) > 3 else "Key ideas")
    if source == "physics":
        if len(path) < 2: return None
        if path[1] == "equations": return ("physics", "equations", "Equations", "All equations")
        if path[1] == "Required Practicals": return ("physics", "required-practicals", "Required practicals", "All practicals")
        if len(path) < 3: return None
        code = re.match(r"(P\d+)", path[2]).group(1)
        name = tidy_name(path[2])
        return ("physics", PHYS[code], name, name)
    if source == "poetry":
        if len(path) < 2: return None
        name = path[1]
        if "Dharshini" in name: return ("english-literature", "an-inspector-calls", "Key quotations", "Characters and Priestley's messages")
        if "full deck" in name: return ("english-literature", "power-and-conflict-poetry", "Quick recall", None)  # subtopic per poem below
        return ("english-literature", "power-and-conflict-poetry", "Poems", tidy_name(name))
    return None

SOURCES = {"Biology": ("biology", "GCSE AQA Biology (Triple)"), "Chemistry": ("chemistry", "GCSE AQA Chemistry (Triple)"),
           "Physics": ("physics", "AQA GCSE Physics"), "Power_and_Conflict": ("poetry", "Power and Conflict")}

def longest_quote(text):
    qs = re.findall(r"[\"“]([^\"”]{10,})[\"”]", text)
    return max([len(q.split()) for q in qs] or [0])

decks = defaultdict(lambda: {"cards": []})
stats = defaultdict(lambda: defaultdict(int))
for folder in sorted(os.listdir(SRC)):
    src = next((v for k, v in SOURCES.items() if k in folder), None)
    if not src: continue
    source, deckname = src
    db = sqlite3.connect(os.path.join(SRC, folder, "c.db"))
    names = {i: n.split("\x1f") for i, n in db.execute("select id, name from decks")}
    rows = db.execute("select n.id, n.flds, c.did from cards c join notes n on n.id = c.nid order by c.did, n.id").fetchall()
    poem_fronts = set()
    for nid, flds, did in rows:
        path = names[did]
        p = place(source, path)
        if not p: stats[source]["no topic"] += 1; continue
        subject, topic, group, sub = p
        f = flds.split("\x1f")
        raw_front, raw_back = f[0], f[1] if len(f) > 1 else ""
        front, back = clean(raw_front), clean(raw_back)
        extra = [clean(x) for x in f[2:] if clean(x)]
        if extra: back = back + "\n\n" + "\n\n".join(extra)
        if "{{c" in front:
            full = re.sub(r"\{\{c\d+::(.*?)(::.*?)?\}\}", r"\1", front)
            front = re.sub(r"\{\{c\d+::(.*?)(::(.*?))?\}\}", lambda m: f"[{m.group(3)}]" if m.group(3) else "[…]", front)
            back = (full + ("\n\n" + back if back else "")).strip()
        if source == "poetry":
            if topic == "an-inspector-calls" and longest_quote(front + " " + back) > 8: stats[source]["long quotation"] += 1; continue
            m = re.match(r"^(.+?)\s*\|\s*(.+)$", front, re.S)
            if m:
                poem, front = m.group(1).strip(), m.group(2).strip()
                if sub is None:
                    if (poem, front) in poem_fronts: stats[source]["duplicate"] += 1; continue
                    sub = poem
                else:
                    poem_fronts.add((poem, front))
            back = re.sub(r"\s*\|\s*", "\n\n", back).replace("CORE IDEA ", "Core idea: ").replace("CLOSE ANALYSIS ", "Close analysis: ")
            back = re.sub(r"CLOSE ANALYSIS:? ", "Close analysis: ", back)
            if sub is None: sub = "Mixed"
        had_img = "<img" in raw_front or "<img" in raw_back
        if not front or not back or (had_img and (len(front) < 12 or len(back) < 3)) or re.search(r"\b(this|the) (diagram|image|picture|graph|part of the graph)\b|label (the|this)|shown (below|here)", front, re.I):
            stats[source]["needs image or empty"] += 1; continue
        key = (subject, topic, group, sub)
        d = decks[key]
        d.update(subject=subject, topic=topic, group=group, subtopic=sub, source=deckname)
        d["cards"].append({"id": f"anki-{slug(source)}-{nid}", "front": front[:700], "back": back[:1600]})
        stats[source]["kept"] += 1

by_subject = defaultdict(list)
for (subject, topic, group, sub), d in decks.items():
    by_subject[subject].append({"topic": topic, "topicTitle": VIRTUAL.get(topic), "group": group, "subtopic": sub, "source": d["source"], "cards": d["cards"]})
os.makedirs(OUT, exist_ok=True)
for subject, ds in by_subject.items():
    with open(os.path.join(OUT, f"{subject}.json"), "w") as fh:
        json.dump(ds, fh, ensure_ascii=False, indent=0)
    print(subject, len(ds), "decks", sum(len(d["cards"]) for d in ds), "cards")
for s, st in stats.items(): print(s, dict(st))
