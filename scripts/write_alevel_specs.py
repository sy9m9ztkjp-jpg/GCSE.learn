"""A-level subjects: content/subjects/alevel-*/subject.json. Topics draw on knowledge ids in the same subject."""
import json, os, re
ROOT = os.path.join(os.path.dirname(__file__), "..", "content", "subjects")
def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("&", "and").replace("'", "")).strip("-")
def T(title, *draws):
    t = {"id": slug(title)[:60], "title": title}
    if draws: t["draws"] = list(draws)
    return t
def P(name, *topics): return {"id": slug(name)[:40], "name": name, "topics": list(topics)}
def B(code, label, note, *papers):
    b = {"specCode": code, "examNote": note, "papers": list(papers)}
    if label: b["label"] = label
    return b
def subject(sid, name, icon, group, order, boards):
    os.makedirs(os.path.join(ROOT, sid), exist_ok=True)
    json.dump({"id": sid, "name": name, "icon": icon, "group": group, "order": order, "level": "alevel", "boards": boards},
              open(os.path.join(ROOT, sid, "subject.json"), "w"), indent=2, ensure_ascii=False)

# ---------- Maths (same DfE content on every board) ----------
PURE = ["proof", "algebra-and-functions", "coordinate-geometry", "sequences-and-series", "trigonometry", "exponentials-and-logarithms", "differentiation", "integration", "numerical-methods", "vectors"]
STATS = ["statistical-sampling-and-data", "probability-and-distributions", "hypothesis-testing"]
MECH = ["kinematics", "forces-and-newtons-laws", "moments"]
TITLE = lambda i: i.replace("-", " ").capitalize().replace("newtons", "Newton's")
def maths_papers():
    return [P("Pure mathematics", *[T(TITLE(i), i) for i in PURE]), P("Statistics", *[T(TITLE(i), i) for i in STATS]), P("Mechanics", *[T(TITLE(i), i) for i in MECH])]
note = "Three 2-hour papers. Pure maths is about two-thirds; statistics and mechanics the rest. Large data set questions in statistics."
subject("alevel-maths", "Maths", "Sigma", "core", 100, {
 "aqa": B("7357", None, note, *maths_papers()), "edexcel": B("9MA0", None, note, *maths_papers()),
 "ocr": B("H240", "OCR A", note, *maths_papers()), "ocr-b": B("H640", "OCR B (MEI)", note, *maths_papers())})

FM = ["complex-numbers", "matrices", "proof-by-induction", "further-algebra-and-series", "further-calculus", "polar-coordinates", "hyperbolic-functions", "differential-equations", "further-mechanics", "further-statistics", "decision-maths"]
def fm(): return [P("Core pure", *[T(TITLE(i), i) for i in FM[:8]]), P("Options", *[T(TITLE(i), i) for i in FM[8:]])]
fmn = "Core pure papers plus optional papers (further mechanics, further statistics, decision maths and others)."
subject("alevel-further-maths", "Further Maths", "Sigma", "core", 101, {"aqa": B("7367", None, fmn, *fm()), "edexcel": B("9FM0", None, fmn, *fm()), "ocr": B("H245", "OCR A", fmn, *fm()), "ocr-b": B("H645", "OCR B (MEI)", fmn, *fm())})

# ---------- Biology ----------
BM, CE, EX, GI, EN, RE, GP, GE = "biological-molecules", "cells-and-immunity", "exchange-and-transport", "genetic-information-and-biodiversity", "energy-transfers", "responding-to-change", "genetics-populations-evolution-ecosystems", "control-of-gene-expression"
subject("alevel-biology", "Biology", "Microscope", "science", 102, {
 "aqa": B("7402", None, "Three 2-hour papers. Paper 3 includes an essay. 12 required practicals.",
   P("Year 1 (AS) content", T("Biological molecules", BM), T("Cells", CE), T("Organisms exchange substances with their environment", EX), T("Genetic information, variation and relationships between organisms", GI)),
   P("Year 2 content", T("Energy transfers in and between organisms", EN), T("Organisms respond to changes in their internal and external environments", RE), T("Genetics, populations, evolution and ecosystems", GP), T("The control of gene expression", GE))),
 "edexcel": B("9BN0", "Edexcel A (Salters-Nuffield)", "Three papers; topics taught through real-life contexts.",
   P("Topics 1-4", T("Lifestyle, health and risk", EX, BM), T("Genes and health", BM, EX, GI), T("Voice of the genome", CE, GI), T("Biodiversity and natural resources", GI)),
   P("Topics 5-8", T("On the wild side", EN, GP), T("Immunity, infection and forensics", CE, GE), T("Run for your life", EN, RE), T("Grey matter", RE))),
 "edexcel-b": B("9BI0", "Edexcel B", "Three papers covering ten topics.",
   P("Topics", T("Biological molecules", BM), T("Cells, viruses and reproduction", CE), T("Classification and biodiversity", GI), T("Exchange and transport", EX), T("Energy for biological processes", EN), T("Microbiology and pathogens", CE), T("Modern genetics", GE), T("Origins of genetic variation", GI, GP), T("Control systems", RE), T("Ecosystems", GP))),
 "ocr": B("H420", "OCR A", "Three papers: Biological processes, Biological diversity, Unified biology.",
   P("Modules", T("Foundations in biology", BM, CE), T("Exchange and transport", EX), T("Biodiversity, evolution and disease", GI, CE), T("Communication, homeostasis and energy", RE, EN), T("Genetics, evolution and ecosystems", GP, GE)))})

# ---------- Chemistry ----------
AS_, BD, EG, KN, EQ, RX, AB, IN, TM, OR1, OR2, AN = ("atomic-structure-and-amount-of-substance", "bonding-and-structure", "energetics-and-thermodynamics", "kinetics-and-rate-equations", "equilibria", "redox-and-electrode-potentials", "acids-and-bases", "periodicity-and-groups", "transition-metals", "organic-chemistry-1", "organic-chemistry-2", "analysis-and-synthesis")
subject("alevel-chemistry", "Chemistry", "FlaskConical", "science", 103, {
 "aqa": B("7405", None, "Three 2-hour papers: physical and inorganic, physical and organic, and a synoptic paper.",
   P("Physical chemistry", T("Atomic structure and amount of substance", AS_), T("Bonding", BD), T("Energetics and thermodynamics", EG), T("Kinetics and rate equations", KN), T("Chemical equilibria, Kc and Kp", EQ), T("Redox and electrode potentials", RX), T("Acids and bases", AB)),
   P("Inorganic chemistry", T("Periodicity, Group 2 and Group 7", IN), T("Transition metals and aqueous ions", TM)),
   P("Organic chemistry", T("Alkanes, halogenoalkanes, alkenes and alcohols", OR1), T("Carbonyls, aromatics, amines and polymers", OR2), T("Organic analysis, synthesis, NMR and chromatography", AN))),
 "edexcel": B("9CH0", None, "Three papers: advanced inorganic and physical, advanced organic and physical, general and practical principles.",
   P("Topics", T("Atomic structure, formulae and amounts", AS_), T("Bonding and structure", BD), T("Redox", RX), T("Inorganic chemistry and the periodic table", IN), T("Organic chemistry I", OR1), T("Modern analytical techniques", AN), T("Energetics", EG), T("Kinetics", KN), T("Equilibrium", EQ), T("Acid-base equilibria", AB), T("Transition metals", TM), T("Organic chemistry II and III", OR2, AN))),
 "ocr": B("H432", "OCR A", "Three papers: Periodic table, elements and physical chemistry; Synthesis and analytical techniques; Unified chemistry.",
   P("Modules", T("Foundations in chemistry", AS_, BD, AB, RX), T("Periodic table and energy", IN, EG, KN, EQ), T("Core organic chemistry", OR1, AN), T("Physical chemistry and transition elements", KN, EQ, AB, EG, RX, TM), T("Organic chemistry and analysis", OR2, AN)))})

# ---------- Physics ----------
ME, PR, WA, MM, EL, FT, FI, NU, AP = "measurements-and-errors", "particles-and-radiation", "waves-and-optics", "mechanics-and-materials", "electricity", "further-mechanics-and-thermal-physics", "fields", "nuclear-physics", "astrophysics"
subject("alevel-physics", "Physics", "Atom", "science", 104, {
 "aqa": B("7408", None, "Three 2-hour papers. Paper 3 covers practical skills and an option topic.",
   P("Year 1 content", T("Measurements and their errors", ME), T("Particles and radiation", PR), T("Waves", WA), T("Mechanics and materials", MM), T("Electricity", EL)),
   P("Year 2 content", T("Further mechanics and thermal physics", FT), T("Fields and their consequences", FI), T("Nuclear physics", NU), T("Option: Astrophysics", AP))),
 "edexcel": B("9PH0", None, "Three papers: Advanced physics I and II, and General and practical principles.",
   P("Topics", T("Working as a physicist", ME), T("Mechanics", MM), T("Electric circuits", EL), T("Materials", MM), T("Waves and the particle nature of light", WA, PR), T("Further mechanics", FT), T("Electric and magnetic fields", FI), T("Nuclear and particle physics", PR, NU), T("Thermodynamics", FT), T("Space", AP), T("Nuclear radiation", NU), T("Gravitational fields", FI), T("Oscillations", FT))),
 "ocr": B("H556", "OCR A", "Three papers: Modelling physics, Exploring physics, Unified physics.",
   P("Modules", T("Foundations of physics", ME), T("Forces and motion", MM), T("Electrons, waves and photons", EL, WA, PR), T("Newtonian world and astrophysics", FT, FI, AP), T("Particles and medical physics", FI, NU, PR)))})

# ---------- English Literature ----------
SH, PO, PRS, DR_, CL, CO, CR, NEA = "shakespeare-and-tragedy", "poetry", "prose-and-the-novel", "drama", "unseen-and-close-reading", "comparative-and-contextual-study", "critical-theory", "coursework-nea"
subject("alevel-english-literature", "English Literature", "BookOpen", "core", 105, {
 "aqa": B("7712", "AQA A", "Paper 1: Love through the ages. Paper 2: Texts in shared contexts. Non-exam assessment (20%).",
   P("Love through the ages", T("Shakespeare play", SH), T("Unseen poetry", CL, PO), T("Comparing prose texts", PRS, CO), T("Poetry anthology", PO)),
   P("Texts in shared contexts", T("WW1 and its aftermath or Modern times", CO, PRS, DR_), T("Unseen prose extract", CL)),
   P("Independent critical study", T("Coursework", NEA, CR))),
 "aqa-b": B("7717", "AQA B", "Paper 1: Literary genres (tragedy or comedy). Paper 2: Texts and genres (crime or political and social protest writing). NEA: Theory and independence.",
   P("Literary genres", T("Aspects of tragedy or comedy", SH, DR_)),
   P("Texts and genres", T("Elements of crime writing or political and social protest writing", PRS, PO, CO)),
   P("Theory and independence", T("Critical anthology and coursework", CR, NEA))),
 "edexcel": B("9ET0", None, "Paper 1: Drama. Paper 2: Prose. Paper 3: Poetry. Coursework (20%).",
   P("Components", T("Drama: Shakespeare and another play", SH, DR_), T("Prose: two thematically linked novels", PRS, CO), T("Poetry: anthology and a named poet", PO, CL), T("Coursework", NEA, CR))),
 "ocr": B("H472", None, "Component 1: Shakespeare and drama and poetry pre-1900. Component 2: Comparative and contextual study. Coursework (20%).",
   P("Components", T("Shakespeare", SH), T("Drama and poetry pre-1900", DR_, PO), T("Comparative and contextual study", CO, PRS, CL), T("Coursework: close reading and comparative essay", NEA, CR))),
 "eduqas": B("A720QS", None, "Poetry, drama, unseen texts and prose study, with a coursework prose study.",
   P("Components", T("Poetry", PO), T("Drama including Shakespeare", SH, DR_), T("Unseen texts", CL), T("Prose study (coursework)", PRS, NEA)))})

# ---------- History ----------
TUD, RUS, GER, USA, BR, CW, EMP, CIV, NEAH = "tudors-england-1485-1603", "tsarist-and-communist-russia-1855-1964", "germany-1871-1991", "making-of-modern-america-1865-1975", "britain-1851-1964", "the-cold-war-1945-1991", "british-empire", "civil-rights-in-the-usa", "historical-investigation"
subject("alevel-history", "History", "Landmark", "humanities", 106, {
 "aqa": B("7042", None, "Component 1: breadth study. Component 2: depth study. Component 3: historical investigation (NEA). Your school picks the options.",
   P("Breadth studies", T("The Tudors: England, 1485-1603", TUD), T("Tsarist and Communist Russia, 1855-1964", RUS), T("The making of modern Britain, 1951-2007", BR), T("The quest for political stability: Germany, 1871-1991", GER), T("The making of a superpower: USA, 1865-1975", USA)),
   P("Depth studies", T("The Cold War, c1945-1991", CW), T("Democracy and Nazism: Germany, 1918-1945", GER), T("The American Dream: reality and illusion, 1945-1980", USA, CIV), T("Revolution and dictatorship: Russia, 1917-1953", RUS)),
   P("Historical investigation", T("Historical investigation (NEA)", NEAH))),
 "edexcel": B("9HI0", None, "Four components following a route your school chooses, including coursework.",
   P("Breadth and depth", T("Britain, c1785-c1870: democracy, protest and reform", BR), T("Russia, 1917-91: from Lenin to Yeltsin", RUS), T("Germany, 1918-89", GER), T("The USA, c1920-55: boom, bust and recovery", USA), T("Civil rights and race relations in the USA, 1850-2009", CIV), T("Britain: losing and gaining an empire, 1763-1914", EMP), T("Coursework", NEAH))),
 "ocr": B("H505", None, "Unit 1: British period study. Unit 2: non-British period study. Unit 3: thematic study and historical interpretations. Unit 4: topic based essay.",
   P("Units", T("England 1485-1558: the early Tudors", TUD), T("Russia 1894-1941", RUS), T("Democracy and dictatorships in Germany 1919-1963", GER), T("Civil rights in the USA 1865-1992", CIV), T("The British Empire c1857-1965", EMP), T("Topic based essay", NEAH)))})

# ---------- Geography ----------
WC, CC, HZ, CO_, GL, EC_, GS, CP, UR, PE, RS_, FW = "water-and-carbon-cycles", "coastal-systems-and-landscapes", "hazards", "glacial-and-desert-landscapes", "global-systems-and-governance", "ecosystems-under-stress", "superpowers", "changing-places", "contemporary-urban-environments", "population-and-the-environment", "resource-security", "independent-investigation"
subject("alevel-geography", "Geography", "Globe", "humanities", 107, {
 "aqa": B("7037", None, "Paper 1: Physical geography. Paper 2: Human geography. Independent investigation (NEA, 20%).",
   P("Physical geography", T("Water and carbon cycles", WC), T("Coastal systems and landscapes", CC), T("Glacial or hot desert systems and landscapes", CO_), T("Hazards", HZ), T("Ecosystems under stress", EC_)),
   P("Human geography", T("Global systems and global governance", GL), T("Changing places", CP), T("Contemporary urban environments", UR), T("Population and the environment", PE), T("Resource security", RS_)),
   P("Geography fieldwork investigation", T("Independent investigation (NEA)", FW))),
 "edexcel": B("9GE0", None, "Paper 1 physical, Paper 2 human, Paper 3 synoptic. Independent investigation.",
   P("Physical", T("Tectonic processes and hazards", HZ), T("Glaciated or coastal landscapes and change", CC, CO_), T("The water cycle and water insecurity", WC, RS_), T("The carbon cycle and energy security", WC, RS_)),
   P("Human", T("Globalisation", GL), T("Regenerating or diverse places", CP, UR), T("Superpowers", GS), T("Health, human rights and intervention or migration, identity and sovereignty", GL, PE)),
   P("Investigation", T("Independent investigation", FW))),
 "ocr": B("H481", None, "Physical systems, Human interactions, Geographical debates, and an independent investigation.",
   P("Components", T("Landscape systems", CC, CO_), T("Earth's life support systems", WC), T("Changing spaces, making places", CP, UR), T("Global connections", GL), T("Geographical debates: hazardous Earth, climate change and more", HZ, EC_, PE), T("Independent investigation", FW)))})

# ---------- Religious Studies ----------
AR, EV, RE_, RL, ET, AE, ME_, CT = "arguments-for-the-existence-of-god", "the-problem-of-evil", "religious-experience", "religious-language", "ethical-theories", "applied-ethics", "meta-ethics-and-conscience", "christian-thought"
subject("alevel-religious-studies", "Religious Studies", "Sparkles", "humanities", 108, {
 "aqa": B("7062", None, "Paper 1: Philosophy of religion and ethics. Paper 2: Study of religion and dialogues.",
   P("Philosophy of religion and ethics", T("Arguments for the existence of God", AR), T("Evil and suffering", EV), T("Religious experience", RE_), T("Religious language", RL), T("Ethical theories", ET), T("Issues of human life and death, and animal life", AE), T("Meta-ethics and conscience", ME_)),
   P("Study of religion and dialogues", T("Christianity: beliefs, sources and practices", CT), T("Dialogues between religion, philosophy and ethics", AR, ET))),
 "ocr": B("H573", None, "Three 2-hour papers: Philosophy of religion, Religion and ethics, Developments in religious thought.",
   P("Philosophy of religion", T("Ancient philosophical influences and the soul", AR), T("Arguments about the existence of God", AR), T("Religious experience", RE_), T("The problem of evil", EV), T("The nature of God and religious language", RL)),
   P("Religion and ethics", T("Normative ethical theories", ET), T("Applied ethics: euthanasia, business ethics, sexual ethics", AE), T("Meta-ethics and conscience", ME_)),
   P("Developments in Christian thought", T("Christian thought", CT))),
 "edexcel": B("9RS0", None, "Philosophy of religion, religion and ethics, and the study of a religion, plus optional New Testament studies.",
   P("Papers", T("Philosophy of religion", AR, EV, RE_, RL), T("Religion and ethics", ET, AE, ME_), T("Study of religion", CT))),
 "eduqas": B("A120QS", None, "A study of religion, philosophy of religion, and religion and ethics.",
   P("Components", T("A study of religion", CT), T("Philosophy of religion", AR, EV, RE_, RL), T("Religion and ethics", ET, AE, ME_)))})

# ---------- Psychology ----------
SI, MEM, ATT, PSY, APP, BIO, RM, ID, REL, SCZ, AGG = "social-influence", "memory", "attachment", "psychopathology", "approaches-in-psychology", "biopsychology", "research-methods", "issues-and-debates", "relationships", "schizophrenia", "aggression"
subject("alevel-psychology", "Psychology", "Brain", "social", 109, {
 "aqa": B("7182", None, "Three 2-hour papers: Introductory topics, Psychology in context, Issues and options.",
   P("Introductory topics", T("Social influence", SI), T("Memory", MEM), T("Attachment", ATT), T("Psychopathology", PSY)),
   P("Psychology in context", T("Approaches in psychology", APP), T("Biopsychology", BIO), T("Research methods", RM)),
   P("Issues and options", T("Issues and debates", ID), T("Option: Relationships", REL), T("Option: Schizophrenia", SCZ), T("Option: Aggression", AGG))),
 "edexcel": B("9PS0", None, "Three papers: Foundations in psychology, Applications of psychology, Psychological skills.",
   P("Topics", T("Social psychology", SI), T("Cognitive psychology", MEM), T("Biological psychology", BIO, AGG), T("Learning theories", APP, ATT), T("Clinical psychology", PSY, SCZ), T("Criminological or child psychology", AGG, ATT), T("Research methods and issues and debates", RM, ID))),
 "ocr": B("H567", None, "Research methods, Psychological themes through core studies, Applied psychology.",
   P("Components", T("Research methods", RM), T("Core studies: social, cognitive, developmental, biological, individual differences", SI, MEM, ATT, BIO, PSY), T("Issues in mental health", PSY, SCZ), T("Applied options: child, criminal, environmental, sport and exercise psychology", AGG, ID)))})

# ---------- Sociology ----------
EDU, MET, FAM, BEL, CRM, THE, MED, GD = "education", "research-methods", "families-and-households", "beliefs-in-society", "crime-and-deviance", "sociological-theory", "the-media", "global-development"
subject("alevel-sociology", "Sociology", "Users", "social", 110, {
 "aqa": B("7192", None, "Three 2-hour papers: Education with theory and methods; Topics in sociology; Crime and deviance with theory and methods.",
   P("Education with theory and methods", T("Education", EDU), T("Methods in context", MET, EDU), T("Theory and methods", MET, THE)),
   P("Topics in sociology", T("Families and households", FAM), T("Beliefs in society", BEL), T("The media", MED), T("Global development", GD)),
   P("Crime and deviance with theory and methods", T("Crime and deviance", CRM), T("Sociological theory", THE))),
 "ocr": B("H580", None, "Socialisation, culture and identity; Researching and understanding social inequalities; Debates in contemporary society.",
   P("Components", T("Socialisation, culture and identity", FAM, THE), T("Researching and understanding social inequalities", MET), T("Globalisation and the digital social world", MED, GD), T("Crime and deviance or education or religion", CRM, EDU, BEL))),
 "eduqas": B("A200QS", None, "Socialisation and culture; Methods of sociological enquiry; Power and stratification.",
   P("Components", T("Socialisation and culture: families and households", FAM), T("Methods of sociological enquiry", MET), T("Power and stratification: crime and deviance", CRM, THE), T("Education and religion options", EDU, BEL)))})

# ---------- Economics ----------
EP, PD, PC, MS, LM, MF, MI, AD, POL, FM_, IE = "the-economic-problem", "price-determination-in-markets", "production-costs-and-revenue", "market-structures", "the-labour-market", "market-failure-and-government-intervention", "macroeconomic-indicators", "aggregate-demand-and-supply", "macroeconomic-policy", "financial-markets", "international-economics"
subject("alevel-economics", "Economics", "TrendingUp", "social", 111, {
 "aqa": B("7136", None, "Paper 1: Markets and market failure. Paper 2: National and international economy. Paper 3: Economic principles and issues.",
   P("Individuals, firms, markets and market failure", T("Economic methodology and the economic problem", EP), T("Price determination in a competitive market", PD), T("Production, costs and revenue", PC), T("Perfect competition, imperfectly competitive markets and monopoly", MS), T("The labour market", LM), T("Market failure and government intervention", MF)),
   P("The national and international economy", T("Measuring macroeconomic performance", MI), T("How the macroeconomy works", AD), T("Economic performance and macroeconomic policy", POL), T("Financial markets and monetary policy", FM_), T("The international economy", IE))),
 "edexcel": B("9EC0", "Edexcel A", "Three papers on four themes.",
   P("Themes", T("Theme 1: Introduction to markets and market failure", EP, PD, MF), T("Theme 2: The UK economy, performance and policies", MI, AD, POL), T("Theme 3: Business behaviour and the labour market", PC, MS, LM), T("Theme 4: A global perspective", IE, FM_))),
 "ocr": B("H460", None, "Microeconomics, Macroeconomics and Themes in economics.",
   P("Components", T("Microeconomics", EP, PD, PC, MS, LM, MF), T("Macroeconomics", MI, AD, POL, FM_, IE)))})

# ---------- Business ----------
WB, MD, MK, OP, FN, HR, SP, SD, SM, CH = "what-is-business", "managers-and-decision-making", "marketing", "operations", "finance", "human-resources", "analysing-the-strategic-position", "choosing-strategic-direction", "strategic-methods", "managing-strategic-change"
subject("alevel-business", "Business", "Briefcase", "social", 112, {
 "aqa": B("7132", None, "Three 2-hour papers; Paper 3 is based on a case study.",
   P("Topics", T("What is business?", WB), T("Managers, leadership and decision making", MD), T("Decision making to improve marketing performance", MK), T("Decision making to improve operational performance", OP), T("Decision making to improve financial performance", FN), T("Decision making to improve human resource performance", HR), T("Analysing the strategic position of a business", SP), T("Choosing strategic direction", SD), T("Strategic methods: how to pursue strategies", SM), T("Managing strategic change", CH))),
 "edexcel": B("9BS0", None, "Three papers on four themes; Paper 3 uses a pre-released context.",
   P("Themes", T("Theme 1: Marketing and people", MK, HR), T("Theme 2: Managing business activities", FN, OP), T("Theme 3: Business decisions and strategy", SP, SD, SM), T("Theme 4: Global business", SD, SM, CH))),
 "ocr": B("H431", None, "Operating in a local business environment; The UK business environment; The global business environment.",
   P("Topics", T("Businesses, their objectives and environment", WB), T("Business decision-making", MD), T("Marketing", MK), T("Operations management", OP), T("Finance", FN), T("Human resources", HR), T("The global environment and strategy", SP, SD, CH)))})

# ---------- Politics ----------
DE, EL_, PA, PG, CON, PAR, EXE, SC, USC, USI, LIB, CNS, SOC = "democracy-and-participation", "elections-and-voting", "political-parties", "pressure-groups", "the-uk-constitution", "parliament", "pm-and-the-executive", "the-supreme-court", "us-constitution-and-federalism", "us-institutions", "liberalism", "conservatism", "socialism"
subject("alevel-politics", "Politics", "Scale", "social", 113, {
 "aqa": B("7152", None, "Paper 1: Government and politics of the UK. Paper 2: Government and politics of the USA and comparative politics. Paper 3: Political ideas.",
   P("UK politics", T("The constitution", CON), T("Parliament", PAR), T("The Prime Minister and cabinet", EXE), T("The judiciary", SC), T("Devolution", CON), T("Democracy and participation", DE), T("Elections and referendums", EL_), T("Political parties", PA), T("Pressure groups", PG)),
   P("US politics", T("The US constitution and federalism", USC), T("Congress, the presidency and the Supreme Court", USI)),
   P("Political ideas", T("Liberalism", LIB), T("Conservatism", CNS), T("Socialism", SOC))),
 "edexcel": B("9PL0", None, "UK politics and core ideas; UK government and non-core ideas; Comparative politics (USA or global).",
   P("UK politics", T("Democracy and participation", DE), T("Political parties", PA), T("Electoral systems", EL_), T("Voting behaviour and the media", EL_)),
   P("UK government", T("The constitution", CON), T("Parliament", PAR), T("Prime Minister and executive", EXE), T("Relations between the branches", SC, PAR)),
   P("Ideas and comparative politics", T("Liberalism, conservatism and socialism", LIB, CNS, SOC), T("US politics", USC, USI)))})

# ---------- Computer Science ----------
PF, DS, AL, TC, DR, HW, AR_, NW, DB, BD_, SW = "programming-fundamentals", "data-structures", "algorithms", "theory-of-computation", "data-representation", "computer-systems-and-software", "processors-and-architecture", "networking-and-the-internet", "databases", "big-data-and-functional-programming", "software-development-and-nea"
subject("alevel-computer-science", "Computer Science", "Cpu", "technical", 114, {
 "aqa": B("7517", None, "Paper 1: on-screen programming. Paper 2: written theory. NEA: a programming project (20%).",
   P("Paper 1", T("Fundamentals of programming", PF), T("Fundamentals of data structures", DS), T("Fundamentals of algorithms", AL), T("Theory of computation", TC)),
   P("Paper 2", T("Fundamentals of data representation", DR), T("Fundamentals of computer systems", HW), T("Computer organisation and architecture", AR_), T("Communication and networking", NW), T("Fundamentals of databases", DB), T("Big data and functional programming", BD_), T("Consequences of uses of computing", HW)),
   P("NEA", T("Programming project", SW))),
 "ocr": B("H446", None, "Computer systems; Algorithms and programming; Programming project.",
   P("Computer systems", T("Processors, input, output and storage", AR_), T("Software and software development", HW, SW), T("Exchanging data: compression, databases, networks", NW, DB, DR), T("Data types, data structures and algorithms", DR, DS), T("Legal, moral, cultural and ethical issues", HW)),
   P("Algorithms and programming", T("Elements of computational thinking", AL, TC), T("Problem solving and programming", PF), T("Algorithms", AL, DS)),
   P("Programming project", T("Programming project", SW)))})

# ---------- Languages ----------
for lang, name, aqa, edx in (("french", "French", "7652", "9FR0"), ("spanish", "Spanish", "7692", "9SP0"), ("german", "German", "7662", "9GN0")):
    themes = ["aspects-of-society", "artistic-culture", "multiculturalism", "political-life", "grammar"]
    names = ["Social issues and trends: aspects of society", "Artistic culture", "Multiculturalism and diversity", "Political life", "Grammar"]
    subject(f"alevel-{lang}", name, "Languages", "languages", 115 + ["french", "spanish", "german"].index(lang), {
     "aqa": B(aqa, None, "Paper 1: listening, reading and translation. Paper 2: writing about a film and a book. Paper 3: speaking, including an individual research project.",
       P("Themes", *[T(n, t) for n, t in zip(names, themes)]), P("Works and research", T("Literary text and film", "literature-and-film"), T("Individual research project", "individual-research-project"))),
     "edexcel": B(edx, None, "Paper 1: listening, reading and translation. Paper 2: written response to works and translation. Paper 3: speaking.",
       P("Themes", *[T(n, t) for n, t in zip(names, themes)]), P("Works and research", T("Literary text and film", "literature-and-film"), T("Independent research project", "individual-research-project")))})
print("A-level specs written")
