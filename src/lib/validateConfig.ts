import { z } from 'zod';

import type { GameConfig } from '@/types/game';

const answerSchema = z.object({
  id: z.string().min(1, 'id must be a non-empty string'),
  text: z.string().min(1, 'text must be a non-empty string'),
  isCorrect: z.boolean(),
});

const questionSchema = z
  .object({
    id: z.string(),
    text: z.string().min(1, 'text must be a non-empty string'),
    answers: z.array(answerSchema).min(4, 'must have at least 4 answers'),
  })
  .refine((q) => q.answers.some((a) => a.isCorrect), {
    message: 'must have at least 1 correct answer',
  });

const prizeSchema = z.object({
  questionNumber: z.number(),
  amount: z.string().min(1, 'amount must be a non-empty string'),
  value: z.number().positive('value must be a number greater than 0'),
  isMilestone: z.boolean(),
});

const gameConfigSchema = z
  .object({
    gameName: z.string().min(1, 'gameName must be a non-empty string'),
    currency: z.string().min(1, 'currency must be a non-empty string'),
    prizes: z.array(prizeSchema).min(1, 'prizes must be a non-empty array'),
    questions: z
      .array(questionSchema)
      .min(1, 'questions must be a non-empty array'),
  })
  .refine((c) => c.prizes.length === c.questions.length, {
    message: 'prizes and questions must have the same length',
  });

type ValidationResult =
  | { valid: true; config: GameConfig }
  | { valid: false; errors: string[] };

export const validateConfig = (data: unknown): ValidationResult => {
  const result = gameConfigSchema.safeParse(data);

  if (result.success) {
    return { valid: true, config: result.data };
  }

  const errors = result.error.issues.map((issue) => {
    const path = issue.path.length > 0 ? `${issue.path.join('.')}: ` : '';
    return `${path}${issue.message}`;
  });

  return { valid: false, errors };
};
