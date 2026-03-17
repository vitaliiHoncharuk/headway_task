import { describe, expect, it } from 'vitest';

import { getAnswerLabel, getEarnedPrize } from '@/lib/gameHelpers';
import type { PrizeStep } from '@/types/game';

const mockPrizes: PrizeStep[] = [
  { questionNumber: 1, amount: '$500', value: 500, isMilestone: false },
  { questionNumber: 2, amount: '$1,000', value: 1000, isMilestone: true },
  { questionNumber: 3, amount: '$2,000', value: 2000, isMilestone: false },
  { questionNumber: 4, amount: '$4,000', value: 4000, isMilestone: false },
  { questionNumber: 5, amount: '$8,000', value: 8000, isMilestone: true },
];

describe('getAnswerLabel', () => {
  it('returns A for index 0', () => {
    expect(getAnswerLabel(0)).toBe('A');
  });

  it('returns B for index 1', () => {
    expect(getAnswerLabel(1)).toBe('B');
  });

  it('returns D for index 3', () => {
    expect(getAnswerLabel(3)).toBe('D');
  });

  it('returns fallback number string for index >= 26', () => {
    expect(getAnswerLabel(26)).toBe('27');
    expect(getAnswerLabel(30)).toBe('31');
  });
});

describe('getEarnedPrize', () => {
  it('returns null when no milestones have been passed', () => {
    expect(getEarnedPrize(0, mockPrizes)).toBeNull();
    expect(getEarnedPrize(1, mockPrizes)).toBeNull();
  });

  it('returns the last milestone passed', () => {
    expect(getEarnedPrize(2, mockPrizes)).toEqual(mockPrizes[1]);
    expect(getEarnedPrize(3, mockPrizes)).toEqual(mockPrizes[1]);
    expect(getEarnedPrize(4, mockPrizes)).toEqual(mockPrizes[1]);
  });

  it('returns the latest milestone when multiple have been passed', () => {
    expect(getEarnedPrize(5, mockPrizes)).toEqual(mockPrizes[4]);
  });

  it('returns null for empty prizes array', () => {
    expect(getEarnedPrize(0, [])).toBeNull();
    expect(getEarnedPrize(3, [])).toBeNull();
  });

  it('returns null when all prizes are milestones but index is 0', () => {
    const allMilestones: PrizeStep[] = [
      { questionNumber: 1, amount: '$500', value: 500, isMilestone: true },
      { questionNumber: 2, amount: '$1,000', value: 1000, isMilestone: true },
    ];
    expect(getEarnedPrize(0, allMilestones)).toBeNull();
  });

  it('returns last milestone when all prizes are milestones', () => {
    const allMilestones: PrizeStep[] = [
      { questionNumber: 1, amount: '$500', value: 500, isMilestone: true },
      { questionNumber: 2, amount: '$1,000', value: 1000, isMilestone: true },
      { questionNumber: 3, amount: '$2,000', value: 2000, isMilestone: true },
    ];
    expect(getEarnedPrize(3, allMilestones)).toEqual(allMilestones[2]);
  });

  it('returns null when no prizes are milestones', () => {
    const noMilestones: PrizeStep[] = [
      { questionNumber: 1, amount: '$500', value: 500, isMilestone: false },
      { questionNumber: 2, amount: '$1,000', value: 1000, isMilestone: false },
    ];
    expect(getEarnedPrize(2, noMilestones)).toBeNull();
  });
});
