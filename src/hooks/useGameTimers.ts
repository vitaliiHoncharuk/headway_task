import { useEffect, useRef } from 'react';

import type { GameAction, GameConfig, GameState } from '@/types/game';
import { AnswerStatus } from '@/types/game';

const CONFIRM_DELAY = 1000;
const CORRECT_DELAY = 1500;
const WRONG_DISPLAY_DELAY = 1500;

type UseGameTimersParams = {
  state: GameState;
  config: GameConfig;
  dispatch: React.Dispatch<GameAction>;
  onMenuClose: () => void;
};

export const useGameTimers = ({
  state,
  config,
  dispatch,
  onMenuClose,
}: UseGameTimersParams): void => {
  const confirmTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const correctTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const wrongTimerRef = useRef<ReturnType<typeof setTimeout>>(null);

  const { answerStatus, currentQuestionIndex, selectedAnswerId } = state;

  useEffect(() => {
    if (answerStatus !== AnswerStatus.Selected) return;

    confirmTimerRef.current = setTimeout(() => {
      const question = config.questions[currentQuestionIndex];
      if (!question) return;

      const selected = question.answers.find((a) => a.id === selectedAnswerId);

      if (selected?.isCorrect === true) {
        dispatch({ type: 'CONFIRM_ANSWER' });
      } else {
        dispatch({ type: 'REVEAL_ANSWER' });
      }
    }, CONFIRM_DELAY);

    return () => {
      if (confirmTimerRef.current) {
        clearTimeout(confirmTimerRef.current);
        confirmTimerRef.current = null;
      }
    };
  }, [
    answerStatus,
    config.questions,
    currentQuestionIndex,
    selectedAnswerId,
    dispatch,
  ]);

  useEffect(() => {
    if (answerStatus !== AnswerStatus.Correct) return;

    correctTimerRef.current = setTimeout(() => {
      onMenuClose();
      dispatch({ type: 'NEXT_QUESTION' });
    }, CORRECT_DELAY);

    return () => {
      if (correctTimerRef.current) {
        clearTimeout(correctTimerRef.current);
        correctTimerRef.current = null;
      }
    };
  }, [answerStatus, dispatch, onMenuClose]);

  useEffect(() => {
    if (answerStatus !== AnswerStatus.Wrong) return;

    wrongTimerRef.current = setTimeout(() => {
      onMenuClose();
      dispatch({ type: 'END_GAME', won: false });
    }, WRONG_DISPLAY_DELAY);

    return () => {
      if (wrongTimerRef.current) {
        clearTimeout(wrongTimerRef.current);
        wrongTimerRef.current = null;
      }
    };
  }, [answerStatus, dispatch, onMenuClose]);
};
