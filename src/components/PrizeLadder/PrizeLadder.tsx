'use client';

import { useCallback, useEffect, useMemo } from 'react';

import type { StepState } from '@/components/PrizeLadderStep';
import { PrizeLadderStep } from '@/components/PrizeLadderStep';
import type { PrizeStep } from '@/types/game';

import styles from './PrizeLadder.module.css';

type PrizeLadderProps = {
  prizes: PrizeStep[];
  currentQuestionIndex: number;
  isOpen: boolean;
  onClose: () => void;
};

const getStepState = (
  stepIndex: number,
  currentQuestionIndex: number,
): StepState => {
  if (stepIndex === currentQuestionIndex) return 'current';
  if (stepIndex < currentQuestionIndex) return 'finished';
  return 'inactive';
};

const PrizeLadder = ({
  prizes,
  currentQuestionIndex,
  isOpen,
  onClose,
}: PrizeLadderProps) => {
  const reversedPrizes = useMemo(() => [...prizes].reverse(), [prizes]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
      }
    },
    [isOpen, onClose],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <>
      {isOpen && (
        <div className={styles.overlay} onClick={onClose} role="presentation" />
      )}
      <aside
        className={`${styles.panel} ${isOpen ? styles.open : ''}`}
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? 'true' : undefined}
        aria-label={isOpen ? 'Prize ladder' : undefined}
      >
        <button
          className={styles.closeButton}
          onClick={onClose}
          type="button"
          aria-label="Close prize ladder"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className={styles.steps}>
          {reversedPrizes.map((prize) => (
            <PrizeLadderStep
              key={prize.questionNumber}
              prize={prize}
              state={getStepState(
                prize.questionNumber - 1,
                currentQuestionIndex,
              )}
            />
          ))}
        </div>
      </aside>
    </>
  );
};

export { PrizeLadder };
export type { PrizeLadderProps };
