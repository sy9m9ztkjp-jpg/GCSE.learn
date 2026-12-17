"""
Board topic trees for every board and A/B version, written into
content/subjects/<subject>/subject.json. Each topic lists `draws`: the shared
knowledge (AQA-style topic ids) its notes, flashcards and questions come from.
Run: python3 scripts/write_specs.py
"""
import json, re, os
ROOT = os.path.join(os.path.dirname(__file__), "..", "content", "subjects")
def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("&", "and").replace("'", "")).strip("-")
def T(title, *draws, ref=None):
    t = {"id": slug(title), "title": title}
    if ref: t["specRef"] = ref
    if draws: t["draws"] = list(draws)
    return t
def P(name, *topics, pid=None): return {"id": pid or slug(name)[:40], "name": name, "topics": list(topics)}
def B(code=None, label=None, note=None, url=None, *papers):
    b = {"papers": list(papers)}
    if code: b["specCode"] = code
    if label: b["label"] = label
    if note: b["examNote"] = note
    if url: b["specUrl"] = url
    return b

def load(sid): return json.load(open(os.path.join(ROOT, sid, "subject.json")))
def save(d): json.dump(d, open(os.path.join(ROOT, d["id"], "subject.json"), "w"), indent=2, ensure_ascii=False)

def set_boards(sid, boards, keep_aqa=True):
    d = load(sid)
    new = {}
    if keep_aqa and "aqa" in d["boards"]: new["aqa"] = d["boards"]["aqa"]
    new.update(boards)
    d["boards"] = new
    save(d)

CB, OR, IN, BE, HO, IV, EC = "cell-biology", "organisation", "infection-and-response", "bioenergetics", "homeostasis-and-response", "inheritance-variation-and-evolution", "ecology"
AT, BO, QC, CC, EN, RA, OC, CA, AM, UR = ("atomic-structure-and-the-periodic-table", "bonding-structure-and-the-properties-of-matter", "quantitative-chemistry", "chemical-changes", "energy-changes", "the-rate-and-extent-of-chemical-change", "organic-chemistry", "chemical-analysis", "chemistry-of-the-atmosphere", "using-resources")
E, EL, PM, AS, F, W, M, SP = "energy", "electricity", "particle-model-of-matter", "atomic-structure", "forces", "waves", "magnetism-and-electromagnetism", "space-physics"

BIO = {
 "edexcel": B("1BI0", None, "Two papers of 1 hour 45 minutes, each 50%. Foundation or Higher tier.", None,
   P("Paper 1", T("Key concepts in biology", CB, BE), T("Cells and control", CB, HO), T("Genetics", IV), T("Natural selection and genetic modification", IV), T("Health, disease and the development of medicines", IN, OR)),
   P("Paper 2", T("Plant structures and their functions", BE, OR), T("Animal coordination, control and homeostasis", HO), T("Exchange and transport in animals", OR, BE), T("Ecosystems and material cycles", EC))),
 "ocr": B("J247", "OCR A (Gateway)", "Four papers (two at your tier), each 1 hour 45 minutes.", None,
   P("Biology A topics", T("Cell level systems", CB, BE, ref="B1"), T("Scaling up", OR, CB, ref="B2"), T("Organism level systems", HO, ref="B3"), T("Community level systems", EC, BE, ref="B4"), T("Genes, inheritance and variation", IV, ref="B5"), T("Global challenges", IN, EC, ref="B6"))),
 "ocr-b": B("J257", "OCR B (21st Century)", "Two papers: Breadth in biology and Depth in biology, each 1 hour 45 minutes.", None,
   P("Biology B topics", T("You and your genes", IV, ref="B1"), T("Keeping healthy", IN, OR, ref="B2"), T("Living together: food and ecosystems", BE, EC, ref="B3"), T("Using food and controlling growth", BE, CB, ref="B4"), T("The human body: staying alive", HO, OR, ref="B5"), T("Life on Earth: past, present and future", IV, EC, ref="B6"))),
 "eduqas": B("C400QS", None, "Two papers of 1 hour 45 minutes, each 50%, plus a practical-based section.", None,
   P("Component 1", T("Cells and movement across membranes", CB), T("Respiration and the respiratory system in humans", BE, OR), T("Digestion and the digestive system in humans", OR), T("The circulatory system in humans", OR), T("Plants and photosynthesis", BE), T("Ecosystems, nutrient cycles and human impact", EC)),
   P("Component 2", T("Variation, mutation and inheritance", IV), T("Response and regulation", HO), T("Kidneys and homeostasis", HO), T("Evolution", IV), T("Microorganisms and their applications", IN), T("Disease, defence and treatment", IN))),
}
CHEM = {
 "edexcel": B("1CH0", None, "Two papers of 1 hour 45 minutes, each 50%.", None,
   P("Paper 1", T("Key concepts in chemistry", AT, BO, QC), T("States of matter and mixtures", BO, CA), T("Chemical changes", CC), T("Extracting metals and equilibria", UR, RA), T("Separate chemistry 1", CC, QC)),
   P("Paper 2", T("Groups in the periodic table", AT), T("Rates of reaction and energy changes", RA, EN), T("Fuels and Earth science", OC, AM), T("Separate chemistry 2", OC, CA))),
 "ocr": B("J248", "OCR A (Gateway)", "Four papers (two at your tier), each 1 hour 45 minutes.", None,
   P("Chemistry A topics", T("Particles", AT, ref="C1"), T("Elements, compounds and mixtures", BO, QC, ref="C2"), T("Chemical reactions", CC, EN, QC, ref="C3"), T("Predicting and identifying reactions and products", AT, CA, ref="C4"), T("Monitoring and controlling chemical reactions", RA, QC, ref="C5"), T("Global challenges", OC, AM, UR, ref="C6"))),
 "ocr-b": B("J258", "OCR B (21st Century)", "Two papers: Breadth in chemistry and Depth in chemistry.", None,
   P("Chemistry B topics", T("Air and water", AM, UR, ref="C1"), T("Chemical patterns", AT, ref="C2"), T("Chemicals of the natural environment", BO, UR, ref="C3"), T("Material choices", BO, OC, ref="C4"), T("Chemical analysis", CA, QC, ref="C5"), T("Making useful chemicals", RA, EN, CC, ref="C6"))),
 "eduqas": B("C410QS", None, "Two papers of 1 hour 45 minutes, each 50%.", None,
   P("Component 1", T("The nature of substances and chemical reactions", AT, QC), T("Atomic structure and the periodic table", AT), T("Water", UR), T("The ever-changing Earth", AM), T("Rate of chemical change", RA), T("Chemical bonding, application of chemical reactions and organic chemistry", BO, OC)),
   P("Component 2", T("Acids, bases and salts", CC), T("Metals and their extraction", CC, UR), T("Chemical reactions and energy", EN), T("Crude oil, fuels and carbon compounds", OC), T("Reversible reactions, industrial processes and important chemicals", RA, UR), T("Chemical analysis", CA))),
}
PHYS = {
 "edexcel": B("1PH0", None, "Two papers of 1 hour 45 minutes, each 50%.", None,
   P("Paper 1", T("Key concepts of physics", E), T("Motion", F), T("Forces and motion", F), T("Conservation of energy", E), T("Waves", W), T("Light and the electromagnetic spectrum", W), T("Radioactivity", AS), T("Astronomy", SP)),
   P("Paper 2", T("Energy: forces doing work", E, F), T("Forces and their effects", F), T("Electricity and circuits", EL), T("Static electricity", EL), T("Magnetism and the motor effect", M), T("Electromagnetic induction", M), T("Particle model", PM), T("Forces and matter", F, PM))),
 "ocr": B("J249", "OCR A (Gateway)", "Four papers (two at your tier), each 1 hour 45 minutes.", None,
   P("Physics A topics", T("Matter", PM, AS, ref="P1"), T("Forces", F, ref="P2"), T("Electricity and magnetism", EL, M, ref="P3"), T("Waves and radioactivity", W, AS, ref="P4"), T("Energy", E, ref="P5"), T("Global challenges", E, SP, ref="P6"))),
 "ocr-b": B("J259", "OCR B (21st Century)", "Two papers: Breadth in physics and Depth in physics.", None,
   P("Physics B topics", T("Radiation and waves", W, ref="P1"), T("Sustainable energy", E, ref="P2"), T("Electric circuits", EL, M, ref="P3"), T("Explaining motion", F, ref="P4"), T("Radioactive materials", AS, ref="P5"), T("Matter: models and explanations", PM, SP, ref="P6"))),
 "eduqas": B("C420QS", None, "Two papers of 1 hour 45 minutes, each 50%.", None,
   P("Component 1", T("Electric circuits", EL), T("Generating electricity", E, EL), T("Making use of energy", E, PM), T("Domestic electricity", EL), T("Features of waves", W), T("The total internal reflection of waves", W), T("Seismic waves", W), T("Kinetic theory", PM), T("Electromagnetism", M)),
   P("Component 2", T("Distance, speed and acceleration", F), T("Newton's laws", F), T("Work and energy", E, F), T("Further motion concepts", F), T("Stars and planets", SP), T("The Universe", SP), T("Types of radiation", AS), T("Half-life", AS), T("Nuclear decay and nuclear energy", AS))),
}
for sid, boards in (("biology", BIO), ("chemistry", CHEM), ("physics", PHYS)):
    set_boards(sid, boards)

# Combined Science: every topic draws on the separate sciences.
def cross(prefix, sid, tree_papers):
    out = []
    for p in tree_papers:
        out.append(P(f"{p['name']}", *[{"id": f"{prefix}-{t['id']}", "title": t["title"], **({"specRef": t["specRef"]} if "specRef" in t else {}), "draws": [f"{sid}/{x}" for x in t.get("draws", [t["id"]])]} for t in p["topics"]], pid=f"{prefix}-{p['id']}"))
    return out
d = load("combined-science")
aqa = d["boards"]["aqa"]
aqa["label"] = "AQA Trilogy"
pre = {"bio": "biology", "chem": "chemistry", "phys": "physics"}
for p in aqa["papers"]:
    for t in p["topics"]:
        pf, rest = t["id"].split("-", 1)
        t["draws"] = [f"{pre[pf]}/{rest}"]
d["boards"] = {
  "aqa": aqa,
  "edexcel": B("1SC0", None, "Six papers of 1 hour 10 minutes: two each for biology, chemistry and physics.", None, *cross("bio", "biology", BIO["edexcel"]["papers"]), *cross("chem", "chemistry", CHEM["edexcel"]["papers"]), *cross("phys", "physics", PHYS["edexcel"]["papers"])),
  "ocr": B("J250", "OCR A (Gateway)", "Six papers of 1 hour 10 minutes at your tier.", None, *cross("bio", "biology", BIO["ocr"]["papers"]), *cross("chem", "chemistry", CHEM["ocr"]["papers"]), *cross("phys", "physics", PHYS["ocr"]["papers"])),
  "ocr-b": B("J260", "OCR B (21st Century)", "Four papers of 1 hour 45 minutes: one per science plus combined science.", None, *cross("bio", "biology", BIO["ocr-b"]["papers"]), *cross("chem", "chemistry", CHEM["ocr-b"]["papers"]), *cross("phys", "physics", PHYS["ocr-b"]["papers"])),
}
save(d)

# Geography: seven specifications.
NH, LW, PL, UI, CE, RM, FW, IE = "the-challenge-of-natural-hazards", "the-living-world", "physical-landscapes-in-the-uk", "urban-issues-and-challenges", "the-changing-economic-world", "the-challenge-of-resource-management", "fieldwork", "issue-evaluation"
set_boards("geography", {
 "edexcel": B("1GA0", "Edexcel A", "Three papers: The physical environment, The human environment, Geographical investigations.", None,
   P("Paper 1: The physical environment", T("The changing landscapes of the UK", PL), T("Weather hazards and climate change", NH), T("Ecosystems, biodiversity and management", LW)),
   P("Paper 2: The human environment", T("Changing cities", UI), T("Global development", CE), T("Resource management", RM)),
   P("Paper 3: Geographical investigations", T("Fieldwork", FW), T("UK challenges", IE, RM))),
 "edexcel-b": B("1GB0", "Edexcel B", "Three papers: Global geographical issues, UK geographical issues, People and environment issues.", None,
   P("Paper 1: Global geographical issues", T("Hazardous Earth", NH), T("Development dynamics", CE), T("Challenges of an urbanising world", UI)),
   P("Paper 2: UK geographical issues", T("The UK's evolving physical landscape", PL), T("The UK's evolving human landscape", UI, CE), T("Geographical investigations", FW)),
   P("Paper 3: People and environment issues", T("People and the biosphere", LW), T("Forests under threat", LW), T("Consuming energy resources", RM), T("Making geographical decisions", IE))),
 "ocr": B("J383", "OCR A", "Three papers: Living in the UK today, The world around us, Geographical skills.", None,
   P("Living in the UK today", T("Landscapes of the UK", PL), T("People of the UK", UI, CE), T("UK environmental challenges", RM)),
   P("The world around us", T("Ecosystems of the planet", LW), T("People of the planet", CE, UI), T("Environmental threats to our planet", NH)),
   P("Geographical skills", T("Geographical skills and fieldwork", FW))),
 "ocr-b": B("J384", "OCR B", "Three papers: Our natural world, People and society, Geographical exploration.", None,
   P("Our natural world", T("Global hazards", NH), T("Changing climate", NH), T("Distinctive landscapes", PL), T("Sustaining ecosystems", LW), T("Fieldwork enquiry", FW)),
   P("People and society", T("Urban futures", UI), T("Dynamic development", CE), T("UK in the 21st century", UI, CE), T("Resource reliance", RM)),
   P("Geographical exploration", T("Decision-making exercise", IE))),
 "eduqas": B("C111QS", "Eduqas A", "Three components: Changing physical and human landscapes, Environmental and development issues, Applied fieldwork enquiry.", None,
   P("Component 1", T("Landscapes and physical processes", PL), T("Rural-urban links", UI), T("Tectonic landscapes and hazards", NH), T("Coastal hazards and their management", PL)),
   P("Component 2", T("Weather, climate and ecosystems", NH, LW), T("Development and resource issues", CE, RM), T("Social development issues", CE), T("Environmental challenges", RM)),
   P("Component 3", T("Applied fieldwork enquiry", FW))),
 "eduqas-b": B("C112QS", "Eduqas B", "Three components: Investigating geographical issues, Problem solving geography, Applied fieldwork enquiry.", None,
   P("Component 1", T("Changing places, changing economies", UI, CE), T("Changing environments", PL, NH), T("Environmental challenges", RM, LW)),
   P("Component 2", T("Problem solving geography", IE)),
   P("Component 3", T("Applied fieldwork enquiry", FW))),
})

# History
GER, USA, RUS, IR1, CW, CT1, HEA, POW, MIG, NOR, ELI, CRI = ("germany-1890-1945-democracy-and-dictatorship", "america-1920-1973-opportunity-and-inequality", "russia-1894-1945-tsardom-and-communism", "conflict-and-tension-1918-1939", "conflict-and-tension-between-east-and-west-1945-1972", "conflict-and-tension-1894-1918", "britain-health-and-the-people-c1000-to-the-present-day", "britain-power-and-the-people-c1170-to-the-present-day", "britain-migration-empires-and-the-people-c790-to-the-present-day", "norman-england-c1066-c1100", "elizabethan-england-c1568-1603", "crime-and-punishment-in-britain")
set_boards("history", {
 "edexcel": B("1HI0", None, "Three papers: a thematic study with historic environment, a period and British depth study, and a modern depth study. Your school picks the options.", None,
   P("Paper 1: Thematic study", T("Medicine in Britain, c1250 to present", HEA), T("Crime and punishment in Britain, c1000 to present", CRI), T("Warfare and British society, c1250 to present", "warfare-and-british-society")),
   P("Paper 2: Period and British depth studies", T("Superpower relations and the Cold War, 1941-91", CW), T("Early Elizabethan England, 1558-88", ELI), T("Anglo-Saxon and Norman England, c1060-88", NOR), T("Henry VIII and his ministers, 1509-40", "henry-viii-and-his-ministers"), T("The American West, c1835-c1895", "the-american-west")),
   P("Paper 3: Modern depth study", T("Weimar and Nazi Germany, 1918-39", GER), T("Russia and the Soviet Union, 1917-41", RUS), T("The USA, 1954-75: conflict at home and abroad", USA))),
 "ocr": B("J410", "OCR A (Modern World)", "Three papers: international relations with a non-British depth study, a British thematic study with depth study, and a history around us site study.", None,
   P("International relations and depth studies", T("International relations: the changing international order 1918-1975", IR1, CW), T("Germany 1925-1955: the people and the state", GER), T("The USA 1919-1948: the people and the state", USA), T("Russia 1917-1953 (optional depth study)", RUS)),
   P("British thematic and depth studies", T("Migration to Britain c1000-c2010", MIG), T("Power: monarchy and democracy in Britain c1000-2014", POW), T("War and British society c790-c2010", "warfare-and-british-society"), T("The Elizabethans, 1580-1603", ELI), T("The Norman Conquest, 1065-1087", NOR))),
 "ocr-b": B("J411", "OCR B (Schools History Project)", "Three papers: British history, history around us, and world history. Your school picks one option from each group.", None,
   P("British history", T("The People's Health c1250 to present", HEA), T("Crime and Punishment c1250 to present", CRI), T("Migrants to Britain c1250 to present", MIG), T("The Norman Conquest 1065-1087", NOR), T("The Elizabethans 1580-1603", ELI), T("Britain in Peace and War 1900-1918", CT1)),
   P("World history", T("Living under Nazi Rule 1933-1945", GER), T("The Making of America 1789-1900", "the-american-west"), T("Aztecs and the Spanish Conquest 1519-1535"), T("The Mughal Empire 1526-1707")),
   P("History around us", T("History Around Us: site study"))),
 "eduqas": B("C100QS", None, "Four components: British study in depth, non-British study in depth, thematic study, and a period study.", None,
   P("Studies in depth", T("The Elizabethan Age, 1558-1603", ELI), T("Germany in transition, 1919-1939", GER), T("The development of the USA, 1929-2000", USA), T("Austerity, affluence and discontent: Britain 1951-1979")),
   P("Thematic and period studies", T("Changes in health and medicine, c500 to present day", HEA), T("Changes in crime and punishment, c500 to present day", CRI), T("The development of warfare, c1250 to present day", "warfare-and-british-society"))),
})

# Religious Studies
CB_, CP, IB, IP, BB, BP, JB, JP, RF, RL, EG, PC, CR, HR = ("christianity-beliefs-and-teachings", "christianity-practices", "islam-beliefs-and-teachings", "islam-practices", "buddhism-beliefs-and-teachings", "buddhism-practices", "judaism-beliefs-and-teachings", "judaism-practices", "relationships-and-families", "religion-and-life", "the-existence-of-god-and-revelation", "religion-peace-and-conflict", "religion-crime-and-punishment", "religion-human-rights-and-social-justice")
d = load("religious-studies"); d["boards"]["aqa"]["label"] = "AQA A"; save(d)
set_boards("religious-studies", {
 "aqa-b": B("8063", "AQA B (Catholic Christianity)", "Paper 1: Catholic Christianity. Paper 2: perspectives on faith (Judaism or Islam, plus themes).", None,
   P("Catholic Christianity", T("Creation", CB_), T("Incarnation", CB_), T("The Triune God", CB_), T("Redemption", CB_, CP), T("Church and the Kingdom of God", CP), T("Eschatology", CB_)),
   P("Perspectives on faith", T("Judaism: beliefs and practices", JB, JP), T("Islam: beliefs and practices", IB, IP), T("Religion, relationships and families", RF), T("Religion, peace and conflict", PC), T("Religion, human rights and social justice", HR), T("The existence of God and revelation", EG))),
 "edexcel": B("1RA0", "Edexcel A", "Area of Study 1 (two religions with ethics), plus two shorter papers.", None,
   P("Religion and ethics", T("Christianity: beliefs", CB_), T("Christianity: marriage and the family", RF), T("Christianity: living the Christian life", CP), T("Christianity: matters of life and death", RL)),
   P("Religion, peace and conflict", T("Islam: beliefs", IB), T("Islam: crime and punishment", CR), T("Islam: living the Muslim life", IP), T("Islam: peace and conflict", PC))),
 "edexcel-b": B("1RB0", "Edexcel B", "Two papers: Religion and ethics, Religion peace and conflict, each through two religions.", None,
   P("Religion and ethics", T("Christian beliefs", CB_), T("Marriage and the family", RF), T("Living the religious life", CP), T("Matters of life and death", RL)),
   P("Religion, peace and conflict", T("Crime and punishment", CR), T("Peace and conflict", PC), T("Islamic beliefs", IB), T("Living the Muslim life", IP))),
 "ocr": B("J625", None, "Beliefs and teachings and practices of two religions, plus religion, philosophy and ethics in the modern world.", None,
   P("Beliefs, teachings and practices", T("Christianity: beliefs and teachings", CB_), T("Christianity: practices", CP), T("Islam: beliefs and teachings", IB), T("Islam: practices", IP), T("Judaism: beliefs and teachings", JB), T("Judaism: practices", JP), T("Buddhism: beliefs and teachings", BB), T("Buddhism: practices", BP)),
   P("Religion, philosophy and ethics", T("Relationships and families", RF), T("The existence of God", EG), T("Religion, peace and conflict", PC), T("Dialogue between religious and non-religious beliefs and attitudes", HR))),
 "eduqas": B("C120P1", "Eduqas Route A", "Three components: religious, philosophical and ethical studies; Christianity; one other world religion.", None,
   P("Religious, philosophical and ethical studies", T("Issues of relationships", RF), T("Issues of life and death", RL), T("Issues of good and evil", CR, EG), T("Issues of human rights", HR)),
   P("Christianity and a world religion", T("Christianity: beliefs and teachings", CB_), T("Christianity: practices", CP), T("Islam: beliefs and practices", IB, IP), T("Judaism: beliefs and practices", JB, JP), T("Buddhism: beliefs and practices", BB, BP))),
 "eduqas-b": B("C120PB", "Eduqas Route B (Catholic)", "Three components: foundational Catholic theology, applied Catholic theology, and Judaism or Islam.", None,
   P("Catholic theology", T("Origins and meaning", CB_, RL), T("Good and evil", CB_, CR), T("Life and death", RL), T("Sin and forgiveness", CR, CP)),
   P("A world religion", T("Judaism", JB, JP), T("Islam", IB, IP))),
})

# Computer Science
AL, PG, DR, CS, NW, CY, DB, ET = ("fundamentals-of-algorithms", "programming", "fundamentals-of-data-representation", "computer-systems", "fundamentals-of-computer-networks", "cyber-security", "relational-databases-and-structured-query-language-sql", "ethical-legal-and-environmental-impacts-of-digital-technology")
set_boards("computer-science", {
 "edexcel": B("1CP2", None, "Paper 1 Principles of computer science (written). Paper 2 Application of computational thinking (on-screen Python).", None,
   P("Paper 1", T("Computational thinking", AL), T("Data", DR), T("Computers", CS), T("Networks", NW, CY), T("Issues and impact", ET)),
   P("Paper 2", T("Problem solving with programming", PG, AL))),
 "ocr": B("J277", None, "Paper 1 Computer systems. Paper 2 Computational thinking, algorithms and programming. Each 1 hour 30 minutes.", None,
   P("Computer systems", T("Systems architecture", CS, ref="1.1"), T("Memory and storage", DR, CS, ref="1.2"), T("Computer networks, connections and protocols", NW, ref="1.3"), T("Network security", CY, ref="1.4"), T("Systems software", CS, ref="1.5"), T("Ethical, legal, cultural and environmental impacts", ET, ref="1.6")),
   P("Computational thinking, algorithms and programming", T("Algorithms", AL, ref="2.1"), T("Programming fundamentals", PG, ref="2.2"), T("Producing robust programs", PG, ref="2.3"), T("Boolean logic", CS, ref="2.4"), T("Programming languages and IDEs", CS, PG, ref="2.5"))),
 "eduqas": B("C500QS", None, "Component 1 Understanding computer science (written). Component 2 Computational thinking and programming (on-screen).", None,
   P("Component 1", T("Hardware", CS), T("Logical operations", CS), T("Communication", NW), T("Data representation and data types", DR), T("Operating systems", CS), T("Principles of programming", PG), T("Software engineering", PG), T("Impacts of digital technology", ET, CY)),
   P("Component 2", T("Algorithms and programming constructs", AL, PG), T("Data structures and data management", DB, DR))),
})

# English Language
d = load("english-language")
ids = [t["id"] for p in d["boards"]["aqa"]["papers"] for t in p["topics"]]
LA, ST, EV, CW_, NFC, VW = "question-2-language-analysis", "question-3-structure", "question-4-evaluating-a-statement", "question-5-descriptive-or-narrative-writing", "question-4-comparing-perspectives", "question-5-writing-to-present-a-viewpoint"
set_boards("english-language", {
 "edexcel": B("1EN0", None, "Paper 1 Fiction and imaginative writing. Paper 2 Non-fiction and transactional writing.", None,
   P("Paper 1: Fiction and imaginative writing", T("Reading 19th-century fiction: retrieval", "question-1-listing-information"), T("Language and structure analysis", LA, ST), T("Evaluating a fiction extract", EV), T("Imaginative writing", CW_)),
   P("Paper 2: Non-fiction and transactional writing", T("Reading non-fiction: retrieval and inference", "question-1-true-or-false-statements"), T("Analysing language and structure in non-fiction", "question-3-language-analysis-non-fiction", ST), T("Synthesis and comparison", "question-2-summarising-differences", NFC), T("Transactional writing", VW))),
 "ocr": B("J351", None, "Component 1 Communicating information and ideas. Component 2 Exploring effects and impact.", None,
   P("Component 1: Communicating information and ideas", T("Reading non-fiction texts", "question-1-true-or-false-statements", "question-3-language-analysis-non-fiction"), T("Comparing texts", NFC, "question-2-summarising-differences"), T("Writing for an audience and purpose", VW)),
   P("Component 2: Exploring effects and impact", T("Reading literary texts", LA, ST), T("Evaluating texts", EV), T("Imaginative writing", CW_))),
 "eduqas": B("C700QS", None, "Component 1: 20th-century literature reading and creative prose writing. Component 2: 19th and 21st-century non-fiction reading and transactional writing.", None,
   P("Component 1", T("Reading 20th-century fiction", LA, ST, EV), T("Creative prose writing", CW_)),
   P("Component 2", T("Reading 19th and 21st-century non-fiction", "question-3-language-analysis-non-fiction", NFC), T("Transactional and persuasive writing", VW))),
})

# Business
BR, IB_, BOP, HR_, MK, FI = "business-in-the-real-world", "influences-on-business", "business-operations", "human-resources", "marketing", "finance"
set_boards("business", {
 "edexcel": B("1BS0", None, "Theme 1 Investigating small business. Theme 2 Building a business. Each 1 hour 45 minutes.", None,
   P("Theme 1: Investigating small business", T("Enterprise and entrepreneurship", BR), T("Spotting a business opportunity", MK, BR), T("Putting a business idea into practice", FI, BR), T("Making the business effective", BR, IB_), T("Understanding external influences on business", IB_)),
   P("Theme 2: Building a business", T("Growing the business", BR, IB_), T("Making marketing decisions", MK), T("Making operational decisions", BOP), T("Making financial decisions", FI), T("Making human resource decisions", HR_))),
 "ocr": B("J204", None, "Paper 1 Business activity, marketing and people. Paper 2 Operations, finance and influences on business.", None,
   P("Business activity, marketing and people", T("Business activity", BR), T("Marketing", MK), T("People", HR_)),
   P("Operations, finance and influences on business", T("Operations", BOP), T("Finance", FI), T("Influences on business", IB_), T("The interdependent nature of business", BR, IB_))),
 "eduqas": B(None, None, "Two components: Business dynamics, and Business considerations.", None,
   P("Business dynamics and considerations", T("Business activity", BR), T("Influences on business", IB_), T("Business operations", BOP), T("Finance", FI), T("Marketing", MK), T("Human resources", HR_))),
})

# Psychology
MEM, PER, DEV, RM_, SI, LTC, BN, PP = "memory", "perception", "development", "research-methods", "social-influence", "language-thought-and-communication", "brain-and-neuropsychology", "psychological-problems"
set_boards("psychology", {
 "edexcel": B("1PS0", None, "Paper 1 (1 hour 45 minutes) and Paper 2 (1 hour 20 minutes).", None,
   P("Paper 1", T("Development: how did you develop?", DEV), T("Memory: how does your memory work?", MEM), T("Psychological problems: how would psychological problems affect you?", PP), T("The brain and neuropsychology: how does your brain affect you?", BN), T("Social influence: how do others affect you?", SI)),
   P("Paper 2", T("Criminal psychology: why do people become criminals?", SI), T("The self: what makes you who you are?", DEV), T("Perception: how do you interpret the world around you?", PER), T("Sleep and dreaming: why do you need to sleep and dream?", BN), T("Language, thought and communication: how do you communicate with others?", LTC), T("Research methods", RM_))),
 "ocr": B("J203", None, "Paper 1 Studies and applications in psychology 1. Paper 2 Studies and applications in psychology 2.", None,
   P("Paper 1", T("Criminal behaviour", SI), T("Development", DEV), T("Psychological problems", PP), T("Research methods", RM_)),
   P("Paper 2", T("Social influence", SI), T("Memory", MEM), T("Sleep and dreaming", BN), {"id": "research-methods-paper-2", "title": "Research methods (Paper 2)", "draws": [RM_]})),
})

# Sociology (Eduqas)
set_boards("sociology", {
 "eduqas": B("C200QS", None, "Component 1 Understanding social processes. Component 2 Understanding social structures.", None,
   P("Understanding social processes", T("Key concepts and processes of cultural transmission", "the-sociological-approach"), T("Families", "families"), T("Education", "education"), T("Sociological research methods", "research-methods")),
   P("Understanding social structures", T("Social differentiation and stratification", "social-stratification"), T("Crime and deviance", "crime-and-deviance"), T("Applied methods of sociological enquiry", "research-methods"))),
})

# Languages (new GCSE specifications, first exams 2026): same three themes at AQA; Edexcel and Eduqas use their own theme names.
def mfl(sid, lang, aqa_code, edx_code):
    aqa_themes = [P("Theme 1: People and lifestyle", T("Identity and relationships with others", "identity-and-relationships"), T("Healthy living and lifestyle", "healthy-living"), T("Education and work", "education-and-work")),
                  P("Theme 2: Popular culture", T("Free-time activities", "free-time"), T("Customs, festivals and celebrations", "customs-and-festivals"), T("Celebrity culture", "celebrity-culture")),
                  P("Theme 3: Communication and the world around us", T("Travel and tourism, including places of interest", "travel-and-tourism"), T("Media and technology", "media-and-technology"), T("The environment and where people live", "environment-and-where-people-live")),
                  P("Grammar", T("Grammar essentials", "grammar"))]
    d = load(sid)
    d["boards"]["aqa"] = B(aqa_code, None, "Four papers, each 25%: listening, speaking, reading and writing. Foundation or Higher tier.", None, *aqa_themes)
    d["boards"]["edexcel"] = B(edx_code, None, "Four papers, each 25%: listening, speaking, reading and writing.", None,
        P("Themes", T("My personal world", "identity-and-relationships"), T("Lifestyle and wellbeing", "healthy-living"), T("My neighbourhood", "environment-and-where-people-live"), T("Media and technology", "media-and-technology"), T("Studying and my future", "education-and-work"), T("Travel and tourism", "travel-and-tourism")),
        P("Grammar", T("Grammar essentials", "grammar")))
    if "eduqas" in d["boards"]:
        d["boards"]["eduqas"] = B(None, None, "Four components: listening, speaking, reading and writing.", None,
            P("Themes", T("Identity and culture", "identity-and-relationships", "free-time", "customs-and-festivals"), T("Local, national, international and global areas of interest", "environment-and-where-people-live", "travel-and-tourism"), T("Current and future study and employment", "education-and-work")),
            P("Grammar", T("Grammar essentials", "grammar")))
    save(d)
mfl("french", "French", "8652", "1FR1"); mfl("spanish", "Spanish", "8692", "1SP1"); mfl("german", "German", "8662", "1GN1")
print("done")
