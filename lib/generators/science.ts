/**
 * Science calculation generators (AQA equations). Like the maths bank, each
 * template computes its own answer and mark scheme from the numbers it
 * picks, so every version is correct. Uses g = 9.8 N/kg as on the AQA
 * physics equation sheet.
 */
import type { BankQuestion, QuestionPart, Tier } from "@/lib/practice-types";

const SEEDS = 20;
function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
type R = () => number;
const ri = (r: R, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const pick = <T,>(r: R, xs: readonly T[]) => xs[Math.floor(r() * xs.length)];
/** Exact if whole, otherwise 3 significant figures (with a note to say so). */
function nice(x: number) {
  if (Number.isInteger(x)) return { v: String(x), sf: false };
  const n = Number(x.toPrecision(3));
  return { v: String(n), sf: n !== x };
}
const part = (text: string, answer: string, markScheme: string[]): QuestionPart => ({ text, answer, markScheme, marks: markScheme.length });

interface Template {
  id: string;
  subject: "physics" | "chemistry" | "biology";
  topic: string;
  tier: Tier;
  difficulty: 1 | 2 | 3;
  make: (r: R) => { parts: QuestionPart[]; solution?: string[] };
}

/** Standard "substitute, then answer" question for one equation. */
function calc(question: string, sub: string, value: number, unit: string, extra: string[] = []) {
  const a = nice(value);
  const q = a.sf ? `${question} Give your answer to 3 significant figures.` : question;
  const ans = unit === "%" ? `${a.v}%` : `${a.v} ${unit}`.trim();
  return { parts: [part(q, ans, [...extra, `M1 ${sub}`, `A1 ${ans}`])] };
}

const T: Template[] = [
  // ---------- Physics: energy ----------
  { id: "ke", subject: "physics", topic: "energy", tier: "both", difficulty: 1, make: (r) => {
    const m = pick(r, [0.5, 2, 4, 5, 10, 60, 70, 800, 1200]), v = ri(r, 2, 30);
    return calc(`An object of mass ${m} kg moves at ${v} m/s. Calculate its kinetic energy.`, `Eₖ = ½ × ${m} × ${v}²`, 0.5 * m * v * v, "J");
  } },
  { id: "gpe", subject: "physics", topic: "energy", tier: "both", difficulty: 1, make: (r) => {
    const m = pick(r, [0.2, 0.5, 1.5, 2, 5, 12, 45, 60]), h = ri(r, 2, 40);
    return calc(`A ${m} kg object is lifted ${h} m. Calculate the gravitational potential energy it gains. (g = 9.8 N/kg)`, `Eₚ = ${m} × 9.8 × ${h}`, m * 9.8 * h, "J");
  } },
  { id: "power", subject: "physics", topic: "energy", tier: "foundation", difficulty: 1, make: (r) => {
    const P = pick(r, [40, 60, 100, 250, 500, 1200, 2000]), t = ri(r, 5, 120);
    return calc(`A device transfers ${P * t} J of energy in ${t} s. Calculate its power.`, `P = ${P * t} ÷ ${t}`, P, "W");
  } },
  { id: "efficiency", subject: "physics", topic: "energy", tier: "both", difficulty: 2, make: (r) => {
    const total = ri(r, 4, 40) * 50, useful = Math.round(total * pick(r, [0.15, 0.2, 0.25, 0.3, 0.4, 0.45, 0.6, 0.75, 0.8, 0.9]));
    return calc(`A motor is supplied with ${total} J and transfers ${useful} J usefully. Calculate its efficiency as a percentage.`, `${useful} ÷ ${total} × 100`, (useful / total) * 100, "%");
  } },
  { id: "shc", subject: "physics", topic: "energy", tier: "both", difficulty: 2, make: (r) => {
    const m = pick(r, [0.2, 0.25, 0.5, 1, 1.5, 2]), dT = ri(r, 5, 60);
    return calc(`Calculate the energy needed to raise the temperature of ${m} kg of water by ${dT} °C. The specific heat capacity of water is 4200 J/kg °C.`, `ΔE = ${m} × 4200 × ${dT}`, m * 4200 * dT, "J");
  } },
  { id: "elastic", subject: "physics", topic: "energy", tier: "higher", difficulty: 2, make: (r) => {
    const k = ri(r, 10, 80) * 5, e = pick(r, [0.02, 0.04, 0.05, 0.1, 0.15, 0.2]);
    return calc(`A spring with spring constant ${k} N/m is stretched by ${e} m. Calculate the energy stored in the spring.`, `Eₑ = ½ × ${k} × ${e}²`, 0.5 * k * e * e, "J");
  } },
  // ---------- Physics: electricity ----------
  { id: "vir", subject: "physics", topic: "electricity", tier: "foundation", difficulty: 1, make: (r) => {
    const I = pick(r, [0.2, 0.5, 1.5, 2, 3, 4, 6]), R = ri(r, 2, 60), find = pick(r, ["V", "I", "R"] as const);
    if (find === "V") return calc(`A current of ${I} A flows through a ${R} Ω resistor. Calculate the potential difference across it.`, `V = ${I} × ${R}`, I * R, "V");
    if (find === "I") return calc(`A potential difference of ${+(I * R).toFixed(2)} V is across a ${R} Ω resistor. Calculate the current.`, `I = ${+(I * R).toFixed(2)} ÷ ${R}`, I, "A", ["M1 Rearranges V = IR to I = V ÷ R"]);
    return calc(`A current of ${I} A flows when the potential difference is ${+(I * R).toFixed(2)} V. Calculate the resistance.`, `R = ${+(I * R).toFixed(2)} ÷ ${I}`, R, "Ω", ["M1 Rearranges V = IR to R = V ÷ I"]);
  } },
  { id: "piv", subject: "physics", topic: "electricity", tier: "foundation", difficulty: 1, make: (r) => {
    const V = pick(r, [6, 12, 230]), I = pick(r, [0.5, 1.5, 2, 3, 5, 8, 10, 13]);
    return calc(`A ${V} V supply gives a current of ${I} A to an appliance. Calculate the power.`, `P = ${I} × ${V}`, I * V, "W");
  } },
  { id: "qit", subject: "physics", topic: "electricity", tier: "both", difficulty: 2, make: (r) => {
    const I = pick(r, [0.2, 0.4, 0.5, 1.2, 2, 3]), mins = ri(r, 1, 10);
    return calc(`A current of ${I} A flows for ${mins} minute${mins > 1 ? "s" : ""}. Calculate the charge that flows.`, `Q = ${I} × ${mins * 60}`, I * mins * 60, "C", [`M1 Converts the time to ${mins * 60} s`]);
  } },
  { id: "ept", subject: "physics", topic: "electricity", tier: "both", difficulty: 2, make: (r) => {
    const P = pick(r, [60, 100, 500, 800, 1000, 2000, 2500, 3000]), s = ri(r, 10, 300);
    return calc(`A ${P} W heater is switched on for ${s} s. Calculate the energy transferred.`, `E = ${P} × ${s}`, P * s, "J");
  } },
  { id: "pi2r", subject: "physics", topic: "electricity", tier: "higher", difficulty: 2, make: (r) => {
    const I = pick(r, [0.5, 1.5, 2, 3, 4, 5]), R = ri(r, 2, 50);
    return calc(`A current of ${I} A flows through a ${R} Ω resistor. Calculate the power.`, `P = ${I}² × ${R}`, I * I * R, "W");
  } },
  // ---------- Physics: particle model ----------
  { id: "density", subject: "physics", topic: "particle-model-of-matter", tier: "foundation", difficulty: 1, make: (r) => {
    const rho = pick(r, [0.8, 1, 2.7, 7.9, 8.9, 11.3, 19.3]), V = ri(r, 5, 80);
    return calc(`A block has a mass of ${+(rho * V).toFixed(1)} g and a volume of ${V} cm³. Calculate its density.`, `ρ = ${+(rho * V).toFixed(1)} ÷ ${V}`, rho, "g/cm³");
  } },
  { id: "latent", subject: "physics", topic: "particle-model-of-matter", tier: "both", difficulty: 2, make: (r) => {
    const m = pick(r, [0.1, 0.2, 0.25, 0.5, 1.5, 2]), [L, what] = pick(r, [[334000, "melt ice (specific latent heat of fusion 334 000 J/kg)"], [2260000, "boil water into steam (specific latent heat of vaporisation 2 260 000 J/kg)"]] as const);
    return calc(`Calculate the energy needed to ${what.replace("melt ice", `melt ${m} kg of ice`).replace("boil water", `turn ${m} kg of boiling water`)}.`, `E = ${m} × ${L}`, m * L, "J");
  } },
  // ---------- Physics: atomic structure ----------
  { id: "half-life", subject: "physics", topic: "atomic-structure", tier: "both", difficulty: 2, make: (r) => {
    const A0 = pick(r, [160, 240, 320, 480, 640, 800, 960]), hl = pick(r, [2, 3, 5, 6, 8, 10]), n = ri(r, 2, 4);
    return {
      parts: [part(`A radioactive sample has an activity of ${A0} Bq. Its half-life is ${hl} hours. Calculate its activity after ${hl * n} hours.`, `${A0 / 2 ** n} Bq`, [`M1 ${hl * n} ÷ ${hl} = ${n} half-lives`, `A1 ${A0 / 2 ** n} Bq`])],
      solution: [`${n} half-lives: ${Array.from({ length: n + 1 }, (_, i) => A0 / 2 ** i).join(" → ")} Bq.`],
    };
  } },
  // ---------- Physics: forces ----------
  { id: "weight", subject: "physics", topic: "forces", tier: "foundation", difficulty: 1, make: (r) => {
    const m = pick(r, [0.5, 2, 5, 12, 50, 65, 80]);
    return calc(`Calculate the weight of a ${m} kg mass on Earth. (g = 9.8 N/kg)`, `W = ${m} × 9.8`, m * 9.8, "N");
  } },
  { id: "fma", subject: "physics", topic: "forces", tier: "both", difficulty: 1, make: (r) => {
    const m = pick(r, [2, 5, 60, 80, 900, 1200, 1500]), a = pick(r, [0.5, 1.5, 2, 3, 4, 6]);
    return pick(r, [0, 1]) === 0
      ? calc(`A ${m} kg object accelerates at ${a} m/s². Calculate the resultant force on it.`, `F = ${m} × ${a}`, m * a, "N")
      : calc(`A resultant force of ${m * a} N acts on a ${m} kg object. Calculate its acceleration.`, `a = ${m * a} ÷ ${m}`, a, "m/s²", ["M1 Rearranges F = ma to a = F ÷ m"]);
  } },
  { id: "work", subject: "physics", topic: "forces", tier: "foundation", difficulty: 1, make: (r) => {
    const F = ri(r, 5, 400), s = pick(r, [0.5, 2, 3, 5, 12, 20]);
    return calc(`A force of ${F} N pushes a box ${s} m. Calculate the work done.`, `W = ${F} × ${s}`, F * s, "J");
  } },
  { id: "accel", subject: "physics", topic: "forces", tier: "both", difficulty: 2, make: (r) => {
    const u = ri(r, 0, 10), a = pick(r, [0.5, 1, 2, 2.5, 3, 4]), t = ri(r, 2, 10);
    return calc(`A cyclist speeds up from ${u} m/s to ${u + a * t} m/s in ${t} s. Calculate the acceleration.`, `a = (${u + a * t} − ${u}) ÷ ${t}`, a, "m/s²");
  } },
  { id: "hooke", subject: "physics", topic: "forces", tier: "both", difficulty: 2, make: (r) => {
    const k = ri(r, 10, 60) * 5, e = pick(r, [0.02, 0.04, 0.05, 0.08, 0.1, 0.12]);
    return calc(`A spring has a spring constant of ${k} N/m. Calculate the force needed to stretch it by ${e} m.`, `F = ${k} × ${e}`, k * e, "N");
  } },
  { id: "momentum", subject: "physics", topic: "forces", tier: "higher", difficulty: 2, make: (r) => {
    const m = pick(r, [0.15, 2, 60, 70, 800, 1200]), v = ri(r, 2, 30);
    return calc(`Calculate the momentum of a ${m} kg object moving at ${v} m/s.`, `p = ${m} × ${v}`, m * v, "kg m/s");
  } },
  // ---------- Physics: waves ----------
  { id: "wave-speed", subject: "physics", topic: "waves", tier: "foundation", difficulty: 1, make: (r) => {
    const f = pick(r, [2, 5, 50, 200, 340, 500, 1000]), lam = pick(r, [0.2, 0.5, 0.68, 1.5, 2, 4]);
    return pick(r, [0, 1]) === 0
      ? calc(`A wave has a frequency of ${f} Hz and a wavelength of ${lam} m. Calculate its speed.`, `v = ${f} × ${lam}`, f * lam, "m/s")
      : calc(`A wave travels at ${+(f * lam).toFixed(2)} m/s with a frequency of ${f} Hz. Calculate its wavelength.`, `λ = ${+(f * lam).toFixed(2)} ÷ ${f}`, lam, "m", ["M1 Rearranges v = fλ to λ = v ÷ f"]);
  } },
  // ---------- Chemistry ----------
  { id: "mr", subject: "chemistry", topic: "quantitative-chemistry", tier: "both", difficulty: 1, make: (r) => {
    const [f, mr, sum] = pick(r, [
      ["H₂O", 18, "(2 × 1) + 16"], ["CO₂", 44, "12 + (2 × 16)"], ["NaCl", 58.5, "23 + 35.5"], ["CaCO₃", 100, "40 + 12 + (3 × 16)"],
      ["H₂SO₄", 98, "(2 × 1) + 32 + (4 × 16)"], ["NaOH", 40, "23 + 16 + 1"], ["MgO", 40, "24 + 16"], ["CH₄", 16, "12 + (4 × 1)"],
      ["NH₃", 17, "14 + (3 × 1)"], ["HCl", 36.5, "1 + 35.5"], ["C₆H₁₂O₆", 180, "(6 × 12) + (12 × 1) + (6 × 16)"], ["Fe₂O₃", 160, "(2 × 56) + (3 × 16)"],
    ] as const);
    return { parts: [part(`Calculate the relative formula mass (Mr) of ${f}. Relative atomic masses (Ar): H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, S = 32, Cl = 35.5, Ca = 40, Fe = 56.`, `${mr}`, [`M1 ${sum}`, `A1 ${mr}`])] };
  } },
  { id: "moles", subject: "chemistry", topic: "quantitative-chemistry", tier: "higher", difficulty: 2, make: (r) => {
    const [f, mr] = pick(r, [["water (H₂O)", 18], ["carbon dioxide (CO₂)", 44], ["sodium hydroxide (NaOH)", 40], ["calcium carbonate (CaCO₃)", 100], ["magnesium oxide (MgO)", 40], ["methane (CH₄)", 16]] as const);
    const n = pick(r, [0.1, 0.25, 0.5, 1.5, 2, 2.5, 3]);
    return calc(`Calculate the number of moles in ${+(mr * n).toFixed(2)} g of ${f}. (Mr = ${mr})`, `${+(mr * n).toFixed(2)} ÷ ${mr}`, n, "mol");
  } },
  { id: "concentration", subject: "chemistry", topic: "quantitative-chemistry", tier: "both", difficulty: 2, make: (r) => {
    const vol = pick(r, [50, 100, 200, 250, 500]), conc = pick(r, [4, 8, 10, 20, 25, 40, 50]);
    return calc(`${(conc * vol) / 1000} g of solute is dissolved to make ${vol} cm³ of solution. Calculate the concentration in g/dm³.`, `${(conc * vol) / 1000} ÷ ${vol / 1000}`, conc, "g/dm³", [`M1 Converts ${vol} cm³ to ${vol / 1000} dm³`]);
  } },
  { id: "percent-mass", subject: "chemistry", topic: "quantitative-chemistry", tier: "both", difficulty: 2, make: (r) => {
    const [el, f, part_, mr] = pick(r, [["oxygen", "CO₂", 32, 44], ["carbon", "CO₂", 12, 44], ["calcium", "CaCO₃", 40, 100], ["hydrogen", "H₂O", 2, 18], ["iron", "Fe₂O₃", 112, 160], ["sodium", "NaCl", 23, 58.5]] as const);
    const pc = Number(((part_ / mr) * 100).toFixed(1));
    return { parts: [part(`Calculate the percentage by mass of ${el} in ${f}. (Mr of ${f} = ${mr}) Give your answer to 1 decimal place.`, `${pc}%`, [`M1 ${part_} ÷ ${mr} × 100`, `A1 ${pc}%`])] };
  } },
  { id: "rf", subject: "chemistry", topic: "chemical-analysis", tier: "both", difficulty: 1, make: (r) => {
    const front = ri(r, 60, 120) / 10, spot = Number(((front * ri(r, 15, 90)) / 100).toFixed(1));
    const rf = Number((spot / front).toFixed(2));
    return { parts: [part(`In a chromatogram, a spot moved ${spot} cm and the solvent front moved ${front} cm. Calculate the Rf value to 2 decimal places.`, `${rf}`, [`M1 ${spot} ÷ ${front}`, `A1 ${rf}`])] };
  } },
  { id: "ram", subject: "chemistry", topic: "atomic-structure-and-the-periodic-table", tier: "both", difficulty: 2, make: (r) => {
    const [el, m1, m2] = pick(r, [["chlorine", 35, 37], ["copper", 63, 65], ["bromine", 79, 81], ["lithium", 6, 7], ["boron", 10, 11], ["gallium", 69, 71]] as const);
    const p1 = ri(r, 20, 90), ram = Number(((m1 * p1 + m2 * (100 - p1)) / 100).toFixed(1));
    return { parts: [part(`A sample of ${el} is ${p1}% ${el}-${m1} and ${100 - p1}% ${el}-${m2}. Calculate its relative atomic mass to 1 decimal place.`, `${ram}`, [`M1 (${m1} × ${p1} + ${m2} × ${100 - p1}) ÷ 100`, `A1 ${ram}`])] };
  } },
  // ---------- Biology ----------
  { id: "magnification", subject: "biology", topic: "cell-biology", tier: "both", difficulty: 2, make: (r) => {
    const realUm = pick(r, [10, 20, 25, 40, 50, 80, 100]), mag = pick(r, [100, 200, 400, 500, 1000, 1500]);
    const imgMm = (realUm * mag) / 1000;
    return pick(r, [0, 1]) === 0
      ? { parts: [part(`A cell is ${realUm} µm long. Its image is ${imgMm} mm long. Calculate the magnification.`, `× ${mag}`, [`M1 Converts to the same units: ${imgMm} mm = ${imgMm * 1000} µm`, `M1 ${imgMm * 1000} ÷ ${realUm}`, `A1 × ${mag}`])] }
      : { parts: [part(`The image of a cell is ${imgMm} mm long at a magnification of × ${mag}. Calculate the real length of the cell in µm.`, `${realUm} µm`, [`M1 ${imgMm} ÷ ${mag} = ${imgMm / mag} mm`, `M1 × 1000 to convert to µm`, `A1 ${realUm} µm`])] };
  } },
  { id: "osmosis-change", subject: "biology", topic: "cell-biology", tier: "both", difficulty: 2, make: (r) => {
    const start = ri(r, 20, 60) / 10, change = (ri(r, -25, 25) || 8) / 100;
    const end = Number((start * (1 + change)).toFixed(2));
    const pc = Number((((end - start) / start) * 100).toFixed(1));
    return { parts: [part(`In an osmosis practical, a potato cylinder's mass changed from ${start.toFixed(2)} g to ${end.toFixed(2)} g. Calculate the percentage change in mass to 1 decimal place.`, `${pc > 0 ? "+" : ""}${pc}%`, [`M1 (${end.toFixed(2)} − ${start.toFixed(2)}) ÷ ${start.toFixed(2)} × 100`, `A1 ${pc > 0 ? "+" : ""}${pc}% (${pc < 0 ? "a decrease" : "an increase"})`])] };
  } },
];

/** Every generated science question, keyed to AQA topics. */
export function generateScienceBank(titles: Record<string, string>): BankQuestion[] {
  const out: BankQuestion[] = [];
  T.forEach((t, ti) => {
    const seen = new Set<string>();
    for (let s = 1, kept = 0; s <= SEEDS * 4 && kept < SEEDS; s++) {
      const built = t.make(rng(s * 6151 + ti * 92821));
      const text = built.parts.map((p) => p.text).join("|");
      if (seen.has(text)) continue;
      seen.add(text);
      kept++;
      out.push({
        id: `gen-${t.subject}-${t.id}-${s}`,
        subject: t.subject,
        board: "all",
        topic: t.topic,
        topicTitle: titles[`${t.subject}/${t.topic}`] ?? t.topic,
        tier: t.tier,
        difficulty: t.difficulty,
        calculator: true,
        parts: built.parts,
        solution: built.solution,
      });
    }
  });
  return out;
}
