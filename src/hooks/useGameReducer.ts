import { useMemo, useReducer } from 'react';

import { getEarnedPrize } from '@/lib/gameHelpers';
import type { GameAction, GameState, PrizeStep } from '@/types/game';
import { AnswerStatus } from '@/types/game';

const initialState: GameState = {
  phase: 'START',
  currentQuestionIndex: 0,
  selectedAnswerId: null,
  answerStatus: AnswerStatus.Idle,
  earnedPrize: null,
  isGameWon: false,
};

const createGameReducer = (prizes: PrizeStep[]) => {
  return (state: GameState, action: GameAction): GameState => {
    switch (action.type) {
      case 'START_GAME':
        return {
          ...initialState,
          phase: 'PLAYING',
        };

      case 'SELECT_ANSWER':
        if (state.answerStatus !== AnswerStatus.Idle) return state;
        return {
          ...state,
          selectedAnswerId: action.answerId,
          answerStatus: AnswerStatus.Selected,
        };

      case 'CONFIRM_ANSWER':
        if (state.answerStatus !== AnswerStatus.Selected) return state;
        return {
          ...state,
          answerStatus: AnswerStatus.Correct,
        };

      case 'REVEAL_ANSWER':
        if (state.answerStatus !== AnswerStatus.Selected) return state;
        return {
          ...state,
          answerStatus: AnswerStatus.Wrong,
        };

      case 'NEXT_QUESTION': {
        const nextIndex = state.currentQuestionIndex + 1;
        if (nextIndex >= prizes.length) {
          return {
            ...state,
            phase: 'GAME_OVER',
            isGameWon: true,
            earnedPrize: prizes[prizes.length - 1] ?? null,
          };
        }
        return {
          ...state,
          currentQuestionIndex: nextIndex,
          selectedAnswerId: null,
          answerStatus: AnswerStatus.Idle,
        };
      }

      case 'END_GAME':
        return {
          ...state,
          phase: 'GAME_OVER',
          answerStatus: AnswerStatus.Wrong,
          isGameWon: action.won,
          earnedPrize: action.won
            ? (prizes[prizes.length - 1] ?? null)
            : getEarnedPrize(state.currentQuestionIndex, prizes),
        };

      case 'RESTART':
        return initialState;

      default:
        return state;
    }
  };
};

export const useGameReducer = (prizes: PrizeStep[]) => {
  const reducer = useMemo(() => createGameReducer(prizes), [prizes]);
  return useReducer(reducer, initialState);
};
