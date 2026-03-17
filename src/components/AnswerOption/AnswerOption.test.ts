import { describe, expect, it } from 'vitest';

import { getStateFromStatus } from '@/components/AnswerOption';
import { AnswerStatus } from '@/types/game';

describe('getStateFromStatus', () => {
  it('returns inactive for idle status', () => {
    expect(getStateFromStatus(AnswerStatus.Idle, false, false)).toBe(
      'inactive',
    );
    expect(getStateFromStatus(AnswerStatus.Idle, true, false)).toBe('inactive');
    expect(getStateFromStatus(AnswerStatus.Idle, false, true)).toBe('inactive');
    expect(getStateFromStatus(AnswerStatus.Idle, true, true)).toBe('inactive');
  });

  it('returns selected for selected status when isSelected', () => {
    expect(getStateFromStatus(AnswerStatus.Selected, true, false)).toBe(
      'selected',
    );
    expect(getStateFromStatus(AnswerStatus.Selected, true, true)).toBe(
      'selected',
    );
  });

  it('returns inactive for selected status when not isSelected', () => {
    expect(getStateFromStatus(AnswerStatus.Selected, false, false)).toBe(
      'inactive',
    );
    expect(getStateFromStatus(AnswerStatus.Selected, false, true)).toBe(
      'inactive',
    );
  });

  it('returns correct for correct status when isCorrect', () => {
    expect(getStateFromStatus(AnswerStatus.Correct, false, true)).toBe(
      'correct',
    );
    expect(getStateFromStatus(AnswerStatus.Correct, true, true)).toBe(
      'correct',
    );
  });

  it('returns inactive for correct status when not isCorrect', () => {
    expect(getStateFromStatus(AnswerStatus.Correct, false, false)).toBe(
      'inactive',
    );
    expect(getStateFromStatus(AnswerStatus.Correct, true, false)).toBe(
      'inactive',
    );
  });

  it('returns wrong for wrong status when isSelected', () => {
    expect(getStateFromStatus(AnswerStatus.Wrong, true, false)).toBe('wrong');
  });

  it('returns correct for wrong status when isCorrect (reveals correct answer)', () => {
    expect(getStateFromStatus(AnswerStatus.Wrong, false, true)).toBe('correct');
  });

  it('returns inactive for wrong status when neither selected nor correct', () => {
    expect(getStateFromStatus(AnswerStatus.Wrong, false, false)).toBe(
      'inactive',
    );
  });

  it('returns wrong for wrong status when both isSelected and isCorrect', () => {
    expect(getStateFromStatus(AnswerStatus.Wrong, true, true)).toBe('wrong');
  });
});
