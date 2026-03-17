import type { PrizeStep } from '@/types/game';

const ANSWER_LABELS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const getAnswerLabel = (index: number): string => {
  return ANSWER_LABELS[index] ?? String(index + 1);
};

export const getEarnedPrize = (
  questionIndex: number,
  prizes: PrizeStep[],
): PrizeStep | null => {
  if (prizes.length === 0) {
    return null;
  }

  let lastMilestone: PrizeStep | null = null;

  for (let i = 0; i < questionIndex; i++) {
    const prize = prizes[i];
    if (prize?.isMilestone) {
      lastMilestone = prize;
    }
  }

  return lastMilestone;
};
