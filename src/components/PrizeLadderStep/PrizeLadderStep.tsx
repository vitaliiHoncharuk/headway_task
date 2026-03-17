import type { PrizeStep } from '@/types/game';

import styles from './PrizeLadderStep.module.css';

type StepState = 'inactive' | 'current' | 'finished';

type PrizeLadderStepProps = {
  prize: PrizeStep;
  state: StepState;
};

const STROKE_MAP: Record<StepState, string> = {
  inactive: 'var(--color-black-40)',
  current: 'var(--color-orange-100)',
  finished: 'var(--color-black-40)',
};

const StepHexagonSvg = ({ state }: { state: StepState }) => {
  const stroke = STROKE_MAP[state];

  return (
    <>
      {/* Desktop SVG (376x40, 69px arrow lines) */}
      <svg
        className={styles.hexagonSvgDesktop}
        viewBox="0 0 376 40"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M90.2871 0.5H285.713C289.126 0.500018 292.363 2.0158 294.548 4.6377L307.349 20L294.548 35.3623C292.363 37.9842 289.126 39.5 285.713 39.5H90.2871C86.8742 39.5 83.6371 37.9842 81.4521 35.3623L68.6504 20L81.4521 4.6377C83.6371 2.0158 86.8742 0.500017 90.2871 0.5Z"
          stroke={stroke}
          strokeWidth="1"
          fill="var(--color-white-100)"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="20"
          x2="69"
          y2="20"
          stroke={stroke}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="307"
          y1="20"
          x2="376"
          y2="20"
          stroke={stroke}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Mobile SVG (320x32, 41px arrow lines) */}
      <svg
        className={styles.hexagonSvgMobile}
        viewBox="0 0 320 32"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M61.4 0.5H258.6C262 0.5 265 1.6 267.2 3.7L280 16L267.2 28.3C265 30.4 262 31.5 258.6 31.5H61.4C58 31.5 55 30.4 52.8 28.3L40 16L52.8 3.7C55 1.6 58 0.5 61.4 0.5Z"
          stroke={stroke}
          strokeWidth="1"
          fill="var(--color-white-100)"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="16"
          x2="41"
          y2="16"
          stroke={stroke}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="279"
          y1="16"
          x2="320"
          y2="16"
          stroke={stroke}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
};

const PrizeLadderStep = ({ prize, state }: PrizeLadderStepProps) => {
  return (
    <div className={`${styles.wrapper} ${styles[state]}`}>
      <StepHexagonSvg state={state} />
      <span className={styles.amount}>{prize.amount}</span>
    </div>
  );
};

export { PrizeLadderStep };
export type { PrizeLadderStepProps, StepState };
