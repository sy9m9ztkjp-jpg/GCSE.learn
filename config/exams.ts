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

export const EXAM_SERIES = {
  name: "Summer 2027",
  firstExam: "2027-05-10",
  lastExam: "2027-06-18",
  contingencyDay: "2027-06-23",
  resultsDay: "2027-08-19",
};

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
