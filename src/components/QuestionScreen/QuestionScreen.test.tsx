import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { Question } from '@/types/game';
import { AnswerStatus } from '@/types/game';

import { QuestionScreen } from './QuestionScreen';

const mockQuestion: Question = {
  id: 'q1',
  text: 'What does HTML stand for?',
  answers: [
    { id: 'q1a1', text: 'Hyper Text Markup Language', isCorrect: true },
    { id: 'q1a2', text: 'High Tech Modern Language', isCorrect: false },
    { id: 'q1a3', text: 'Home Tool Markup Language', isCorrect: false },
    {
      id: 'q1a4',
      text: 'Hyperlink Text Management Language',
      isCorrect: false,
    },
  ],
};

describe('QuestionScreen', () => {
  const defaultProps = {
    question: mockQuestion,
    selectedAnswerId: null,
    answerStatus: AnswerStatus.Idle,
    onSelectAnswer: vi.fn(),
  };

  it('renders the question text', () => {
    render(<QuestionScreen {...defaultProps} />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'What does HTML stand for?',
    );
  });

  it('renders all four answer options', () => {
    render(<QuestionScreen {...defaultProps} />);

    const answersGroup = screen.getByRole('group', { name: 'Answer options' });
    const buttons = within(answersGroup).getAllByRole('button');

    expect(buttons).toHaveLength(4);
  });

  it('renders answer text for each option', () => {
    render(<QuestionScreen {...defaultProps} />);

    expect(screen.getByText('Hyper Text Markup Language')).toBeInTheDocument();
    expect(screen.getByText('High Tech Modern Language')).toBeInTheDocument();
    expect(screen.getByText('Home Tool Markup Language')).toBeInTheDocument();
    expect(
      screen.getByText('Hyperlink Text Management Language'),
    ).toBeInTheDocument();
  });

  it('renders answer labels (A, B, C, D)', () => {
    render(<QuestionScreen {...defaultProps} />);

    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
    expect(screen.getByText('C')).toBeInTheDocument();
    expect(screen.getByText('D')).toBeInTheDocument();
  });

  it('calls onSelectAnswer with the answer id when an answer is clicked', async () => {
    const onSelectAnswer = vi.fn();
    const user = userEvent.setup();

    render(
      <QuestionScreen {...defaultProps} onSelectAnswer={onSelectAnswer} />,
    );

    await user.click(screen.getByText('Hyper Text Markup Language'));

    expect(onSelectAnswer).toHaveBeenCalledTimes(1);
    expect(onSelectAnswer).toHaveBeenCalledWith('q1a1');
  });

  it('disables answer buttons when answerStatus is selected', () => {
    render(
      <QuestionScreen
        {...defaultProps}
        selectedAnswerId="q1a1"
        answerStatus={AnswerStatus.Selected}
      />,
    );

    const answersGroup = screen.getByRole('group', { name: 'Answer options' });
    const buttons = within(answersGroup).getAllByRole('button');

    buttons.forEach((button) => {
      expect(button).toBeDisabled();
    });
  });

  it('disables answer buttons when answerStatus is correct', () => {
    render(
      <QuestionScreen
        {...defaultProps}
        selectedAnswerId="q1a1"
        answerStatus={AnswerStatus.Correct}
      />,
    );

    const answersGroup = screen.getByRole('group', { name: 'Answer options' });
    const buttons = within(answersGroup).getAllByRole('button');

    buttons.forEach((button) => {
      expect(button).toBeDisabled();
    });
  });

  it('disables answer buttons when answerStatus is wrong', () => {
    render(
      <QuestionScreen
        {...defaultProps}
        selectedAnswerId="q1a2"
        answerStatus={AnswerStatus.Wrong}
      />,
    );

    const answersGroup = screen.getByRole('group', { name: 'Answer options' });
    const buttons = within(answersGroup).getAllByRole('button');

    buttons.forEach((button) => {
      expect(button).toBeDisabled();
    });
  });

  it('has an aria-live polite region for the question', () => {
    render(<QuestionScreen {...defaultProps} />);

    const questionHeading = screen.getByRole('heading', { level: 2 });
    expect(questionHeading).toHaveAttribute('aria-live', 'polite');
  });

  it('handles questions with more than 4 answers', () => {
    const fiveAnswerQuestion: Question = {
      id: 'q5',
      text: 'Which hook is used for side effects in React?',
      answers: [
        { id: 'q5a1', text: 'useState', isCorrect: false },
        { id: 'q5a2', text: 'useEffect', isCorrect: true },
        { id: 'q5a3', text: 'useContext', isCorrect: false },
        { id: 'q5a4', text: 'useCallback', isCorrect: false },
        { id: 'q5a5', text: 'useReducer', isCorrect: false },
      ],
    };

    render(<QuestionScreen {...defaultProps} question={fiveAnswerQuestion} />);

    const answersGroup = screen.getByRole('group', { name: 'Answer options' });
    const buttons = within(answersGroup).getAllByRole('button');

    expect(buttons).toHaveLength(5);
  });
});
