import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    return <img alt={props.alt} {...props} />;
  },
}));

vi.mock('@/hooks/useSoundManager', () => ({
  useSoundManager: () => ({
    playSound: vi.fn(),
    stopSound: vi.fn(),
    stopAllSounds: vi.fn(),
    isMuted: false,
    toggleMute: vi.fn(),
    initAudio: vi.fn(),
  }),
}));

vi.mock('@/config/game.json', () => ({
  default: {
    gameName: 'Test Millionaire',
    currency: '$',
    prizes: [
      {
        questionNumber: 1,
        amount: '$500',
        value: 500,
        isMilestone: false,
      },
      {
        questionNumber: 2,
        amount: '$1,000',
        value: 1000,
        isMilestone: true,
      },
      {
        questionNumber: 3,
        amount: '$2,000',
        value: 2000,
        isMilestone: false,
      },
    ],
    questions: [
      {
        id: 'q1',
        text: 'Question 1?',
        answers: [
          { id: 'q1a1', text: 'Correct Answer 1', isCorrect: true },
          { id: 'q1a2', text: 'Wrong A', isCorrect: false },
          { id: 'q1a3', text: 'Wrong B', isCorrect: false },
          { id: 'q1a4', text: 'Wrong C', isCorrect: false },
        ],
      },
      {
        id: 'q2',
        text: 'Question 2?',
        answers: [
          { id: 'q2a1', text: 'Wrong D', isCorrect: false },
          { id: 'q2a2', text: 'Correct Answer 2', isCorrect: true },
          { id: 'q2a3', text: 'Wrong E', isCorrect: false },
          { id: 'q2a4', text: 'Wrong F', isCorrect: false },
        ],
      },
      {
        id: 'q3',
        text: 'Question 3?',
        answers: [
          { id: 'q3a1', text: 'Wrong G', isCorrect: false },
          { id: 'q3a2', text: 'Wrong H', isCorrect: false },
          { id: 'q3a3', text: 'Wrong I', isCorrect: false },
          { id: 'q3a4', text: 'Correct Answer 3', isCorrect: true },
        ],
      },
    ],
  },
}));

import { Game } from './Game';

const CONFIRM_DELAY = 1000;
const CORRECT_DELAY = 1500;
const WRONG_DISPLAY_DELAY = 1500;

const advanceTimer = (ms: number) => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

describe('Game integration', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the start screen initially', () => {
    render(<Game />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Test Millionaire',
    );
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  it('transitions from start screen to question screen when Start is clicked', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Question 1?',
    );
    expect(screen.getByText('Correct Answer 1')).toBeInTheDocument();
  });

  it('completes full game flow: start -> answer correctly -> next question -> game over (win)', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));
    expect(screen.getByText('Question 1?')).toBeInTheDocument();

    await user.click(screen.getByText('Correct Answer 1'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(CORRECT_DELAY);

    expect(screen.getByText('Question 2?')).toBeInTheDocument();

    await user.click(screen.getByText('Correct Answer 2'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(CORRECT_DELAY);

    expect(screen.getByText('Question 3?')).toBeInTheDocument();

    await user.click(screen.getByText('Correct Answer 3'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(CORRECT_DELAY);

    expect(screen.getByText('Total score:')).toBeInTheDocument();
    expect(screen.getByText('$2,000 earned')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Try again' }),
    ).toBeInTheDocument();
  });

  it('shows game over screen with $0 earned when first question is answered wrong', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));
    await user.click(screen.getByText('Wrong A'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(WRONG_DISPLAY_DELAY);

    expect(screen.getByText('$0 earned')).toBeInTheDocument();
  });

  it('shows milestone prize when wrong answer is given after passing a milestone', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));

    await user.click(screen.getByText('Correct Answer 1'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(CORRECT_DELAY);

    expect(screen.getByText('Question 2?')).toBeInTheDocument();
    await user.click(screen.getByText('Correct Answer 2'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(CORRECT_DELAY);

    expect(screen.getByText('Question 3?')).toBeInTheDocument();
    await user.click(screen.getByText('Wrong G'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(WRONG_DISPLAY_DELAY);

    expect(screen.getByText('$1,000 earned')).toBeInTheDocument();
  });

  it('restarts the game from game over screen', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));
    await user.click(screen.getByText('Wrong A'));
    advanceTimer(CONFIRM_DELAY);
    advanceTimer(WRONG_DISPLAY_DELAY);

    expect(screen.getByText('$0 earned')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Test Millionaire',
    );
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  it('disables answer selection after an answer is chosen', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));
    await user.click(screen.getByText('Correct Answer 1'));

    const answersGroup = screen.getByRole('group', { name: 'Answer options' });
    const buttons = within(answersGroup).getAllByRole('button');
    buttons.forEach((button) => {
      expect(button).toBeDisabled();
    });
  });

  it('shows the prize ladder during gameplay', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));

    expect(screen.getByText('$500')).toBeInTheDocument();
    expect(screen.getByText('$1,000')).toBeInTheDocument();
    expect(screen.getByText('$2,000')).toBeInTheDocument();
  });

  it('opens the prize ladder via the menu button', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));
    await user.click(screen.getByRole('button', { name: 'Open prize ladder' }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).toHaveAttribute(
      'aria-label',
      'Prize ladder',
    );
  });

  it('can start a new game after winning and play again', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<Game />);

    await user.click(screen.getByRole('button', { name: 'Start' }));

    for (const answer of [
      'Correct Answer 1',
      'Correct Answer 2',
      'Correct Answer 3',
    ]) {
      await user.click(screen.getByText(answer));
      advanceTimer(CONFIRM_DELAY);
      advanceTimer(CORRECT_DELAY);
    }

    expect(screen.getByText('$2,000 earned')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Try again' }));
    await user.click(screen.getByRole('button', { name: 'Start' }));

    expect(screen.getByText('Question 1?')).toBeInTheDocument();
  });
});
