/*
 * Flashcards live at content/flashcards/<subject>/<board|all>/<topic>.json
 * as [{ id, front, back }]. Quizzes are built from the same decks, so every
 * deck with four or more cards also has a multiple-choice quiz.
 */
export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface Deck {
  key: string; // "subject/board/topic"
  subject: string;
  board: string; // a board id, or "all"
  topic: string;
  topicTitle: string;
  /** Heading the subtopic sits under within its topic, e.g. "Cell structure and transport". */
  group?: string;
  /** The deck's own name inside its topic, e.g. "Osmosis". Defaults to the topic title. */
  subtopic?: string;
  /** Where the cards came from, e.g. a community Anki deck. */
  source?: string;
  cards: Flashcard[];
}

export interface QuizResult {
  best: number;
  last: number;
  total: number;
  at: string;
}
