export type Answer = {
  id: string;
  text: string;
  isCorrect: boolean;
};

export type Question = {
  id: string;
  text: string;
  answers: Answer[];
};

export type PrizeStep = {
  questionNumber: number;
  amount: string;
  value: number;
  isMilestone: boolean;
};

export type GameConfig = {
  gameName: string;
  currency: string;
  prizes: PrizeStep[];
  questions: Question[];
};

export type GamePhase = 'START' | 'PLAYING' | 'GAME_OVER';

export const AnswerStatus = {
  Idle: 'idle',
  Selected: 'selected',
  Correct: 'correct',
  Wrong: 'wrong',
} as const;

export type AnswerStatus = (typeof AnswerStatus)[keyof typeof AnswerStatus];

export type GameState = {
  phase: GamePhase;
  currentQuestionIndex: number;
  selectedAnswerId: string | null;
  answerStatus: AnswerStatus;
  earnedPrize: PrizeStep | null;
  isGameWon: boolean;
};

export type SoundType =
  | 'select'
  | 'correct'
  | 'wrong'
  | 'gameOver'
  | 'background';

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'SELECT_ANSWER'; answerId: string }
  | { type: 'CONFIRM_ANSWER' }
  | { type: 'REVEAL_ANSWER' }
  | { type: 'NEXT_QUESTION' }
  | { type: 'END_GAME'; won: boolean }
  | { type: 'RESTART' };
