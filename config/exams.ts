/**
 * EXAM DATES: the only place they live. Update this file each year.
 *
 * Summer 2027 dates follow the JCQ common timetable (key dates published by
 * JCQ; paper dates as listed in published board timetables, Dec 2026). Boards
 * share these slots for maths, English and the sciences; other subjects are
 * listed for AQA. Students can add any missing exams themselves in the planner.
 * Always check against your school's candidate timetable.
 */
import type { BoardId } from "@/lib/types";

export interface ExamSeries {
  year: number;
  name: string;
  firstExam: string;
  lastExam: string;
  resultsDay: string;
  /** True when JCQ hasn't confirmed the dates yet and these are estimates. */
  estimated: boolean;
}

/** Summer series by year. 2027 is confirmed by JCQ; later years are estimates until JCQ publishes. */
export const EXAM_SERIES_BY_YEAR: Record<number, ExamSeries> = {
  2027: { year: 2027, name: "Summer 2027", firstExam: "2027-05-10", lastExam: "2027-06-18", resultsDay: "2027-08-19", estimated: false },
  2028: { year: 2028, name: "Summer 2028", firstExam: "2028-05-08", lastExam: "2028-06-16", resultsDay: "2028-08-24", estimated: true },
  2029: { year: 2029, name: "Summer 2029", firstExam: "2029-05-07", lastExam: "2029-06-15", resultsDay: "2029-08-23", estimated: true },
};

/** The year the paper-by-paper dates in EXAMS below belong to. */
export const PAPER_DATES_YEAR = 2027;

/** Kept for older imports: the current Year 11 series. */
export const EXAM_SERIES = { ...EXAM_SERIES_BY_YEAR[2027], contingencyDay: "2027-06-23" };

/** Which summer a student sits their GCSEs, from their school year. */
export function examYearFor(yearGroup: 9 | 10 | 11 | 12 | 13 | "resit" | undefined, today = new Date()) {
  // The school year runs September to July; summer exams end it.
  const summer = today.getMonth() >= 8 ? today.getFullYear() + 1 : today.getFullYear();
  if (yearGroup === 10 || yearGroup === 12) return summer + 1;
  if (yearGroup === 9) return summer + 2;
  return summer; // Year 11 and resits
}

export function seriesFor(yearGroup: 9 | 10 | 11 | 12 | 13 | "resit" | undefined): ExamSeries {
  const y = examYearFor(yearGroup);
  return (
    EXAM_SERIES_BY_YEAR[y] ?? {
      year: y,
      name: `Summer ${y}`,
      firstExam: `${y}-05-10`,
      lastExam: `${y}-06-18`,
      resultsDay: `${y}-08-20`,
      estimated: true,
    }
  );
}

export interface ExamPaper {
  subject: string;
  /** Boards this date applies to. */
  boards: BoardId[];
  paper: string;
  date: string; // YYYY-MM-DD
  session: "AM" | "PM";
}

const CORE: BoardId[] = ["aqa", "edexcel", "ocr"];

export const EXAMS: ExamPaper[] = [
  { subject: "maths", boards: CORE, paper: "Paper 1 (non-calculator)", date: "2027-05-14", session: "AM" },
  { subject: "maths", boards: CORE, paper: "Paper 2 (calculator)", date: "2027-05-27", session: "AM" },
  { subject: "maths", boards: CORE, paper: "Paper 3 (calculator)", date: "2027-06-14", session: "AM" },
  { subject: "maths", boards: ["eduqas"], paper: "Component 1 (non-calculator)", date: "2027-05-14", session: "AM" },
  { subject: "maths", boards: ["eduqas"], paper: "Component 2 (calculator)", date: "2027-05-27", session: "AM" },
  { subject: "english-literature", boards: CORE, paper: "Paper 1", date: "2027-05-12", session: "AM" },
  { subject: "english-literature", boards: CORE, paper: "Paper 2", date: "2027-05-19", session: "AM" },
  { subject: "english-language", boards: CORE, paper: "Paper 1", date: "2027-05-24", session: "AM" },
  { subject: "english-language", boards: CORE, paper: "Paper 2", date: "2027-06-08", session: "AM" },
  { subject: "biology", boards: ["aqa"], paper: "Paper 1", date: "2027-05-11", session: "AM" },
  { subject: "biology", boards: ["aqa"], paper: "Paper 2", date: "2027-06-10", session: "AM" },
  { subject: "chemistry", boards: ["aqa"], paper: "Paper 1", date: "2027-05-17", session: "AM" },
  { subject: "chemistry", boards: ["aqa"], paper: "Paper 2", date: "2027-06-15", session: "AM" },
  { subject: "physics", boards: ["aqa"], paper: "Paper 1", date: "2027-05-25", session: "AM" },
  { subject: "physics", boards: ["aqa"], paper: "Paper 2", date: "2027-06-18", session: "AM" },
  { subject: "history", boards: ["aqa"], paper: "Paper 1", date: "2027-05-20", session: "AM" },
  { subject: "history", boards: ["aqa"], paper: "Paper 2", date: "2027-05-28", session: "AM" },
  { subject: "geography", boards: ["aqa"], paper: "Paper 1", date: "2027-05-18", session: "AM" },
  { subject: "geography", boards: ["aqa"], paper: "Paper 2", date: "2027-05-26", session: "PM" },
  { subject: "geography", boards: ["aqa"], paper: "Paper 3", date: "2027-06-10", session: "PM" },
  { subject: "french", boards: ["aqa"], paper: "Listening and reading", date: "2027-05-26", session: "AM" },
  { subject: "french", boards: ["aqa"], paper: "Writing", date: "2027-06-08", session: "PM" },
  { subject: "spanish", boards: ["aqa"], paper: "Listening and reading", date: "2027-06-09", session: "AM" },
  { subject: "spanish", boards: ["aqa"], paper: "Writing", date: "2027-06-16", session: "PM" },
  { subject: "computer-science", boards: ["aqa"], paper: "Paper 1", date: "2027-05-10", session: "AM" },
  { subject: "computer-science", boards: ["aqa"], paper: "Paper 2", date: "2027-05-19", session: "PM" },
  { subject: "religious-studies", boards: ["aqa"], paper: "Paper 1", date: "2027-05-13", session: "AM" },
  { subject: "religious-studies", boards: ["aqa"], paper: "Paper 2", date: "2027-05-21", session: "AM" },
];
