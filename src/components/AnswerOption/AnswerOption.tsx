import { memo, useCallback } from 'react';

import { AnswerStatus } from '@/types/game';

import styles from './AnswerOption.module.css';

type HexagonState = 'inactive' | 'hover' | 'selected' | 'correct' | 'wrong';

type AnswerOptionProps = {
  answerId: string;
  label: string;
  text: string;
  state: HexagonState;
  disabled: boolean;
  onClick: (answerId: string) => void;
};

const getStateFromStatus = (
  status: AnswerStatus,
  isSelected: boolean,
  isCorrect: boolean,
): HexagonState => {
  switch (status) {
    case AnswerStatus.Idle:
      return 'inactive';
    case AnswerStatus.Selected:
      return isSelected ? 'selected' : 'inactive';
    case AnswerStatus.Correct:
      return isCorrect ? 'correct' : 'inactive';
    case AnswerStatus.Wrong:
      if (isSelected) return 'wrong';
      if (isCorrect) return 'correct';
      return 'inactive';
  }
};

const AnswerOption = memo(
  ({ answerId, label, text, state, disabled, onClick }: AnswerOptionProps) => {
    const handleClick = useCallback(() => {
      onClick(answerId);
    }, [onClick, answerId]);

    return (
      <button
        className={`${styles.wrapper} ${styles[state]}`}
        onClick={handleClick}
        disabled={disabled}
        type="button"
      >
        <svg
          className={styles.hexSvgDesktop}
          viewBox="0 0 405 72"
          fill="none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <path
            className={styles.hexShape}
            d="M48.0518 0.5H356.948C360.648 0.500069 364.122 2.27998 366.283 5.2832L388.383 36L366.283 66.7168C364.122 69.72 360.648 71.4999 356.948 71.5H48.0518C44.3519 71.4999 40.8777 69.72 38.7168 66.7168L16.6162 36L38.7168 5.2832C40.8777 2.27998 44.3519 0.500067 48.0518 0.5Z"
            vectorEffect="non-scaling-stroke"
          />
          <line
            className={styles.hexLine}
            x1="0"
            y1="36"
            x2="17"
            y2="36"
            vectorEffect="non-scaling-stroke"
          />
          <line
            className={styles.hexLine}
            x1="388"
            y1="36"
            x2="405"
            y2="36"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <span className={styles.hexCss} aria-hidden="true" />

        <span className={styles.content}>
          <span className={styles.label}>{label}</span>
          <span className={styles.text}>{text}</span>
        </span>
      </button>
    );
  },
);

AnswerOption.displayName = 'AnswerOption';

export { AnswerOption, getStateFromStatus };
export type { AnswerOptionProps, HexagonState };
