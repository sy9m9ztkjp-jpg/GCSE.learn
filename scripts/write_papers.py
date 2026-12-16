# Past-paper catalogue. We list papers and link to each board's official
# past-paper page; we never host the papers themselves (they are copyright).
# Years: no summer exams ran in 2020 or 2021. Add a year to "years" when a new
# series is published by the board.
import json, os
ROOT = os.path.join(os.path.dirname(__file__), "..", "content", "papers")
LINKS = {
 "aqa": "https://www.aqa.org.uk/find-past-papers-and-mark-schemes",
 "edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html",
 "ocr": "https://www.ocr.org.uk/qualifications/past-paper-finder/",
 "eduqas": "https://www.eduqas.co.uk/home/past-papers/",
}
Y17 = [2017, 2018, 2019, 2022, 2023, 2024]
Y18 = [2018, 2019, 2022, 2023, 2024]
FH = ["Foundation", "Higher"]
def tiered(names, maxm):
    return [{"code": f"{n[0]}{t[0]}", "name": n[1], "tier": t, **({"maxMarks": maxm} if maxm else {})} for t in FH for n in names]
def untiered(names):
    return [{"code": c, "name": n, **({"maxMarks": m} if m else {})} for c, n, m in names]

CATALOGUE = {
 ("aqa","maths"): (Y17, tiered([("1","Paper 1 (non-calculator)"),("2","Paper 2 (calculator)"),("3","Paper 3 (calculator)")], 80)),
 ("edexcel","maths"): (Y17, tiered([("1","Paper 1 (non-calculator)"),("2","Paper 2 (calculator)"),("3","Paper 3 (calculator)")], 80)),
 ("ocr","maths"): (Y17, [{"code":str(i),"name":f"Paper {i}","tier":"Foundation" if i<=3 else "Higher","maxMarks":100} for i in range(1,7)]),
 ("eduqas","maths"): (Y17, tiered([("1","Component 1 (non-calculator)"),("2","Component 2 (calculator)")], None)),
 ("aqa","english-language"): (Y17, untiered([("1","Paper 1: Explorations in creative reading and writing",80),("2","Paper 2: Writers' viewpoints and perspectives",80)])),
 ("aqa","english-literature"): (Y17, untiered([("1","Paper 1: Shakespeare and the 19th-century novel",64),("2","Paper 2: Modern texts and poetry",96)])),
 ("aqa","biology"): (Y18, tiered([("1","Paper 1"),("2","Paper 2")], 100)),
 ("aqa","chemistry"): (Y18, tiered([("1","Paper 1"),("2","Paper 2")], 100)),
 ("aqa","physics"): (Y18, tiered([("1","Paper 1"),("2","Paper 2")], 100)),
 ("aqa","combined-science"): (Y18, tiered([("B1","Biology paper 1"),("B2","Biology paper 2"),("C1","Chemistry paper 1"),("C2","Chemistry paper 2"),("P1","Physics paper 1"),("P2","Physics paper 2")], 70)),
}
for (board, subject), (years, papers) in CATALOGUE.items():
    d = os.path.join(ROOT, board); os.makedirs(d, exist_ok=True)
    json.dump({"subject": subject, "board": board, "link": LINKS[board], "series": [{"year": y, "season": "June"} for y in years], "papers": papers},
              open(os.path.join(d, f"{subject}.json"), "w"), indent=2)
json.dump(LINKS, open(os.path.join(ROOT, "links.json"), "w"), indent=2)
print(len(CATALOGUE), "catalogues")
