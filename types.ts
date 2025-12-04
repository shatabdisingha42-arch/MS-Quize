export enum AppState {
  SETUP = 'SETUP',
  LOADING = 'LOADING',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}

export enum Subject {
  MATHEMATICS = 'Mathematics',
  SCIENCE = 'Science',
  HISTORY = 'History',
  GEOGRAPHY = 'Geography',
  CURRENT_AFFAIRS = 'Current Affairs'
}

export interface QuizConfig {
  subject: Subject;
  level: number;
  questionCount: number;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number; // 0-3
}

export interface QuizSession {
  questions: Question[];
  currentQuestionIndex: number;
  answers: number[]; // Index of selected answer for each question, -1 if skipped/unanswered
  score: number;
}
