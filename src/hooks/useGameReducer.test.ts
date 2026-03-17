import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useGameReducer } from '@/hooks/useGameReducer';
import type { PrizeStep } from '@/types/game';

const mockPrizes: PrizeStep[] = [
  { questionNumber: 1, amount: '$500', value: 500, isMilestone: false },
  { questionNumber: 2, amount: '$1,000', value: 1000, isMilestone: true },
  { questionNumber: 3, amount: '$2,000', value: 2000, isMilestone: false },
];

describe('useGameReducer', () => {
  it('starts in START phase', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));
    const [state] = result.current;

    expect(state.phase).toBe('START');
    expect(state.currentQuestionIndex).toBe(0);
    expect(state.selectedAnswerId).toBeNull();
    expect(state.answerStatus).toBe('idle');
  });

  it('transitions from START to PLAYING on START_GAME', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });

    const [state] = result.current;
    expect(state.phase).toBe('PLAYING');
    expect(state.currentQuestionIndex).toBe(0);
    expect(state.answerStatus).toBe('idle');
  });

  it('selects an answer', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });
    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
    });

    const [state] = result.current;
    expect(state.selectedAnswerId).toBe('q1a1');
    expect(state.answerStatus).toBe('selected');
  });

  it('ignores SELECT_ANSWER when not idle', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });
    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
    });
    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a2' });
    });

    const [state] = result.current;
    expect(state.selectedAnswerId).toBe('q1a1');
  });

  it('confirms a correct answer', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });
    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
    });
    act(() => {
      result.current[1]({ type: 'CONFIRM_ANSWER' });
    });

    const [state] = result.current;
    expect(state.answerStatus).toBe('correct');
  });

  it('advances to next question on NEXT_QUESTION', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });
    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
    });
    act(() => {
      result.current[1]({ type: 'CONFIRM_ANSWER' });
    });
    act(() => {
      result.current[1]({ type: 'NEXT_QUESTION' });
    });

    const [state] = result.current;
    expect(state.currentQuestionIndex).toBe(1);
    expect(state.selectedAnswerId).toBeNull();
    expect(state.answerStatus).toBe('idle');
  });

  it('ends game as won after last question', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });

    for (let i = 0; i < 3; i++) {
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: `q${i + 1}a1` });
      });
      act(() => {
        result.current[1]({ type: 'CONFIRM_ANSWER' });
      });
      act(() => {
        result.current[1]({ type: 'NEXT_QUESTION' });
      });
    }

    const [state] = result.current;
    expect(state.phase).toBe('GAME_OVER');
    expect(state.isGameWon).toBe(true);
    expect(state.earnedPrize?.amount).toBe('$2,000');
  });

  it('ends game as lost with earned milestone prize', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });

    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
    });
    act(() => {
      result.current[1]({ type: 'CONFIRM_ANSWER' });
    });
    act(() => {
      result.current[1]({ type: 'NEXT_QUESTION' });
    });

    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q2a1' });
    });
    act(() => {
      result.current[1]({ type: 'CONFIRM_ANSWER' });
    });
    act(() => {
      result.current[1]({ type: 'NEXT_QUESTION' });
    });

    act(() => {
      result.current[1]({ type: 'END_GAME', won: false });
    });

    const [state] = result.current;
    expect(state.phase).toBe('GAME_OVER');
    expect(state.isGameWon).toBe(false);
    expect(state.earnedPrize?.amount).toBe('$1,000');
  });

  it('restarts the game', () => {
    const { result } = renderHook(() => useGameReducer(mockPrizes));

    act(() => {
      result.current[1]({ type: 'START_GAME' });
    });
    act(() => {
      result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
    });
    act(() => {
      result.current[1]({ type: 'RESTART' });
    });

    const [state] = result.current;
    expect(state.phase).toBe('START');
    expect(state.currentQuestionIndex).toBe(0);
    expect(state.selectedAnswerId).toBeNull();
  });

  describe('REVEAL_ANSWER', () => {
    it('sets answerStatus to wrong while keeping phase PLAYING', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
      });
      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });

      const [state] = result.current;
      expect(state.answerStatus).toBe('wrong');
      expect(state.phase).toBe('PLAYING');
    });

    it('is ignored when answerStatus is not selected', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
      });
      act(() => {
        result.current[1]({ type: 'CONFIRM_ANSWER' });
      });

      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });

      const [state] = result.current;
      expect(state.answerStatus).toBe('correct');
    });

    it('is ignored when answerStatus is idle', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });

      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });

      const [state] = result.current;
      expect(state.answerStatus).toBe('idle');
    });
  });

  describe('full wrong answer flow', () => {
    it('SELECT_ANSWER -> REVEAL_ANSWER -> END_GAME produces correct state', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a2' });
      });

      expect(result.current[0].answerStatus).toBe('selected');
      expect(result.current[0].phase).toBe('PLAYING');

      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });

      expect(result.current[0].answerStatus).toBe('wrong');
      expect(result.current[0].phase).toBe('PLAYING');

      act(() => {
        result.current[1]({ type: 'END_GAME', won: false });
      });

      expect(result.current[0].phase).toBe('GAME_OVER');
      expect(result.current[0].isGameWon).toBe(false);
      expect(result.current[0].answerStatus).toBe('wrong');
    });

    it('earnedPrize reflects last milestone passed (not current question)', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });

      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
      });
      act(() => {
        result.current[1]({ type: 'CONFIRM_ANSWER' });
      });
      act(() => {
        result.current[1]({ type: 'NEXT_QUESTION' });
      });

      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q2a1' });
      });
      act(() => {
        result.current[1]({ type: 'CONFIRM_ANSWER' });
      });
      act(() => {
        result.current[1]({ type: 'NEXT_QUESTION' });
      });

      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q3a2' });
      });
      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });
      act(() => {
        result.current[1]({ type: 'END_GAME', won: false });
      });

      const [state] = result.current;
      expect(state.isGameWon).toBe(false);
      expect(state.earnedPrize?.amount).toBe('$1,000');
      expect(state.earnedPrize?.isMilestone).toBe(true);
    });
  });

  describe('edge cases', () => {
    const singlePrize: PrizeStep[] = [
      { questionNumber: 1, amount: '$500', value: 500, isMilestone: false },
    ];

    it('game with single question: win flow works', () => {
      const { result } = renderHook(() => useGameReducer(singlePrize));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a1' });
      });
      act(() => {
        result.current[1]({ type: 'CONFIRM_ANSWER' });
      });
      act(() => {
        result.current[1]({ type: 'NEXT_QUESTION' });
      });

      const [state] = result.current;
      expect(state.phase).toBe('GAME_OVER');
      expect(state.isGameWon).toBe(true);
      expect(state.earnedPrize?.amount).toBe('$500');
    });

    it('game with single question: lose flow works', () => {
      const { result } = renderHook(() => useGameReducer(singlePrize));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a2' });
      });
      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });
      act(() => {
        result.current[1]({ type: 'END_GAME', won: false });
      });

      const [state] = result.current;
      expect(state.phase).toBe('GAME_OVER');
      expect(state.isGameWon).toBe(false);
      expect(state.earnedPrize).toBeNull();
    });

    it('game with 5 prizes: advancing through all wins the game', () => {
      const fivePrizes: PrizeStep[] = [
        { questionNumber: 1, amount: '$100', value: 100, isMilestone: false },
        { questionNumber: 2, amount: '$200', value: 200, isMilestone: false },
        { questionNumber: 3, amount: '$500', value: 500, isMilestone: true },
        {
          questionNumber: 4,
          amount: '$1,000',
          value: 1000,
          isMilestone: false,
        },
        {
          questionNumber: 5,
          amount: '$2,000',
          value: 2000,
          isMilestone: true,
        },
      ];

      const { result } = renderHook(() => useGameReducer(fivePrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });

      for (let i = 0; i < 5; i++) {
        act(() => {
          result.current[1]({
            type: 'SELECT_ANSWER',
            answerId: `q${i + 1}a1`,
          });
        });
        act(() => {
          result.current[1]({ type: 'CONFIRM_ANSWER' });
        });
        act(() => {
          result.current[1]({ type: 'NEXT_QUESTION' });
        });
      }

      const [state] = result.current;
      expect(state.phase).toBe('GAME_OVER');
      expect(state.isGameWon).toBe(true);
      expect(state.earnedPrize?.amount).toBe('$2,000');
    });

    it('RESTART after REVEAL_ANSWER resets everything', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a2' });
      });
      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });

      expect(result.current[0].answerStatus).toBe('wrong');

      act(() => {
        result.current[1]({ type: 'RESTART' });
      });

      const [state] = result.current;
      expect(state.phase).toBe('START');
      expect(state.currentQuestionIndex).toBe(0);
      expect(state.selectedAnswerId).toBeNull();
      expect(state.answerStatus).toBe('idle');
      expect(state.earnedPrize).toBeNull();
      expect(state.isGameWon).toBe(false);
    });

    it('SELECT_ANSWER during wrong status is ignored', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a2' });
      });
      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });

      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a3' });
      });

      const [state] = result.current;
      expect(state.selectedAnswerId).toBe('q1a2');
      expect(state.answerStatus).toBe('wrong');
    });

    it('CONFIRM_ANSWER during wrong status is ignored', () => {
      const { result } = renderHook(() => useGameReducer(mockPrizes));

      act(() => {
        result.current[1]({ type: 'START_GAME' });
      });
      act(() => {
        result.current[1]({ type: 'SELECT_ANSWER', answerId: 'q1a2' });
      });
      act(() => {
        result.current[1]({ type: 'REVEAL_ANSWER' });
      });

      act(() => {
        result.current[1]({ type: 'CONFIRM_ANSWER' });
      });

      const [state] = result.current;
      expect(state.answerStatus).toBe('wrong');
    });
  });
});
