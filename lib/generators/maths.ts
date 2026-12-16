/**
 * Maths question generators.
 *
 * Each template builds an exam-style question from a seed: the numbers
 * change, and the answer, mark scheme and worked solution are computed in
 * code, so every version is correct by construction. 56 templates with up
 * to 20 versions each give over 1,000 questions covering every area of the GCSE maths
 * specification. To add more, add a template here; no content files needed.
 */
import type { BankQuestion, QuestionPart, Tier } from "@/lib/practice-types";

export const SEEDS_PER_TEMPLATE = 20;

// ---------- tiny helpers ----------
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
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const M = "−"; // proper minus sign
const num = (n: number) => (n < 0 ? `${M}${Math.abs(n)}` : `${n}`);
const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
const sup = (n: number) => String(n).split("").map((c) => SUP[c]).join("");
const r2 = (x: number) => Math.round(x * 100) / 100;
const dp = (x: number, d: number) => x.toFixed(d).replace(/^-/, "−");
const money = (x: number) => `£${x.toFixed(2)}`;
/** "3x", "x", "−x", "−3x" */
function term(c: number, v: string) {
  if (c === 1) return v;
  if (c === -1) return `${M}${v}`;
  return `${num(c)}${v}`;
}
/** Joins terms with proper signs: [[3,"x²"],[−2,"x"],[5,""]] → "3x² − 2x + 5" */
function poly(terms: [number, string][]) {
  const t = terms.filter(([c]) => c !== 0);
  if (!t.length) return "0";
  return t
    .map(([c, v], i) => {
      const abs = Math.abs(c);
      const body = v ? (abs === 1 ? v : `${abs}${v}`) : `${abs}`;
      if (i === 0) return c < 0 ? `${M}${body}` : body;
      return c < 0 ? ` ${M} ${body}` : ` + ${body}`;
    })
    .join("");
}
function frac(n: number, d: number) {
  const g = gcd(n, d);
  let a = n / g,
    b = d / g;
  if (b < 0) {
    a = -a;
    b = -b;
  }
  return b === 1 ? num(a) : `${num(a)}/${b}`;
}
const part = (text: string, answer: string, markScheme: string[]): QuestionPart => ({ text, answer, markScheme, marks: markScheme.length });

interface Built {
  parts: QuestionPart[];
  solution?: string[];
}
interface Template {
  id: string;
  topic: string;
  tier: Tier;
  difficulty: 1 | 2 | 3;
  calculator: boolean;
  make: (r: R) => Built;
}

// ---------- templates ----------
const T: Template[] = [
  // Number: structure and calculation
  {
    id: "prime-factors", topic: "structure-and-calculation", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      let e: number[], n: number;
      do {
        e = [ri(r, 1, 4), ri(r, 0, 3), ri(r, 0, 2), ri(r, 0, 1)];
        n = 2 ** e[0] * 3 ** e[1] * 5 ** e[2] * 7 ** e[3];
      } while (n < 24 || n > 1000 || e.reduce((a, b) => a + b) < 3);
      const ans = [2, 3, 5, 7].map((p, i) => (e[i] ? (e[i] > 1 ? `${p}${sup(e[i])}` : `${p}`) : "")).filter(Boolean).join(" × ");
      return { parts: [part(`Write ${n} as a product of its prime factors. Give your answer in index form.`, ans, ["M1 A correct method, such as a factor tree or repeated division, with at least two correct steps", `A1 ${ans}`])] };
    },
  },
  {
    id: "hcf-lcm", topic: "structure-and-calculation", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      let g: number, a: number, b: number;
      do {
        g = ri(r, 2, 12);
        a = ri(r, 2, 9);
        b = ri(r, 2, 9);
      } while (a === b || gcd(a, b) !== 1 || g * a > 150 || g * b > 150);
      const A = g * a, B = g * b;
      return {
        parts: [part(`Find the highest common factor (HCF) and the lowest common multiple (LCM) of ${A} and ${B}.`, `HCF = ${g}, LCM = ${g * a * b}`, ["M1 Writes both numbers as products of primes, or lists factors and multiples", `A1 HCF = ${g}`, `A1 LCM = ${g * a * b}`])],
        solution: [`HCF: the biggest number that divides both ${A} and ${B} is ${g}.`, `LCM = ${A} × ${B} ÷ HCF = ${A * B} ÷ ${g} = ${g * a * b}.`],
      };
    },
  },
  {
    id: "standard-form", topic: "structure-and-calculation", tier: "higher", difficulty: 2, calculator: false,
    make: (r) => {
      const a10 = ri(r, 12, 95), b = ri(r, 2, 9), p = ri(r, 3, 8), q = -ri(r, 1, 5);
      let mant = (a10 * b) / 10, e = p + q;
      while (mant >= 10) {
        mant /= 10;
        e += 1;
      }
      const m = String(Number(mant.toFixed(3)));
      const ans = `${m} × 10${sup(e)}`;
      return {
        parts: [part(`Work out (${a10 / 10} × 10${sup(p)}) × (${b} × 10${sup(q)}). Give your answer in standard form.`, ans, [`M1 ${Number(((a10 * b) / 10).toFixed(2))} × 10${sup(p + q)} or equivalent`, `A1 ${ans}`])],
        solution: [`Multiply the numbers: ${a10 / 10} × ${b} = ${Number(((a10 * b) / 10).toFixed(2))}.`, `Add the powers: 10${sup(p)} × 10${sup(q)} = 10${sup(p + q)}.`, `Adjust so the first number is between 1 and 10: ${ans}.`],
      };
    },
  },
  {
    id: "index-laws", topic: "structure-and-calculation", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const m = ri(r, 2, 9), n = ri(r, 2, 9), k = ri(r, 1, m + n - 2);
      const ans = m + n - k === 1 ? "x" : `x${sup(m + n - k)}`;
      return { parts: [part(`Simplify x${sup(m)} × x${sup(n)} ÷ x${sup(k)}.`, ans, [`M1 x${sup(m + n)} seen, or the powers added and subtracted correctly`, `A1 ${ans}`])] };
    },
  },
  // Fractions, decimals and percentages
  {
    id: "add-fractions", topic: "fractions-decimals-and-percentages", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      let b: number, d: number;
      do {
        b = ri(r, 2, 9);
        d = ri(r, 2, 9);
      } while (b === d);
      const a = ri(r, 1, b - 1), c = ri(r, 1, d - 1), op = pick(r, ["+", "−"] as const);
      const n = op === "+" ? a * d + c * b : a * d - c * b;
      const ans = frac(n, b * d);
      return { parts: [part(`Work out ${a}/${b} ${op} ${c}/${d}. Give your answer as a fraction in its simplest form.`, ans, [`M1 Both fractions over a common denominator, e.g. ${a * d}/${b * d} ${op} ${c * b}/${b * d}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "multiply-fractions", topic: "fractions-decimals-and-percentages", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const b = ri(r, 3, 9), d = ri(r, 3, 9), a = ri(r, 1, b - 1), c = ri(r, 1, d - 1), op = pick(r, ["×", "÷"] as const);
      const ans = op === "×" ? frac(a * c, b * d) : frac(a * d, b * c);
      return { parts: [part(`Work out ${a}/${b} ${op} ${c}/${d}. Give your answer in its simplest form.`, ans, [op === "×" ? "M1 Multiplies numerators and denominators" : `M1 ${a}/${b} × ${d}/${c}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "percentage-change", topic: "fractions-decimals-and-percentages", tier: "both", difficulty: 1, calculator: true,
    make: (r) => {
      const price = ri(r, 8, 180) * 5, pc = pick(r, [5, 10, 12, 15, 20, 25, 30, 35, 40]), up = r() < 0.5;
      const ans = money(price * (up ? 1 + pc / 100 : 1 - pc / 100));
      const item = pick(r, ["A bike", "A phone", "A coat", "A sofa", "A games console"]);
      return { parts: [part(`${item} costs £${price}. The price is ${up ? "increased" : "reduced"} by ${pc}%. Work out the new price.`, ans, [`M1 ${price} × ${Number((up ? 1 + pc / 100 : 1 - pc / 100).toFixed(2))}, or ${price} ${up ? "+" : "−"} ${pc}% of ${price}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "reverse-percentage", topic: "fractions-decimals-and-percentages", tier: "higher", difficulty: 3, calculator: true,
    make: (r) => {
      const orig = ri(r, 4, 80) * 5, pc = pick(r, [10, 15, 20, 25, 30, 40]), up = r() < 0.5;
      const mult = up ? 1 + pc / 100 : 1 - pc / 100;
      const now = r2(orig * mult);
      return {
        parts: [part(`After a ${pc}% ${up ? "increase" : "decrease"}, the price of a ticket is ${money(now)}. Work out the price before the change.`, `£${orig}`, [`M1 ${money(now)} ÷ ${Number(mult.toFixed(2))}`, `A1 £${orig}`])],
        solution: [`The new price is ${up ? 100 + pc : 100 - pc}% of the original, so the multiplier is ${Number(mult.toFixed(2))}.`, `Original = ${now} ÷ ${Number(mult.toFixed(2))} = £${orig}.`, `Don't work out ${pc}% of the new price: that's the most common mistake.`],
      };
    },
  },
  {
    id: "compound-interest", topic: "fractions-decimals-and-percentages", tier: "both", difficulty: 2, calculator: true,
    make: (r) => {
      const P = ri(r, 2, 20) * 250, rate = pick(r, [2, 2.5, 3, 3.5, 4, 5]), n = ri(r, 2, 5);
      const ans = money(P * (1 + rate / 100) ** n);
      return { parts: [part(`£${P} is invested for ${n} years at ${rate}% compound interest per year. Work out the value of the investment after ${n} years.`, ans, [`M1 ${P} × ${1 + rate / 100}${sup(n)}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "fraction-of-amount", topic: "fractions-decimals-and-percentages", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const d = ri(r, 3, 9), n = ri(r, 1, d - 1), amt = d * ri(r, 3, 40);
      return { parts: [part(`Work out ${n}/${d} of ${amt}.`, `${(amt / d) * n}`, [`M1 ${amt} ÷ ${d} = ${amt / d}`, `A1 ${(amt / d) * n}`])] };
    },
  },
  // Measures and accuracy
  {
    id: "sig-figs", topic: "measures-and-accuracy", tier: "foundation", difficulty: 1, calculator: true,
    make: (r) => {
      // Regenerate until the rounded value shows exactly k significant figures.
      for (;;) {
        const k = ri(r, 1, 3), mag = ri(r, -3, 4), x = (ri(r, 1000, 9999) / 1000) * 10 ** mag;
        const rounded = Number(x.toPrecision(k));
        const shown = rounded >= 1 ? String(Math.round(rounded)) : String(rounded);
        const digits = shown.replace(/^0\.0*/, "").replace(".", "").replace(/0+$/, "");
        if (rounded >= 1 ? digits.length <= k : digits.length === k) {
          const xs = Number(x.toPrecision(5)).toString();
          return { parts: [part(`Round ${xs} to ${k} significant figure${k > 1 ? "s" : ""}.`, shown, [`B1 ${shown}`])] };
        }
      }
    },
  },
  {
    id: "error-interval", topic: "measures-and-accuracy", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const [unit, label, d] = pick(r, [[1, "the nearest whole number", 1], [0.1, "1 decimal place", 2], [10, "the nearest 10", 0]] as const);
      const L = Number((ri(r, 20, 900) * unit).toFixed(1));
      const lo = Number((L - unit / 2).toFixed(d)), hi = Number((L + unit / 2).toFixed(d));
      return { parts: [part(`A length, x cm, is ${L} cm correct to ${label}. Write down the error interval for x.`, `${lo} ≤ x < ${hi}`, [`B1 ${lo} as the lower bound`, `B1 ${hi} as the upper bound, with ≤ and < used correctly`])] };
    },
  },
  {
    id: "upper-bound-area", topic: "measures-and-accuracy", tier: "higher", difficulty: 3, calculator: true,
    make: (r) => {
      const a = ri(r, 30, 150) / 10, b = ri(r, 20, 90) / 10;
      const ub = (a + 0.05) * (b + 0.05);
      const ans = `${Number(ub.toFixed(4))} cm²`;
      return { parts: [part(`A rectangle measures ${a} cm by ${b} cm, both correct to 1 decimal place. Work out the upper bound for its area.`, ans, [`M1 ${Number((a + 0.05).toFixed(2))} × ${Number((b + 0.05).toFixed(2))}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "speed", topic: "measures-and-accuracy", tier: "foundation", difficulty: 1, calculator: true,
    make: (r) => {
      const speed = ri(r, 20, 80), mins = pick(r, [30, 45, 90, 120, 150]);
      const dist = (speed * mins) / 60;
      return { parts: [part(`A car travels ${dist} km in ${mins} minutes. Work out its average speed in km/h.`, `${speed} km/h`, [`M1 ${dist} ÷ ${mins / 60}`, `A1 ${speed} km/h`])] };
    },
  },
  // Algebra: notation, vocabulary and manipulation
  {
    id: "expand-simplify", topic: "notation-vocabulary-and-manipulation", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const a = ri(r, 2, 6), b = ri(r, -9, 9) || 4, c = pick(r, [-5, -4, -3, -2, 2, 3, 4, 5]), d = ri(r, -9, 9) || -2;
      const ans = poly([[a + c, "x"], [a * b + c * d, ""]]);
      const q = `${a}(${poly([[1, "x"], [b, ""]])}) ${c < 0 ? M : "+"} ${Math.abs(c)}(${poly([[1, "x"], [d, ""]])})`;
      return { parts: [part(`Expand and simplify ${q}.`, ans, [`M1 ${poly([[a, "x"], [a * b, ""], [c, "x"], [c * d, ""]])} (three of the four terms correct)`, `A1 ${ans}`])] };
    },
  },
  {
    id: "factorise-common", topic: "notation-vocabulary-and-manipulation", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      let m: number, n: number;
      do {
        m = ri(r, 2, 7);
        n = ri(r, -9, 9);
      } while (n === 0 || gcd(m, n) !== 1);
      const k = ri(r, 2, 6);
      const ans = `${k}x(${poly([[m, "x"], [n, ""]])})`;
      return { parts: [part(`Factorise fully ${poly([[k * m, "x²"], [k * n, "x"]])}.`, ans, ["M1 A correct partial factorisation, taking out a number or x", `A1 ${ans}`])] };
    },
  },
  {
    id: "expand-double", topic: "notation-vocabulary-and-manipulation", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const a = ri(r, -9, 9) || 3, b = ri(r, -9, 9) || -5;
      const ans = poly([[1, "x²"], [a + b, "x"], [a * b, ""]]);
      return { parts: [part(`Expand and simplify (${poly([[1, "x"], [a, ""]])})(${poly([[1, "x"], [b, ""]])}).`, ans, [`M1 Four terms with at least three correct: x² ${poly([[b, "x"]]).startsWith(M) ? "" : "+ "}${poly([[b, "x"], [a, "x"], [a * b, ""]])}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "factorise-quadratic", topic: "notation-vocabulary-and-manipulation", tier: "higher", difficulty: 2, calculator: false,
    make: (r) => {
      let a: number, b: number;
      do {
        a = ri(r, -9, 9);
        b = ri(r, -9, 9);
      } while (a === 0 || b === 0 || a + b === 0);
      const ans = `(${poly([[1, "x"], [a, ""]])})(${poly([[1, "x"], [b, ""]])})`;
      return { parts: [part(`Factorise ${poly([[1, "x²"], [a + b, "x"], [a * b, ""]])}.`, ans, [`M1 Two numbers that multiply to ${num(a * b)} and add to ${num(a + b)}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "substitution", topic: "notation-vocabulary-and-manipulation", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const p = ri(r, 2, 5), q = ri(r, 2, 6), x = ri(r, -4, 6) || 2, y = ri(r, -5, 8) || 3;
      const val = p * x * x - q * y;
      return { parts: [part(`Work out the value of ${p}x² ${M} ${q}y when x = ${num(x)} and y = ${num(y)}.`, num(val), [`M1 ${p} × ${x < 0 ? `(${num(x)})` : x}² ${M} ${q} × ${y < 0 ? `(${num(y)})` : y}`, `A1 ${num(val)}`])] };
    },
  },
  // Graphs
  {
    id: "gradient-intercept", topic: "graphs", tier: "both", difficulty: 1, calculator: false,
    make: (r) => {
      const m = ri(r, -6, 8) || 2, c = ri(r, -9, 9) || 5;
      return { parts: [part(`Write down the gradient and the y-intercept of the line y = ${poly([[m, "x"], [c, ""]])}.`, `Gradient ${num(m)}, y-intercept ${num(c)}`, [`B1 Gradient = ${num(m)}`, `B1 y-intercept = ${num(c)}, or (0, ${num(c)})`])] };
    },
  },
  {
    id: "line-two-points", topic: "graphs", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const m = ri(r, -4, 5) || 3, c = ri(r, -6, 8), x1 = ri(r, -3, 2), x2 = x1 + ri(r, 1, 4);
      const y1 = m * x1 + c, y2 = m * x2 + c;
      const ans = `y = ${poly([[m, "x"], [c, ""]])}`;
      return {
        parts: [part(`Find the equation of the straight line through (${num(x1)}, ${num(y1)}) and (${num(x2)}, ${num(y2)}).`, ans, [`M1 Gradient = (${num(y2)} ${M} ${y1 < 0 ? `(${num(y1)})` : y1}) ÷ (${num(x2)} ${M} ${x1 < 0 ? `(${num(x1)})` : x1})`, "M1 Substitutes a point to find c", `A1 ${ans}`])],
        solution: [`Gradient = ${y2 - y1} ÷ ${x2 - x1} = ${num(m)}.`, `Using (${num(x1)}, ${num(y1)}): ${num(y1)} = ${num(m)} × ${x1 < 0 ? `(${num(x1)})` : x1} + c, so c = ${num(c)}.`, ans],
      };
    },
  },
  {
    id: "perpendicular", topic: "graphs", tier: "higher", difficulty: 3, calculator: false,
    make: (r) => {
      const m = pick(r, [-4, -3, -2, 2, 3, 4]), c0 = ri(r, -5, 5), x0 = m * ri(r, -2, 2) || m, y0 = ri(r, -6, 6);
      const c = y0 + x0 / m; // perpendicular gradient −1/m
      const g = m > 0 ? `${M}1/${m}` : `1/${-m}`;
      const ans = `y = ${m > 0 ? M : ""}(1/${Math.abs(m)})x${c === 0 ? "" : ` ${c < 0 ? M : "+"} ${Math.abs(c)}`}`;
      return { parts: [part(`Find the equation of the line perpendicular to y = ${poly([[m, "x"], [c0, ""]])} that passes through (${num(x0)}, ${num(y0)}).`, ans, [`M1 Perpendicular gradient = ${g}`, `M1 ${num(y0)} = ${g} × ${x0 < 0 ? `(${num(x0)})` : x0} + c`, `A1 ${ans}`])] };
    },
  },
  // Solving equations and inequalities
  {
    id: "linear-equation", topic: "solving-equations-and-inequalities", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const a = ri(r, 2, 9), x = ri(r, -6, 12), b = ri(r, -15, 20) || 7;
      return { parts: [part(`Solve ${poly([[a, "x"], [b, ""]])} = ${num(a * x + b)}.`, `x = ${num(x)}`, [`M1 ${a}x = ${num(a * x)}`, `A1 x = ${num(x)}`])] };
    },
  },
  {
    id: "unknowns-both-sides", topic: "solving-equations-and-inequalities", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      let a: number, c: number;
      do {
        a = ri(r, 2, 9);
        c = ri(r, 1, 8);
      } while (a === c);
      const x = ri(r, -5, 10), b = ri(r, -12, 12), d = a * x + b - c * x;
      return { parts: [part(`Solve ${poly([[a, "x"], [b, ""]])} = ${poly([[c, "x"], [d, ""]])}.`, `x = ${num(x)}`, [`M1 ${term(a - c, "x")} = ${num(d - b)}, collecting x terms on one side`, `A1 x = ${num(x)}`])] };
    },
  },
  {
    id: "simultaneous", topic: "solving-equations-and-inequalities", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      let a1: number, b1: number, a2: number, b2: number;
      do {
        a1 = ri(r, 1, 5);
        b1 = ri(r, -4, 5) || 1;
        a2 = ri(r, 1, 5);
        b2 = ri(r, -4, 5) || -1;
      } while (a1 * b2 - a2 * b1 === 0);
      const x = ri(r, -4, 8), y = ri(r, -4, 8);
      const e1 = `${poly([[a1, "x"], [b1, "y"]])} = ${num(a1 * x + b1 * y)}`, e2 = `${poly([[a2, "x"], [b2, "y"]])} = ${num(a2 * x + b2 * y)}`;
      return {
        parts: [part(`Solve the simultaneous equations ${e1} and ${e2}.`, `x = ${num(x)}, y = ${num(y)}`, ["M1 A correct method to eliminate one unknown (matching coefficients, then adding or subtracting)", `A1 x = ${num(x)}`, `A1 y = ${num(y)}`])],
        solution: ["Multiply one or both equations so the x or y coefficients match.", "Add or subtract the equations to eliminate that letter, then solve.", `Substitute back to find the other letter: x = ${num(x)}, y = ${num(y)}.`, `Check in both: ${num(a1 * x + b1 * y)} and ${num(a2 * x + b2 * y)}.`],
      };
    },
  },
  {
    id: "quadratic-factorise", topic: "solving-equations-and-inequalities", tier: "higher", difficulty: 2, calculator: false,
    make: (r) => {
      let p: number, q: number;
      do {
        p = ri(r, -9, 9);
        q = ri(r, -9, 9);
      } while (p === q || p + q === 0);
      const eq = `${poly([[1, "x²"], [-(p + q), "x"], [p * q, ""]])} = 0`;
      return { parts: [part(`Solve ${eq} by factorising.`, `x = ${num(p)} or x = ${num(q)}`, [`M1 (${poly([[1, "x"], [-p, ""]])})(${poly([[1, "x"], [-q, ""]])}) = 0`, `A1 x = ${num(p)} and x = ${num(q)}`])] };
    },
  },
  {
    id: "quadratic-formula", topic: "solving-equations-and-inequalities", tier: "higher", difficulty: 3, calculator: true,
    make: (r) => {
      let a: number, b: number, c: number, D: number;
      do {
        a = ri(r, 1, 3);
        b = ri(r, -9, 9);
        c = ri(r, -9, 9);
        D = b * b - 4 * a * c;
      } while (D <= 0 || Number.isInteger(Math.sqrt(D)) || c === 0);
      const x1 = (-b + Math.sqrt(D)) / (2 * a), x2 = (-b - Math.sqrt(D)) / (2 * a);
      return { parts: [part(`Solve ${poly([[a, "x²"], [b, "x"], [c, ""]])} = 0. Give your answers correct to 2 decimal places.`, `x = ${dp(x1, 2)} or x = ${dp(x2, 2)}`, [`M1 (${num(-b)} ± √${D}) ÷ ${2 * a}`, `A1 x = ${dp(x1, 2)}`, `A1 x = ${dp(x2, 2)}`])] };
    },
  },
  {
    id: "inequality", topic: "solving-equations-and-inequalities", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const a = pick(r, [-5, -4, -3, -2, 2, 3, 4, 5, 6]), k = ri(r, -6, 9), b = ri(r, -10, 10);
      const s = pick(r, ["<", ">", "≤", "≥"] as const);
      const flip: Record<string, string> = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
      const out = a < 0 ? flip[s] : s;
      return { parts: [part(`Solve ${poly([[a, "x"], [b, ""]])} ${s} ${num(a * k + b)}.`, `x ${out} ${num(k)}`, [`M1 ${term(a, "x")} ${s} ${num(a * k)}`, `A1 x ${out} ${num(k)}${a < 0 ? " (sign reversed when dividing by a negative)" : ""}`])] };
    },
  },
  // Sequences
  {
    id: "nth-term-linear", topic: "sequences", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const d = pick(r, [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), a = ri(r, -5, 20);
      const terms = [0, 1, 2, 3].map((i) => num(a + i * d)).join(", ");
      const ans = poly([[d, "n"], [a - d, ""]]);
      return { parts: [part(`Here are the first four terms of a sequence: ${terms}. Find an expression for the nth term.`, ans, [`M1 ${term(d, "n")} seen`, `A1 ${ans}`])] };
    },
  },
  {
    id: "is-it-a-term", topic: "sequences", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const d = ri(r, 3, 9), k = ri(r, -5, 9), yes = r() < 0.5, n = ri(r, 12, 40);
      const N = yes ? d * n + k : d * n + k + ri(r, 1, d - 1);
      const ans = yes ? `Yes: it is term number ${n}` : `No: (${N} ${k < 0 ? "+" : M} ${Math.abs(k)}) ÷ ${d} is not a whole number`;
      return { parts: [part(`The nth term of a sequence is ${poly([[d, "n"], [k, ""]])}. Is ${N} a term in the sequence? Give a reason.`, ans, [`M1 ${poly([[d, "n"], [k, ""]])} = ${N}, or lists terms near ${N}`, `A1 ${yes ? `Yes, with n = ${n}` : "No, with a correct reason"}`])] };
    },
  },
  {
    id: "quadratic-nth", topic: "sequences", tier: "higher", difficulty: 3, calculator: false,
    make: (r) => {
      const a = ri(r, 1, 3), b = ri(r, -5, 5), c = ri(r, -5, 9);
      const terms = [1, 2, 3, 4, 5].map((n) => num(a * n * n + b * n + c)).join(", ");
      const ans = poly([[a, "n²"], [b, "n"], [c, ""]]);
      return { parts: [part(`Find the nth term of the quadratic sequence ${terms}.`, ans, [`M1 Second difference of ${2 * a}, giving ${term(a, "n²")}`, `M1 Subtracts ${term(a, "n²")} from each term to find the linear part`, `A1 ${ans}`])] };
    },
  },
  // Ratio, proportion and rates of change
  {
    id: "share-ratio", topic: "ratio-proportion-and-rates-of-change", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const a = ri(r, 1, 7), b = ri(r, 1, 7), k = ri(r, 3, 25);
      const total = (a + b) * k;
      return { parts: [part(`Share £${total} in the ratio ${a} : ${b}.`, `£${a * k} and £${b * k}`, [`M1 ${total} ÷ ${a + b} = ${k}`, `A1 £${a * k} and £${b * k}`])] };
    },
  },
  {
    id: "best-buy", topic: "ratio-proportion-and-rates-of-change", tier: "foundation", difficulty: 1, calculator: true,
    make: (r) => {
      let n1: number, n2: number, p1: number, p2: number;
      do {
        n1 = pick(r, [4, 6, 8, 10]);
        n2 = pick(r, [12, 15, 18, 20, 24]);
        p1 = ri(r, 150, 600) / 100;
        p2 = ri(r, 400, 1500) / 100;
      } while (Math.abs(p1 / n1 - p2 / n2) < 0.01);
      const u1 = p1 / n1, u2 = p2 / n2, better = u1 < u2 ? `the pack of ${n1}` : `the pack of ${n2}`;
      return { parts: [part(`A pack of ${n1} bottles costs ${money(p1)}. A pack of ${n2} bottles costs ${money(p2)}. Which pack is better value? Show how you decide.`, `${better[0].toUpperCase()}${better.slice(1)}`, [`M1 Unit prices: ${dp(u1 * 100, 1)}p and ${dp(u2 * 100, 1)}p per bottle (or an equivalent comparison)`, `A1 ${better[0].toUpperCase()}${better.slice(1)}, with correct values`])] };
    },
  },
  {
    id: "direct-proportion", topic: "ratio-proportion-and-rates-of-change", tier: "both", difficulty: 2, calculator: true,
    make: (r) => {
      const unit = ri(r, 15, 120), n = ri(r, 3, 9), m = ri(r, 10, 25);
      return { parts: [part(`${n} notebooks cost ${money((unit * n) / 100)}. Work out the cost of ${m} notebooks.`, money((unit * m) / 100), [`M1 ${money((unit * n) / 100)} ÷ ${n} = ${money(unit / 100)}`, `A1 ${money((unit * m) / 100)}`])] };
    },
  },
  {
    id: "inverse-proportion", topic: "ratio-proportion-and-rates-of-change", tier: "higher", difficulty: 3, calculator: false,
    make: (r) => {
      const k = pick(r, [24, 36, 48, 60, 72, 84, 90, 120, 144, 180]);
      const divs = Array.from({ length: k }, (_, i) => i + 1).filter((d) => k % d === 0 && d > 1 && d < k);
      const x1 = pick(r, divs);
      let x2 = pick(r, divs);
      if (x2 === x1) x2 = divs[(divs.indexOf(x1) + 1) % divs.length];
      return { parts: [part(`y is inversely proportional to x. When x = ${x1}, y = ${k / x1}. Find y when x = ${x2}.`, `y = ${k / x2}`, ["M1 y = k ÷ x", `M1 k = ${k}`, `A1 y = ${k / x2}`])] };
    },
  },
  // Geometry: properties and constructions
  {
    id: "interior-angle", topic: "properties-and-constructions", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const [n, name] = pick(r, [[5, "pentagon"], [6, "hexagon"], [8, "octagon"], [9, "nonagon"], [10, "decagon"], [12, "12-sided polygon"], [15, "15-sided polygon"], [18, "18-sided polygon"], [20, "20-sided polygon"]] as const);
      return { parts: [part(`Work out the size of each interior angle of a regular ${name}.`, `${180 - 360 / n}°`, [`M1 Exterior angle = 360 ÷ ${n} = ${360 / n}°`, `A1 ${180 - 360 / n}°`])] };
    },
  },
  {
    id: "sides-from-sum", topic: "properties-and-constructions", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const n = ri(r, 5, 20);
      return { parts: [part(`The interior angles of a polygon add up to ${(n - 2) * 180}°. How many sides does the polygon have?`, `${n}`, [`M1 (n ${M} 2) × 180 = ${(n - 2) * 180}`, `A1 ${n}`])] };
    },
  },
  {
    id: "sides-from-exterior", topic: "properties-and-constructions", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const e = pick(r, [10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72]);
      return { parts: [part(`Each exterior angle of a regular polygon is ${e}°. How many sides does it have?`, `${360 / e}`, [`M1 360 ÷ ${e}`, `A1 ${360 / e}`])] };
    },
  },
  {
    id: "triangle-angle", topic: "properties-and-constructions", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const a = ri(r, 20, 90), b = ri(r, 15, 160 - a);
      return { parts: [part(`Two angles in a triangle are ${a}° and ${b}°. Work out the size of the third angle.`, `${180 - a - b}°`, [`B1 ${180 - a - b}°`])] };
    },
  },
  // Mensuration and calculation
  {
    id: "circle-area", topic: "mensuration-and-calculation", tier: "foundation", difficulty: 1, calculator: true,
    make: (r) => {
      const rad = ri(r, 2, 15);
      return { parts: [part(`A circle has a radius of ${rad} cm. Work out its area. Give your answer to 1 decimal place.`, `${dp(Math.PI * rad * rad, 1)} cm²`, [`M1 π × ${rad}²`, `A1 ${dp(Math.PI * rad * rad, 1)} cm²`])] };
    },
  },
  {
    id: "circumference", topic: "mensuration-and-calculation", tier: "foundation", difficulty: 1, calculator: true,
    make: (r) => {
      const d = ri(r, 3, 30);
      return { parts: [part(`A circle has a diameter of ${d} cm. Work out its circumference. Give your answer to 1 decimal place.`, `${dp(Math.PI * d, 1)} cm`, [`M1 π × ${d}`, `A1 ${dp(Math.PI * d, 1)} cm`])] };
    },
  },
  {
    id: "pythagoras-hyp", topic: "mensuration-and-calculation", tier: "both", difficulty: 2, calculator: true,
    make: (r) => {
      const a = ri(r, 3, 20), b = ri(r, 3, 20), h = Math.hypot(a, b);
      const ans = Number.isInteger(h) ? `${h} cm` : `${dp(h, 1)} cm`;
      return { parts: [part(`A right-angled triangle has shorter sides of ${a} cm and ${b} cm. Work out the length of the hypotenuse${Number.isInteger(h) ? "" : ", to 1 decimal place"}.`, ans, [`M1 ${a}² + ${b}² = ${a * a + b * b}`, `A1 ${ans}`])] };
    },
  },
  {
    id: "pythagoras-leg", topic: "mensuration-and-calculation", tier: "both", difficulty: 2, calculator: true,
    make: (r) => {
      const a = ri(r, 3, 15), c = a + ri(r, 2, 12), b = Math.sqrt(c * c - a * a);
      return { parts: [part(`A right-angled triangle has a hypotenuse of ${c} cm and another side of ${a} cm. Work out the length of the third side to 1 decimal place.`, `${dp(b, 1)} cm`, [`M1 ${c}² ${M} ${a}² = ${c * c - a * a}`, `A1 ${dp(b, 1)} cm`])] };
    },
  },
  {
    id: "trig-angle", topic: "mensuration-and-calculation", tier: "higher", difficulty: 3, calculator: true,
    make: (r) => {
      const kind = pick(r, ["sin", "cos", "tan"] as const);
      const h = ri(r, 8, 20), s = ri(r, 3, h - 1), o = ri(r, 3, 15), a = ri(r, 3, 15);
      const [txt, ratio, val] =
        kind === "sin"
          ? [`the side opposite angle x is ${s} cm and the hypotenuse is ${h} cm`, `sin x = ${s} ÷ ${h}`, Math.asin(s / h)]
          : kind === "cos"
            ? [`the side adjacent to angle x is ${s} cm and the hypotenuse is ${h} cm`, `cos x = ${s} ÷ ${h}`, Math.acos(s / h)]
            : [`the side opposite angle x is ${o} cm and the side adjacent to it is ${a} cm`, `tan x = ${o} ÷ ${a}`, Math.atan(o / a)];
      const deg = dp((val * 180) / Math.PI, 1);
      return { parts: [part(`In a right-angled triangle, ${txt}. Work out angle x to 1 decimal place.`, `${deg}°`, [`M1 ${ratio}`, `A1 ${deg}°`])] };
    },
  },
  {
    id: "trig-side", topic: "mensuration-and-calculation", tier: "higher", difficulty: 3, calculator: true,
    make: (r) => {
      const ang = ri(r, 15, 75), h = ri(r, 6, 25), opp = h * Math.sin((ang * Math.PI) / 180);
      return { parts: [part(`A right-angled triangle has a hypotenuse of ${h} cm and an angle of ${ang}°. Work out the length of the side opposite the ${ang}° angle, to 1 decimal place.`, `${dp(opp, 1)} cm`, [`M1 ${h} × sin ${ang}°`, `A1 ${dp(opp, 1)} cm`])] };
    },
  },
  {
    id: "cylinder-volume", topic: "mensuration-and-calculation", tier: "both", difficulty: 2, calculator: true,
    make: (r) => {
      const rad = ri(r, 2, 10), h = ri(r, 3, 20), v = Math.PI * rad * rad * h;
      return { parts: [part(`A cylinder has a radius of ${rad} cm and a height of ${h} cm. Work out its volume to 1 decimal place.`, `${dp(v, 1)} cm³`, [`M1 π × ${rad}² × ${h}`, `A1 ${dp(v, 1)} cm³`])] };
    },
  },
  {
    id: "trapezium", topic: "mensuration-and-calculation", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      let a: number, b: number, h: number;
      do {
        a = ri(r, 3, 15);
        b = ri(r, a + 1, 20);
        h = ri(r, 2, 12);
      } while (((a + b) * h) % 2 !== 0);
      return { parts: [part(`A trapezium has parallel sides of ${a} cm and ${b} cm, and a height of ${h} cm. Work out its area.`, `${((a + b) * h) / 2} cm²`, [`M1 ½ × (${a} + ${b}) × ${h}`, `A1 ${((a + b) * h) / 2} cm²`])] };
    },
  },
  // Vectors
  {
    id: "vector-combination", topic: "vectors", tier: "higher", difficulty: 2, calculator: false,
    make: (r) => {
      const a = [ri(r, -5, 6), ri(r, -5, 6)], b = [ri(r, -5, 6), ri(r, -5, 6)];
      const p = pick(r, [2, 3, -1, -2]), q = pick(r, [1, 2, 3, -1]);
      const res = [p * a[0] + q * b[0], p * a[1] + q * b[1]];
      const ex = `${term(p, "a")} ${q < 0 ? M : "+"} ${Math.abs(q) === 1 ? "b" : `${Math.abs(q)}b`}`;
      return { parts: [part(`a and b are column vectors. a has top number ${num(a[0])} and bottom number ${num(a[1])}. b has top number ${num(b[0])} and bottom number ${num(b[1])}. Work out ${ex}.`, `Top ${num(res[0])}, bottom ${num(res[1])}`, [`M1 ${term(p, "a")} worked out correctly: top ${num(p * a[0])}, bottom ${num(p * a[1])}`, `A1 Top ${num(res[0])}, bottom ${num(res[1])}`])] };
    },
  },
  // Probability
  {
    id: "not-event", topic: "probability", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const p = ri(r, 5, 95);
      return { parts: [part(`The probability that it rains tomorrow is ${dp(p / 100, 2)}. Work out the probability that it does not rain.`, dp(1 - p / 100, 2), [`B1 ${dp(1 - p / 100, 2)}`])] };
    },
  },
  {
    id: "missing-probability", topic: "probability", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      const a = ri(r, 5, 35), b = ri(r, 5, 35), c = ri(r, 5, 100 - a - b - 5);
      const d = 100 - a - b - c;
      return { parts: [part(`A spinner lands on red, blue, green or yellow. P(red) = ${dp(a / 100, 2)}, P(blue) = ${dp(b / 100, 2)} and P(green) = ${dp(c / 100, 2)}. Work out P(yellow).`, dp(d / 100, 2), [`M1 1 ${M} (${dp(a / 100, 2)} + ${dp(b / 100, 2)} + ${dp(c / 100, 2)})`, `A1 ${dp(d / 100, 2)}`])] };
    },
  },
  {
    id: "with-replacement", topic: "probability", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      const red = ri(r, 2, 9), blue = ri(r, 2, 9), n = red + blue;
      return { parts: [part(`A bag has ${red} red and ${blue} blue counters. A counter is taken at random and put back. A second counter is taken. Work out the probability that both are blue.`, frac(blue * blue, n * n), [`M1 ${blue}/${n} × ${blue}/${n}`, `A1 ${frac(blue * blue, n * n)}`])] };
    },
  },
  {
    id: "without-replacement", topic: "probability", tier: "higher", difficulty: 3, calculator: false,
    make: (r) => {
      const red = ri(r, 2, 9), blue = ri(r, 2, 9), n = red + blue;
      return {
        parts: [part(`A bag has ${red} red and ${blue} blue counters. Two counters are taken at random without replacement. Work out the probability that both are blue.`, frac(blue * (blue - 1), n * (n - 1)), [`M1 ${blue}/${n} × ${blue - 1}/${n - 1}`, `A1 ${frac(blue * (blue - 1), n * (n - 1))}`])],
        solution: [`First counter: ${blue} blue out of ${n}.`, `Without replacement, there are ${blue - 1} blue left out of ${n - 1}.`, `${blue}/${n} × ${blue - 1}/${n - 1} = ${frac(blue * (blue - 1), n * (n - 1))}`],
      };
    },
  },
  {
    id: "expected-frequency", topic: "probability", tier: "foundation", difficulty: 1, calculator: true,
    make: (r) => {
      const p = pick(r, [0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45]), n = pick(r, [40, 60, 80, 100, 120, 200, 300]);
      return { parts: [part(`The probability that a biased coin lands on heads is ${p}. It is flipped ${n} times. How many heads would you expect?`, `${Math.round(p * n)}`, [`M1 ${p} × ${n}`, `A1 ${Math.round(p * n)}`])] };
    },
  },
  // Statistics
  {
    id: "averages", topic: "statistics", tier: "foundation", difficulty: 1, calculator: false,
    make: (r) => {
      let xs: number[];
      do xs = Array.from({ length: ri(r, 5, 7) }, () => ri(r, 1, 20));
      while (xs.reduce((a, b) => a + b) % xs.length !== 0);
      const s = [...xs].sort((a, b) => a - b), n = s.length;
      const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
      return { parts: [part(`Here are some numbers: ${xs.join(", ")}. Find the mean, the median and the range.`, `Mean ${xs.reduce((a, b) => a + b) / n}, median ${med}, range ${s[n - 1] - s[0]}`, [`B1 Mean = ${xs.reduce((a, b) => a + b) / n}`, `B1 Median = ${med}`, `B1 Range = ${s[n - 1] - s[0]}`])] };
    },
  },
  {
    id: "missing-from-mean", topic: "statistics", tier: "both", difficulty: 2, calculator: false,
    make: (r) => {
      let n: number, mean: number, xs: number[], missing: number;
      do {
        n = ri(r, 4, 7);
        mean = ri(r, 6, 20);
        xs = Array.from({ length: n - 1 }, () => ri(r, 2, 30));
        missing = mean * n - xs.reduce((a, b) => a + b);
      } while (missing < 1 || missing > 40);
      return { parts: [part(`The mean of ${n} numbers is ${mean}. ${n - 1} of the numbers are ${xs.join(", ")}. Find the missing number.`, `${missing}`, [`M1 ${n} × ${mean} = ${n * mean}`, `A1 ${missing}`])] };
    },
  },
  {
    id: "frequency-mean", topic: "statistics", tier: "both", difficulty: 3, calculator: true,
    make: (r) => {
      const f = [0, 1, 2, 3, 4, 5].map(() => ri(r, 1, 12));
      const sum = f.reduce((a, b) => a + b), fx = f.reduce((a, b, i) => a + b * i, 0);
      const ans = dp(fx / sum, 1);
      return { parts: [part(`A class records how many pets each student has. 0 pets: ${f[0]} students. 1 pet: ${f[1]}. 2 pets: ${f[2]}. 3 pets: ${f[3]}. 4 pets: ${f[4]}. 5 pets: ${f[5]}. Work out the mean number of pets, to 1 decimal place.`, ans, [`M1 Σfx = ${fx}`, `M1 ${fx} ÷ ${sum}`, `A1 ${ans}`])] };
    },
  },
];

/** Every generated question (templates × seeds), tagged for the bank. */
export function generateMathsBank(topicTitles: Record<string, string>): BankQuestion[] {
  const out: BankQuestion[] = [];
  T.forEach((t, ti) => {
    // Try extra seeds so each template gives up to 20 different questions.
    const seen = new Set<string>();
    for (let s = 1, kept = 0; s <= SEEDS_PER_TEMPLATE * 4 && kept < SEEDS_PER_TEMPLATE; s++) {
      const built = t.make(rng(s * 7919 + ti * 104729));
      const text = built.parts.map((p) => p.text).join("|");
      if (seen.has(text)) continue;
      seen.add(text);
      kept++;
      out.push({
        id: `gen-${t.id}-${s}`,
        subject: "maths",
        board: "all",
        topic: t.topic,
        topicTitle: topicTitles[t.topic] ?? t.topic,
        tier: t.tier,
        difficulty: t.difficulty,
        calculator: t.calculator,
        parts: built.parts,
        solution: built.solution,
      });
    }
  });
  return out;
}

export const MATHS_TEMPLATE_COUNT = T.length;
