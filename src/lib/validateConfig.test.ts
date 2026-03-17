import { describe, expect, it } from 'vitest';

import { validateConfig } from '@/lib/validateConfig';

describe('validateConfig', () => {
  const validConfig = {
    gameName: 'Test Game',
    currency: '$',
    prizes: [
      { questionNumber: 1, amount: '$500', value: 500, isMilestone: false },
    ],
    questions: [
      {
        id: 'q1',
        text: 'Question?',
        answers: [
          { id: 'a1', text: 'A', isCorrect: true },
          { id: 'a2', text: 'B', isCorrect: false },
          { id: 'a3', text: 'C', isCorrect: false },
          { id: 'a4', text: 'D', isCorrect: false },
        ],
      },
    ],
  };

  it('validates a correct config', () => {
    const result = validateConfig(validConfig);
    expect(result.valid).toBe(true);
  });

  it('rejects non-object config', () => {
    const result = validateConfig('not an object');
    expect(result.valid).toBe(false);
  });

  it('rejects null config', () => {
    const result = validateConfig(null);
    expect(result.valid).toBe(false);
  });

  it('rejects missing gameName', () => {
    const result = validateConfig({ ...validConfig, gameName: '' });
    expect(result.valid).toBe(false);
  });

  it('rejects mismatched prizes and questions length', () => {
    const result = validateConfig({
      ...validConfig,
      prizes: [
        ...validConfig.prizes,
        { questionNumber: 2, amount: '$1000', value: 1000, isMilestone: false },
      ],
    });
    expect(result.valid).toBe(false);
  });

  it('rejects questions with less than 4 answers', () => {
    const result = validateConfig({
      ...validConfig,
      questions: [
        {
          id: 'q1',
          text: 'Question?',
          answers: [
            { id: 'a1', text: 'A', isCorrect: true },
            { id: 'a2', text: 'B', isCorrect: false },
          ],
        },
      ],
    });
    expect(result.valid).toBe(false);
  });

  it('rejects questions with no correct answer', () => {
    const result = validateConfig({
      ...validConfig,
      questions: [
        {
          id: 'q1',
          text: 'Question?',
          answers: [
            { id: 'a1', text: 'A', isCorrect: false },
            { id: 'a2', text: 'B', isCorrect: false },
            { id: 'a3', text: 'C', isCorrect: false },
            { id: 'a4', text: 'D', isCorrect: false },
          ],
        },
      ],
    });
    expect(result.valid).toBe(false);
  });

  describe('prize field validation', () => {
    it('accepts config with valid prize fields', () => {
      const result = validateConfig(validConfig);
      expect(result.valid).toBe(true);
    });
  });

  describe('answer field validation', () => {
    it('rejects answer with missing id (question id is non-string)', () => {
      const result = validateConfig({
        ...validConfig,
        questions: [
          {
            id: 123, // not a string
            text: 'Question?',
            answers: [
              { id: 'a1', text: 'A', isCorrect: true },
              { id: 'a2', text: 'B', isCorrect: false },
              { id: 'a3', text: 'C', isCorrect: false },
              { id: 'a4', text: 'D', isCorrect: false },
            ],
          },
        ],
      });
      expect(result.valid).toBe(false);
    });

    it('rejects question with empty text', () => {
      const result = validateConfig({
        ...validConfig,
        questions: [
          {
            id: 'q1',
            text: '',
            answers: [
              { id: 'a1', text: 'A', isCorrect: true },
              { id: 'a2', text: 'B', isCorrect: false },
              { id: 'a3', text: 'C', isCorrect: false },
              { id: 'a4', text: 'D', isCorrect: false },
            ],
          },
        ],
      });
      expect(result.valid).toBe(false);
    });

    it('rejects question with non-array answers', () => {
      const result = validateConfig({
        ...validConfig,
        questions: [
          {
            id: 'q1',
            text: 'Question?',
            answers: 'not an array',
          },
        ],
      });
      expect(result.valid).toBe(false);
    });
  });

  describe('edge cases', () => {
    it('accepts config with exactly 1 question (minimum)', () => {
      const result = validateConfig(validConfig);
      expect(result.valid).toBe(true);
    });

    it('accepts config with 5+ answers per question', () => {
      const result = validateConfig({
        ...validConfig,
        questions: [
          {
            id: 'q1',
            text: 'Question?',
            answers: [
              { id: 'a1', text: 'A', isCorrect: true },
              { id: 'a2', text: 'B', isCorrect: false },
              { id: 'a3', text: 'C', isCorrect: false },
              { id: 'a4', text: 'D', isCorrect: false },
              { id: 'a5', text: 'E', isCorrect: false },
              { id: 'a6', text: 'F', isCorrect: false },
            ],
          },
        ],
      });
      expect(result.valid).toBe(true);
    });

    it('accepts config where all answers are correct', () => {
      const result = validateConfig({
        ...validConfig,
        questions: [
          {
            id: 'q1',
            text: 'Question?',
            answers: [
              { id: 'a1', text: 'A', isCorrect: true },
              { id: 'a2', text: 'B', isCorrect: true },
              { id: 'a3', text: 'C', isCorrect: true },
              { id: 'a4', text: 'D', isCorrect: true },
            ],
          },
        ],
      });
      expect(result.valid).toBe(true);
    });

    it('accepts config with exactly 4 answers (minimum)', () => {
      const result = validateConfig(validConfig);
      expect(result.valid).toBe(true);
    });

    it('rejects config with empty prizes array', () => {
      const result = validateConfig({
        ...validConfig,
        prizes: [],
      });
      expect(result.valid).toBe(false);
    });

    it('rejects config with empty questions array', () => {
      const result = validateConfig({
        ...validConfig,
        questions: [],
      });
      expect(result.valid).toBe(false);
    });

    it('rejects config with missing currency', () => {
      const result = validateConfig({
        ...validConfig,
        currency: '',
      });
      expect(result.valid).toBe(false);
    });
  });
});
