"""Outlines for the GCSE creative and technical subjects and Statistics. Topics draw on shared knowledge ids."""
import json, os, re
ROOT = os.path.join(os.path.dirname(__file__), "..", "content", "subjects")
def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("&", "and").replace("'", "")).strip("-")
def T(title, *draws):
    t = {"id": slug(title)[:60], "title": title}
    if draws: t["draws"] = list(draws)
    return t
def P(name, *topics): return {"id": slug(name)[:40], "name": name, "topics": list(topics)}
def B(code, note, *papers, label=None):
    b = {"specCode": code, "examNote": note, "papers": list(papers)}
    if label: b["label"] = label
    return b
def update(sid, boards):
    f = os.path.join(ROOT, sid, "subject.json"); d = json.load(open(f))
    d["boards"] = boards
    json.dump(d, open(f, "w"), indent=2, ensure_ascii=False)

# ---------- Art & Design ----------
AO, FE, CX, DEV, REC, MED, FIN, ESA = "assessment-objectives", "formal-elements", "artists-and-contextual-sources", "developing-ideas-and-experimenting", "recording-and-drawing", "media-and-techniques", "final-outcomes", "externally-set-assignment"
def art():
    return [P("Component 1: Portfolio (60%)", T("Assessment objectives", AO), T("The formal elements", FE), T("Artists and contextual sources", CX), T("Recording ideas and drawing", REC), T("Developing ideas and experimenting", DEV, MED), T("Final outcomes", FIN)),
            P("Component 2: Externally set assignment (40%)", T("Externally set assignment", ESA))]
n = "Two components: a portfolio (60%) and an externally set assignment with 10 hours of supervised time (40%). No written exam."
update("art-design", {"aqa": B("8201-8206", n, *art()), "edexcel": B("1AD0-1PY0", n, *art()), "ocr": B("J170-J176", n, *art()), "eduqas": B("C650QS", n, *art())})

# ---------- Design & Technology ----------
NT, EN, MP, ES, PB, TI, ME, PO, TX, DP, MK, NEA = "new-and-emerging-technologies", "energy-and-systems", "materials-and-properties", "electronic-systems-and-mechanisms", "papers-and-boards", "timbers", "metals", "polymers", "textiles", "designing-principles", "making-principles", "nea-design-and-make"
core = lambda: P("Core technical principles", T("New and emerging technologies", NT), T("Energy generation and storage", EN), T("Materials and their working properties", MP), T("Mechanical devices and electronic systems", ES))
spec = lambda: P("Specialist technical principles", T("Papers and boards", PB), T("Timbers", TI), T("Metals and alloys", ME), T("Polymers", PO), T("Textiles", TX))
dp = lambda: P("Designing and making principles", T("Designing principles", DP), T("Making principles", MK))
nea = lambda: P("Non-exam assessment (50%)", T("Design and make project", NEA))
n = "One 2-hour written exam (50%) and a design-and-make non-exam assessment (50%). At least 15% of the exam tests maths."
update("design-technology", {"aqa": B("8552", n, core(), spec(), dp(), nea()), "edexcel": B("1DT0", n, core(), spec(), dp(), nea()), "ocr": B("J310", n, core(), spec(), dp(), nea()), "eduqas": B("C600QS", n, core(), spec(), dp(), nea())})

# ---------- Drama ----------
TR, SD, ST, LT, DV, PT, PR = "theatre-roles-and-terminology", "staging-and-design", "studying-a-set-text", "live-theatre-evaluation", "devising", "performing-texts", "practitioners"
def drama(written="Understanding drama"):
    return [P(f"Written exam: {written}", T("Theatre roles and terminology", TR), T("Staging and design", SD), T("Studying a set text", ST, SD), T("Live theatre evaluation", LT)),
            P("Practical components", T("Devising drama", DV, PR), T("Performing from a text", PT), T("Theatre practitioners", PR))]
n = "A written exam on a set text and live theatre (40%), plus devised (40%) and scripted (20%) practical work."
update("drama", {"aqa": B("8261", n, *drama()), "edexcel": B("1DR0", "Devising (40%), performance from text (20%) and a written exam on a set text and live theatre (40%).", *drama("Theatre makers in practice")),
                 "ocr": B("J316", "Devising, presenting and performing texts, and a written exam on performance and response.", *drama("Performance and response")), "eduqas": B("C690QS", "Devising theatre, performing from a text, and a written exam on interpreting theatre.", *drama("Interpreting theatre"))})

# ---------- Food Preparation & Nutrition ----------
FN, MA, MI, ER, DI, FS, SA, FC, FP, FT = "food-nutrition-and-health", "macronutrients", "micronutrients", "energy-requirements", "diet-plans", "food-science", "food-safety", "food-choice", "food-provenance", "nea-tasks"
def food():
    return [P("Food, nutrition and health", T("Food, nutrition and health", FN), T("Macronutrients", MA), T("Micronutrients", MI), T("Energy requirements", ER), T("Plan balanced diets", DI)),
            P("Food science", T("Cooking of food and heat transfer", FS), T("Functional and chemical properties of food", FS)),
            P("Food safety", T("Food spoilage and contamination", SA), T("Principles of food safety", SA)),
            P("Food choice and provenance", T("Factors affecting food choice", FC), T("British and international cuisines", FC), T("Food provenance and sustainability", FP), T("Food processing and production", FP)),
            P("Non-exam assessment (50%)", T("Food investigation task", FT, FS), T("Food preparation task", FT))]
n = "One 1 hour 45 minute written exam (50%) and two non-exam tasks (50%): a food investigation and a food preparation assessment."
update("food-nutrition", {"aqa": B("8585", n, *food()), "ocr": B("J309", n, *food()), "eduqas": B("C560", n, *food())})

# ---------- Media Studies ----------
ML, MR, MIN, MAU, MCX, CSP, MNEA = "media-language", "media-representations", "media-industries", "media-audiences", "media-contexts", "close-study-products", "nea-production"
def media():
    return [P("The theoretical framework", T("Media language", ML), T("Media representations", MR), T("Media industries", MIN), T("Media audiences", MAU), T("Media contexts", MCX)),
            P("Media forms and products", T("Close study products", CSP, ML, MR)), P("Non-exam assessment (30%)", T("Creating a media production", MNEA))]
n = "Two written exams (70%) and a media production (30%). Set products cover nine forms, from film and TV to video games and online media."
update("media-studies", {"aqa": B("8572", n, *media()), "ocr": B("J200", n, *media()), "eduqas": B("C680QS", n, *media())})

# ---------- Music ----------
EL, WC, PM, TW, FG, CO, PF, LA = "elements-of-music", "western-classical-tradition", "popular-music", "traditional-and-world-music", "film-and-game-music", "composing", "performing", "listening-and-appraising"
def music():
    return [P("Listening and appraising (40%)", T("Elements of music", EL), T("Western classical tradition", WC), T("Popular music", PM), T("Traditional and world music", TW), T("Film and video game music", FG), T("Listening and appraising skills", LA, EL)),
            P("Non-exam assessment (60%)", T("Performing", PF), T("Composing", CO, EL))]
n = "Performing (30%), composing (30%) and a listening exam (40%) on areas of study and set or unfamiliar works."
update("music", {"aqa": B("8271", n, *music()), "edexcel": B("1MU0", n, *music()), "ocr": B("J536", n, *music()), "eduqas": B("C660QS", n, *music())})

# ---------- Physical Education ----------
AA, MV, PH, SP, SC, HF, DA, PE = "applied-anatomy-and-physiology", "movement-analysis", "physical-training", "sports-psychology", "socio-cultural-influences", "health-fitness-and-wellbeing", "use-of-data", "nea-practical-performance"
def pe():
    return [P("Paper 1: The human body and movement", T("Applied anatomy and physiology", AA), T("Movement analysis", MV), T("Physical training", PH), T("Use of data", DA)),
            P("Paper 2: Socio-cultural influences and wellbeing", T("Sports psychology", SP), T("Socio-cultural influences", SC), T("Health, fitness and wellbeing", HF)),
            P("Non-exam assessment (30-40%)", T("Practical performance and analysis", PE))]
n = "Two written exams (60-70%) and practical performance in three activities with a written analysis (30-40%)."
update("physical-education", {"aqa": B("8582", n, *pe()), "edexcel": B("1PE0", n, *pe()), "ocr": B("J587", n, *pe()), "eduqas": B("C550QS", n, *pe())})

# ---------- Statistics ----------
DH, DC, PRC, CT, SPR, CR, TS, IX, PRB, PD = "the-data-handling-cycle", "data-collection-and-sampling", "processing-and-presenting-data", "measures-of-central-tendency", "measures-of-spread", "correlation-and-regression", "time-series", "index-numbers", "probability", "probability-distributions"
def stats():
    return [P("Planning and collecting data", T("The data handling cycle", DH), T("Data collection and sampling", DC)),
            P("Processing, representing and analysing", T("Processing and presenting data", PRC), T("Measures of central tendency", CT), T("Measures of spread", SPR), T("Correlation and regression", CR), T("Time series", TS), T("Index numbers", IX)),
            P("Probability", T("Probability", PRB), T("Probability distributions", PD))]
n = "Two written papers, foundation or higher tier. A calculator is allowed in both."
update("statistics", {"aqa": B("8382", n, *stats()), "edexcel": B("1ST0", n, *stats())})
print("ok")
