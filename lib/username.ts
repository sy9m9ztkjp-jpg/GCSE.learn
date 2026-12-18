/**
 * Usernames appear on public leaderboards, so they're checked here. Students
 * are told not to use their real full name.
 */
const BLOCKED = ["fuck", "shit", "cunt", "bitch", "nigg", "fag", "slut", "whore", "dick", "penis", "vagina", "sex", "porn", "rape", "nazi", "hitler", "kill", "bastard", "wank", "twat", "prick", "pussy", "cock", "retard", "paki", "spastic"];

export function usernameProblem(u: string): string | null {
  const v = u.trim();
  if (v.length < 3) return "Usernames need at least 3 characters.";
  if (v.length > 20) return "Usernames can be up to 20 characters.";
  if (!/^[A-Za-z0-9_.]+$/.test(v)) return "Use only letters, numbers, dots and underscores, with no spaces.";
  const plain = v.toLowerCase().replace(/[._0-9]/g, "").replace(/[@4]/g, "a").replace(/3/g, "e").replace(/1/g, "i").replace(/0/g, "o");
  if (BLOCKED.some((w) => plain.includes(w))) return "Please choose a different username.";
  return null;
}

/** School names are tidied so classmates end up on the same leaderboard entry. */
export function tidySchool(s: string) {
  return s
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\b(\w)(\w*)/g, (_m, a: string, b: string) => a.toUpperCase() + b.toLowerCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of")
    .replace(/\bThe\b(?!^)/g, "the")
    .replace(/^the\b/, "The")
    .replace(/\bSt\b\.?/g, "St")
    .replace(/\bCe\b/g, "CE")
    .replace(/\bRc\b/g, "RC");
}
