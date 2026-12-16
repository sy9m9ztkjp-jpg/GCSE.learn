# One-off generator for the starter question bank. Questions are ORIGINAL,
# written to match GCSE specifications; they are not copied from exam papers.
# Each mark-scheme line is worth exactly one mark, so students can self-mark.
import json, os
ROOT = os.path.join(os.path.dirname(__file__), "..", "content", "questions")

def q(id, tier, diff, calc, parts, solution=None):
    out = {"id": id, "tier": tier, "difficulty": diff, "calculator": calc, "parts": parts}
    if solution: out["solution"] = solution
    for p in parts:
        assert p["marks"] == len(p["markScheme"]), (id, p)
    return out

def part(text, answer, ms, label=None):
    p = {"text": text, "marks": len(ms), "answer": answer, "markScheme": ms}
    if label: p["label"] = label
    return p

M = {
"structure-and-calculation": [
 q("m-sc-1","foundation",1,False,[part("Write 360 as a product of its prime factors.","2³ × 3² × 5",
   ["M1 A correct method, such as a factor tree or repeated division, with at least two correct steps","A1 2³ × 3² × 5 (accept 2 × 2 × 2 × 3 × 3 × 5)"])],
   ["360 = 2 × 180 = 2 × 2 × 90 = 2 × 2 × 2 × 45","45 = 3 × 3 × 5","So 360 = 2³ × 3² × 5"]),
 q("m-sc-2","both",2,False,[part("Find the highest common factor (HCF) and the lowest common multiple (LCM) of 84 and 120.","HCF = 12, LCM = 840",
   ["M1 Writes both numbers as products of primes: 84 = 2² × 3 × 7 and 120 = 2³ × 3 × 5","A1 HCF = 12","A1 LCM = 840"])],
   ["84 = 2² × 3 × 7 and 120 = 2³ × 3 × 5","HCF: the primes they share, using the lowest powers: 2² × 3 = 12","LCM: every prime, using the highest powers: 2³ × 3 × 5 × 7 = 840"]),
 q("m-sc-3","higher",3,False,[part("Work out (4.5 × 10⁵) × (3 × 10⁻²). Give your answer in standard form.","1.35 × 10⁴",
   ["M1 13.5 × 10³ or 13 500","A1 1.35 × 10⁴"])],
   ["Multiply the numbers: 4.5 × 3 = 13.5","Add the powers: 10⁵ × 10⁻² = 10³","13.5 × 10³ is not in standard form, so write it as 1.35 × 10⁴"]),
],
"fractions-decimals-and-percentages": [
 q("m-fdp-1","foundation",1,False,[part("Work out 2/3 + 1/4. Give your answer as a fraction in its simplest form.","11/12",
   ["M1 Writes both fractions over a common denominator, e.g. 8/12 + 3/12","A1 11/12"])]),
 q("m-fdp-2","both",2,True,[part("A laptop costs £640. In a sale the price is reduced by 15%. Work out the sale price.","£544",
   ["M1 640 × 0.85, or 640 − (0.15 × 640)","A1 £544"])]),
 q("m-fdp-3","higher",3,True,[part("After a 20% increase, the price of a ticket is £78. Work out the price before the increase.","£65",
   ["M1 78 ÷ 1.2","A1 £65"])],
   ["The new price is 120% of the original, so the multiplier is 1.2","Original = 78 ÷ 1.2 = £65","Check: 65 × 1.2 = 78. (Taking 20% off £78 gives £62.40, which is wrong.)"]),
],
"measures-and-accuracy": [
 q("m-ma-1","foundation",1,True,[part("Round 0.04786 to 2 significant figures.","0.048",["B1 0.048"])]),
 q("m-ma-2","higher",3,True,[part("A rectangle is 8.4 cm long and 5.2 cm wide. Both lengths are measured to the nearest 0.1 cm. Work out the upper bound for the area of the rectangle.","44.3625 cm²",
   ["M1 Uses both upper bounds, 8.45 and 5.25","A1 44.3625 cm²"])]),
],
"notation-vocabulary-and-manipulation": [
 q("m-nvm-1","foundation",1,False,[part("Expand and simplify 3(x + 4) − 2(x − 1).","x + 14",
   ["M1 3x + 12 − 2x + 2 (three of the four terms correct)","A1 x + 14"])]),
 q("m-nvm-2","both",2,False,[part("Factorise fully 6x² − 9x.","3x(2x − 3)",
   ["M1 A correct partial factorisation, e.g. 3(2x² − 3x) or x(6x − 9)","A1 3x(2x − 3)"])]),
 q("m-nvm-3","higher",2,False,[part("Expand and simplify (x + 5)(x − 3).","x² + 2x − 15",
   ["M1 Four terms with at least three correct: x² − 3x + 5x − 15","A1 x² + 2x − 15"])]),
],
"graphs": [
 q("m-gr-1","both",1,False,[part("Write down the gradient and the y-intercept of the line y = 3x − 7.","Gradient 3, y-intercept −7",
   ["B1 Gradient = 3","B1 y-intercept = −7, or (0, −7)"])]),
 q("m-gr-2","both",2,False,[part("Find the equation of the straight line through the points (1, 4) and (3, 10).","y = 3x + 1",
   ["M1 Gradient = (10 − 4) ÷ (3 − 1)","M1 Substitutes a point into y = 3x + c to find c","A1 y = 3x + 1"])]),
 q("m-gr-3","higher",3,False,[part("Find the equation of the line that is perpendicular to y = 2x + 3 and passes through the point (4, 1).","y = −½x + 3",
   ["M1 Perpendicular gradient = −½","M1 1 = −½ × 4 + c","A1 y = −½x + 3"])]),
],
"solving-equations-and-inequalities": [
 q("m-sei-1","foundation",1,False,[part("Solve 4x + 7 = 31.","x = 6",["M1 4x = 24","A1 x = 6"])]),
 q("m-sei-2","both",2,False,[part("Solve the simultaneous equations 2x + y = 11 and x − y = 1.","x = 4, y = 3",
   ["M1 Adds the equations to eliminate y: 3x = 12","A1 x = 4","A1 y = 3"])],
   ["The y terms have opposite signs, so add the equations: 3x = 12, so x = 4","Substitute into x − y = 1: 4 − y = 1, so y = 3","Check in 2x + y = 11: 8 + 3 = 11"]),
 q("m-sei-3","higher",3,True,[part("Solve x² − 4x − 7 = 0. Give your answers correct to 2 decimal places.","x = 5.32 or x = −1.32",
   ["M1 Correct substitution into the quadratic formula: (4 ± √(16 + 28)) ÷ 2","A1 x = 5.32","A1 x = −1.32"])],
   ["a = 1, b = −4, c = −7","b² − 4ac = 16 + 28 = 44","x = (4 ± √44) ÷ 2 = 2 ± √11","x = 5.32 or x = −1.32 (2 d.p.)"]),
],
"sequences": [
 q("m-seq-1","foundation",1,False,[part("Here are the first four terms of a sequence: 5, 9, 13, 17. Find an expression for the nth term.","4n + 1",
   ["M1 4n seen","A1 4n + 1"])]),
 q("m-seq-2","higher",3,False,[part("Find the nth term of the quadratic sequence 3, 9, 19, 33, 51.","2n² + 1",
   ["M1 Second difference of 4, giving 2n²","M1 Subtracts 2n² from each term to get 1, 1, 1, …","A1 2n² + 1"])],
   ["First differences: 6, 10, 14, 18. Second difference: 4","Half the second difference gives the n² coefficient: 2n²","Sequence − 2n² = 1, 1, 1, 1, 1, so the nth term is 2n² + 1"]),
],
"ratio-proportion-and-rates-of-change": [
 q("m-rp-1","foundation",1,False,[part("Share £84 in the ratio 3 : 4.","£36 and £48",["M1 84 ÷ 7 = 12","A1 £36 and £48"])]),
 q("m-rp-2","both",2,True,[part("6 pencils cost £2.10. Work out the cost of 10 pencils.","£3.50",["M1 2.10 ÷ 6 = 0.35","A1 £3.50"])]),
 q("m-rp-3","higher",3,False,[part("y is inversely proportional to x. When x = 4, y = 15. Find the value of y when x = 10.","y = 6",
   ["M1 y = k ÷ x","M1 k = 60","A1 y = 6"])]),
],
"properties-and-constructions": [
 q("m-pc-1","foundation",1,False,[part("Work out the size of each interior angle of a regular hexagon.","120°",
   ["M1 Exterior angle = 360 ÷ 6 = 60°, or (6 − 2) × 180 ÷ 6","A1 120°"])]),
 q("m-pc-2","both",2,False,[part("The interior angles of a polygon add up to 1440°. How many sides does the polygon have?","10",
   ["M1 (n − 2) × 180 = 1440","A1 10"])]),
],
"mensuration-and-calculation": [
 q("m-mc-1","foundation",1,True,[part("A circle has a radius of 6 cm. Work out its area. Give your answer to 1 decimal place.","113.1 cm²",
   ["M1 π × 6²","A1 113.1 cm²"])]),
 q("m-mc-2","both",2,True,[part("A right-angled triangle has two shorter sides of 9 cm and 12 cm. Work out the length of the hypotenuse.","15 cm",
   ["M1 9² + 12² = 225","A1 15 cm"])]),
 q("m-mc-3","higher",3,True,[part("In a right-angled triangle, the side opposite angle x is 7 cm and the hypotenuse is 12 cm. Work out the size of angle x to 1 decimal place.","35.7°",
   ["M1 sin x = 7 ÷ 12","A1 35.7°"])]),
],
"vectors": [
 q("m-vec-1","higher",2,False,[part("a and b are column vectors. a has top number 3 and bottom number −1. b has top number −2 and bottom number 5. Work out 2a + b.","Top 4, bottom 3",
   ["M1 2a: top 6, bottom −2","A1 Top 4, bottom 3"])]),
],
"probability": [
 q("m-pr-1","foundation",1,False,[part("The probability that a spinner lands on red is 0.35. Work out the probability that it does not land on red.","0.65",["B1 0.65"])]),
 q("m-pr-2","both",2,False,[part("A bag contains 5 red counters and 3 blue counters. A counter is taken at random and put back. A second counter is then taken at random. Work out the probability that both counters are blue.","9/64",
   ["M1 3/8 × 3/8","A1 9/64"])]),
 q("m-pr-3","higher",3,False,[part("The same bag holds 5 red and 3 blue counters. This time two counters are taken at random without replacement. Work out the probability that both are blue.","3/28",
   ["M1 3/8 × 2/7","A1 3/28 (accept 6/56)"])],
   ["First counter: 3 blue out of 8","Without replacement there are now 2 blue out of 7","3/8 × 2/7 = 6/56 = 3/28"]),
],
"statistics": [
 q("m-st-1","foundation",1,False,[part("Here are six numbers: 4, 8, 6, 5, 9, 4. Find the mean, the median and the range.","Mean 6, median 5.5, range 5",
   ["B1 Mean = 6","B1 Median = 5.5","B1 Range = 5"])]),
 q("m-st-2","both",2,False,[part("The mean of five numbers is 12. Four of the numbers are 9, 15, 10 and 14. Find the fifth number.","12",
   ["M1 5 × 12 = 60","A1 12"])]),
],
}
def dump(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w").write(json.dumps(data, indent=2, ensure_ascii=False) + "\n")

for topic, qs in M.items():
    dump(os.path.join(ROOT, "maths", "all", f"{topic}.json"), qs)

dump(os.path.join(ROOT, "biology", "aqa", "cell-biology.json"), [
 q("b-cb-1","both",1,False,[part("Name the part of a plant cell where photosynthesis takes place.","Chloroplast",["B1 Chloroplast(s)"])]),
 q("b-cb-2","both",2,True,[part("The image of a cell seen through a microscope is 12 mm long. The magnification is × 400. Calculate the real length of the cell in micrometres (µm).","30 µm",
   ["M1 12 ÷ 400","M1 0.03 mm","A1 30 µm"])]),
 q("b-cb-3","both",3,False,[part("Root hair cells contain many mitochondria. Explain why.","They need lots of energy for active transport of mineral ions.",
   ["B1 Root hair cells absorb mineral ions by active transport","B1 Ions move against the concentration gradient (from dilute soil water into the cell)","B1 This needs energy, released by respiration in the mitochondria"])]),
])
dump(os.path.join(ROOT, "chemistry", "aqa", "atomic-structure-and-the-periodic-table.json"), [
 q("c-as-1","both",1,False,[part("An atom of fluorine has atomic number 9 and mass number 19. Give the number of protons, neutrons and electrons in the atom.","9 protons, 10 neutrons, 9 electrons",
   ["B1 9 protons and 9 electrons","B1 10 neutrons"])]),
 q("c-as-2","both",2,True,[part("Copper has two isotopes: 69% is copper-63 and 31% is copper-65. Calculate the relative atomic mass of copper. Give your answer to 1 decimal place.","63.6",
   ["M1 (63 × 69 + 65 × 31) ÷ 100","A1 63.6"])]),
 q("c-as-3","both",3,False,[part("Explain why the alkali metals get more reactive further down group 1.","The outer electron is further from the nucleus, so it is attracted less strongly and is lost more easily.",
   ["B1 The atoms get bigger / have more shells, so the outer electron is further from the nucleus","B1 The attraction between the nucleus and the outer electron is weaker","B1 So the outer electron is lost more easily"])]),
])
print("questions written")
