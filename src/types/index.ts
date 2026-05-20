
export interface Poem {
  id: string;
  title: string;
  author: string;
  dynasty: string;
  content: string[];
  sentences: string[];
  allusions: string[];
  context: string;
}

export type QuestionType = 'title-to-poem' | 'sentence-to-poem' | 'allusion-to-poem' | 'author-to-poem';

export type ChoiceQuestionType = 'dynasty' | 'emotion' | 'allusion' | 'sentence';

export interface Question {
  id: string;
  poemId: string;
  type: QuestionType;
  prompt: string;
  correctAnswer: string[];
  correctTitle: string;
  correctDynasty: string;
  correctAuthor: string;
}

export interface ChoiceQuestion {
  id: string;
  poemId: string;
  type: ChoiceQuestionType;
  prompt: string;
  options: string[];
  correctIndex: number;
  correctAnswer: string;
}

export interface QuizHistory {
  id: string;
  poemId: string;
  questionType: QuestionType;
  isCorrect: boolean;
  timestamp: number;
}

export interface WrongQuestion {
  id: string;
  poemId: string;
  questionType: QuestionType | string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  poemTitle: string;
  poemAuthor: string;
  poemDynasty: string;
  timestamp: number;
}

export interface QuizStats {
  totalQuestions: number;
  correctAnswers: number;
  totalPoems: number;
}

export interface AppState {
  poems: Poem[];
  history: QuizHistory[];
  stats: QuizStats;
}

