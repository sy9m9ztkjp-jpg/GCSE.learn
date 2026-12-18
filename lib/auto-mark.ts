/**
 * Auto-marking for answers that are numbers.
 *
 * A part is auto-markable when its answer is one or more numeric values,
 * optionally with a unit, currency sign or variable name: "£60.00", "156°",
 * "x = 7 or x = −3", "x = 4, y = 4", "19/20", "3.66 × 10⁷". The student types
 * the numbers (units optional) and each value must match to the precision the
 * answer is given to. Anything else (algebra, words, coordinates as text)
 * stays self-marked.
 */

const SUPER: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };

interface Target {
  value: number;
  /** Largest gap still counted as correct. */
  tol: number;
}

function normalise(s: string) {
  return s
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => "^" + m.split("").map((c) => SUPER[c]).join(""))
    .replace(/[−–]/g, "-")
    .replace(/\s*[×x*]\s*10\s*\^\s*(-?\d+)/gi, "e$1")
    .replace(/(\d),(\d{3})(?!\d)/g, "$1$2"); // 45,360 → 45360
}

const NUM = /-?\d+(?:\.\d+)?(?:e-?\d+)?(?:\s*\/\s*\d+)?/gi;

function toNumber(tok: string) {
  if (tok.includes("/")) {
    const [a, b] = tok.split("/").map((x) => Number(x.trim()));
    return b ? a / b : NaN;
  }
  return Number(tok);
}

function decimals(tok: string) {
  const m = /\.(\d+)/.exec(tok.split(/e/i)[0]);
  return m ? m[1].length : 0;
}

/** The numeric targets in an answer, or null if it isn't purely numeric. */
export function numericTargets(answer: string): Target[] | null {
  const pieces = normalise(answer)
    .split(/\s*(?:,|\bor\b|\band\b)\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (!pieces.length || pieces.length > 4) return null;
  const out: Target[] = [];
  for (const raw of pieces) {
    // Allow a leading "x =", "£", "×" or "+", and a trailing unit made of letters/symbols.
    const p = raw.replace(/^[a-z]\s*=\s*/i, "").replace(/^[£$€×+]\s*/, "");
    const m = /^(-?\d+(?:\.\d+)?(?:e-?\d+)?(?:\s*\/\s*\d+)?)\s*(\D.*)?$/i.exec(p);
    if (!m) return null;
    const unit = (m[2] ?? "").trim();
    // Units only: no words like "Yes", "Gradient" or "HCF".
    if (unit && !/^(%|°|[a-zΩµ]{1,4}(?:[\/ ][a-zΩµ]{1,4})?(?:\^-?\d)?|cm\^[23]|m\^[23]|m\/s\^2|kg m\/s|g\/dm\^3|g\/cm\^3)$/i.test(unit)) return null;
    const value = toNumber(m[1]);
    if (!Number.isFinite(value)) return null;
    const isFrac = m[1].includes("/");
    const [mant, exp] = m[1].split(/e/i);
    const scale = exp ? 10 ** Number(exp) : 1;
    // Half a unit in the last place given, so 16.3 accepts 16.25–16.35 and anything more precise inside it.
    const tol = isFrac ? 0.005 : 0.5 * 10 ** -decimals(mant) * scale + 1e-9;
    out.push({ value, tol });
  }
  return out;
}

export type Check = "correct" | "wrong" | "empty";

/** Marks a typed answer against the targets. Order doesn't matter for lists. */
export function checkNumeric(input: string, targets: Target[]): Check {
  const got = (normalise(input).replace(/([a-zµΩ])\^-?\d+/gi, "$1").match(NUM) ?? []).map(toNumber).filter(Number.isFinite);
  if (!got.length) return "empty";
  if (got.length !== targets.length) return "wrong";
  const left = [...targets];
  for (const g of got) {
    const i = left.findIndex((t) => Math.abs(g - t.value) <= t.tol);
    if (i < 0) return "wrong";
    left.splice(i, 1);
  }
  return "correct";
}
