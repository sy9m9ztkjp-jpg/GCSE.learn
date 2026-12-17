/**
 * Real student answers published by the exam boards, with the marks and
 * examiner commentary they were given. Nothing here is AI-written, and we
 * don't copy any of it: every entry links to the board's own PDF.
 *
 * Boards mark English Literature by levels, not grades. The top level
 * (AQA Level 6, Edexcel Level 5, OCR Level 6, Eduqas band 5) is where
 * grade 9 answers sit, so look for the highest-marked scripts in each pack.
 *
 * `texts` are topic ids from content/subjects/english-literature/subject.json,
 * used to show students the packs for the books they study.
 * Links checked December 2026; boards do move files, so each entry also
 * points to the board's resource page.
 */
import type { BoardId } from "@/lib/types";

export interface ModelAnswerPack {
  board: BoardId;
  title: string;
  series: string;
  kind: "marked-scripts" | "examiner-report";
  texts: string[];
  url: string;
  note?: string;
}

const PEARSON = "https://qualifications.pearson.com/content/dam/pdf";

export const MODEL_ANSWER_PAGES: Partial<Record<BoardId, string>> = {
  aqa: "https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/assessment-resources",
  edexcel: "https://qualifications.pearson.com/en/qualifications/edexcel-gcses/english-literature-2015.coursematerials.html",
  ocr: "https://www.ocr.org.uk/subjects/english/",
  eduqas: "https://oer.eduqas.co.uk/",
};

export const MODEL_ANSWERS: ModelAnswerPack[] = [
  // Pearson Edexcel 1ET0: real scripts from the live exam, with marks and examiner commentary.
  {
    board: "edexcel",
    title: "Paper 1 Section A: Shakespeare, marked scripts",
    series: "Summer 2023",
    kind: "marked-scripts",
    texts: ["macbeth", "romeo-and-juliet", "much-ado-about-nothing", "twelfth-night", "the-merchant-of-venice"],
    url: `${PEARSON}/A%20Level/English%20Literature/2015/teaching-and-learning-materials/1et0-01-gcse-englit-section-a-2023-exemplar.pdf`,
  },
  {
    board: "edexcel",
    title: "Paper 1 Section B: post-1914 plays, marked scripts",
    series: "Summer 2023",
    kind: "marked-scripts",
    texts: ["an-inspector-calls", "hobsons-choice", "blood-brothers", "journeys-end", "the-empress", "refugee-boy"],
    url: `${PEARSON}/A%20Level/English%20Literature/2015/teaching-and-learning-materials/1et0-01-gcse-englit-section-b-play-2023-exemplar.pdf`,
  },
  {
    board: "edexcel",
    title: "Paper 1 Section B: post-1914 novels, marked scripts",
    series: "Summer 2023",
    kind: "marked-scripts",
    texts: ["animal-farm", "lord-of-the-flies", "anita-and-me", "the-woman-in-black", "boys-dont-cry", "coram-boy"],
    url: `${PEARSON}/A%20Level/English%20Literature/2015/teaching-and-learning-materials/1et0-01-gcse-englit-section-b-novel-2023-exemplar.pdf`,
  },
  {
    board: "edexcel",
    title: "Paper 1 Section B: post-1914 plays, marked scripts",
    series: "Summer 2022",
    kind: "marked-scripts",
    texts: ["an-inspector-calls", "hobsons-choice", "blood-brothers", "journeys-end", "the-empress", "refugee-boy"],
    url: `${PEARSON}/GCSE/English%20Literature/2015/teaching-and-learning-materials/1et0-01-sec-b-play.pdf`,
  },
  {
    board: "edexcel",
    title: "Paper 1 Section B: post-1914 novels, marked scripts",
    series: "Summer 2022",
    kind: "marked-scripts",
    texts: ["animal-farm", "lord-of-the-flies", "anita-and-me", "the-woman-in-black", "boys-dont-cry", "coram-boy"],
    url: `${PEARSON}/GCSE/English%20Literature/2015/teaching-and-learning-materials/1et0-01-sec-b-post-1914-novel.pdf`,
  },
  {
    board: "edexcel",
    title: "Paper 2 examiners' report: what top answers did",
    series: "June 2024",
    kind: "examiner-report",
    texts: [],
    url: `${PEARSON}/GCSE/English-Literature/2015/Exam-materials/1et0-02-pef-20240822.pdf`,
  },

  // OCR J352: exemplar candidate work, levelled and commented by OCR.
  {
    board: "ocr",
    title: "Romeo and Juliet: exemplar candidate work",
    series: "OCR exemplar pack",
    kind: "marked-scripts",
    texts: ["romeo-and-juliet"],
    url: "https://www.ocr.org.uk/Images/339353-romeo-and-juliet-exemplar-candidate-work.pdf",
  },
  {
    board: "ocr",
    title: "The Merchant of Venice: exemplar candidate work",
    series: "OCR exemplar pack",
    kind: "marked-scripts",
    texts: ["the-merchant-of-venice"],
    url: "https://www.ocr.org.uk/images/350213-merchant-of-venice-exemplar-candidate-work.pdf",
  },
  {
    board: "ocr",
    title: "Much Ado About Nothing: exemplar candidate work",
    series: "OCR exemplar pack",
    kind: "marked-scripts",
    texts: ["much-ado-about-nothing"],
    url: "https://www.ocr.org.uk/Images/343437-much-ado-about-nothing-exemplar-candidate-work.pdf",
  },

  // WJEC Eduqas C720: marked exemplars and annotated scripts.
  {
    board: "eduqas",
    title: "Marked exemplars for Components 1 and 2",
    series: "Sample assessment materials",
    kind: "marked-scripts",
    texts: [],
    url: "https://www.eduqas.co.uk/media/flbftlhq/component-1a-component-2a-b-c-exemplar.pdf",
    note: "Answers to the sample papers, marked with examiner comments.",
  },
  {
    board: "eduqas",
    title: "Online Exam Review: real scripts with Principal Examiner comments",
    series: "Recent series",
    kind: "marked-scripts",
    texts: [],
    url: "https://oer.eduqas.co.uk/",
    note: "Pick GCSE English Literature, then a component, to see annotated scripts at different marks.",
  },
  {
    board: "eduqas",
    title: "Examiners' report: what top answers did",
    series: "Summer 2023",
    kind: "examiner-report",
    texts: [],
    url: "https://www.eduqas.co.uk/media/1ljp10r1/eduqas-gcse-english-literature-report-s23-e.pdf",
  },

  // AQA 8702: AQA shares full marked scripts mainly through teacher training and
  // Exampro, so the public material is its examiners' reports.
  {
    board: "aqa",
    title: "Paper 1 examiners' report: Shakespeare and the 19th-century novel",
    series: "June 2023",
    kind: "examiner-report",
    texts: [],
    url: "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-87021-WRE-JUN23.PDF",
  },
  {
    board: "aqa",
    title: "Paper 2 examiners' report: modern texts and poetry",
    series: "June 2023",
    kind: "examiner-report",
    texts: [],
    url: "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-87022-WRE-JUN23.PDF",
  },
];
