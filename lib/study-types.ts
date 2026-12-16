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
  cards: Flashcard[];
}

export interface QuizResult {
  best: number;
  last: number;
  total: number;
  at: string;
}
