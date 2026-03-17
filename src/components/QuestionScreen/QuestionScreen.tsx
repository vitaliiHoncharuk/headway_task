import { memo, useCallback } from 'react';

import { AnswerOption, getStateFromStatus } from '@/components/AnswerOption';
import { getAnswerLabel } from '@/lib/gameHelpers';
import type { Question } from '@/types/game';
import { AnswerStatus } from '@/types/game';

import styles from './QuestionScreen.module.css';

type QuestionScreenProps = {
  question: Question;
  selectedAnswerId: string | null;
  answerStatus: AnswerStatus;
  onSelectAnswer: (answerId: string) => void;
};

const MemoizedAnswerOption = memo(AnswerOption);

const QuestionScreen = ({
  question,
  selectedAnswerId,
  answerStatus,
  onSelectAnswer,
}: QuestionScreenProps) => {
  const isInteractionDisabled = answerStatus !== AnswerStatus.Idle;

  const handleAnswerClick = useCallback(
    (answerId: string) => {
      onSelectAnswer(answerId);
    },
    [onSelectAnswer],
  );

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.question} aria-live="polite">
        {question.text}
      </h2>
      <div className={styles.answers} role="group" aria-label="Answer options">
        {question.answers.map((answer, index) => {
          const state = getStateFromStatus(
            answerStatus,
            answer.id === selectedAnswerId,
            answer.isCorrect,
          );

          return (
            <MemoizedAnswerOption
              key={answer.id}
              answerId={answer.id}
              label={getAnswerLabel(index)}
              text={answer.text}
              state={state}
              disabled={isInteractionDisabled}
              onClick={handleAnswerClick}
            />
          );
        })}
      </div>
    </div>
  );
};

export { QuestionScreen };
export type { QuestionScreenProps };
