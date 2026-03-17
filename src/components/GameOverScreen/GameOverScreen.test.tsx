import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { PrizeStep } from '@/types/game';

import { GameOverScreen } from './GameOverScreen';

vi.mock('next/image', () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    return <img alt={props.alt} {...props} />;
  },
}));

describe('GameOverScreen', () => {
  const milestoneprize: PrizeStep = {
    questionNumber: 6,
    amount: '$16,000',
    value: 16000,
    isMilestone: true,
  };

  it('displays "Total score:" label', () => {
    render(<GameOverScreen earnedPrize={milestoneprize} onRestart={vi.fn()} />);

    expect(screen.getByText('Total score:')).toBeInTheDocument();
  });

  it('displays the correct prize amount when a prize was earned', () => {
    render(<GameOverScreen earnedPrize={milestoneprize} onRestart={vi.fn()} />);

    expect(screen.getByText('$16,000 earned')).toBeInTheDocument();
  });

  it('displays "$0 earned" when no prize was earned', () => {
    render(<GameOverScreen earnedPrize={null} onRestart={vi.fn()} />);

    expect(screen.getByText('$0 earned')).toBeInTheDocument();
  });

  it('renders a "Try again" button', () => {
    render(<GameOverScreen earnedPrize={milestoneprize} onRestart={vi.fn()} />);

    expect(
      screen.getByRole('button', { name: 'Try again' }),
    ).toBeInTheDocument();
  });

  it('calls onRestart when "Try again" is clicked', async () => {
    const onRestart = vi.fn();
    const user = userEvent.setup();

    render(
      <GameOverScreen earnedPrize={milestoneprize} onRestart={onRestart} />,
    );

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(onRestart).toHaveBeenCalledTimes(1);
  });

  it('displays different prize amounts correctly', () => {
    const bigPrize: PrizeStep = {
      questionNumber: 12,
      amount: '$1,000,000',
      value: 1000000,
      isMilestone: true,
    };

    render(<GameOverScreen earnedPrize={bigPrize} onRestart={vi.fn()} />);

    expect(screen.getByText('$1,000,000 earned')).toBeInTheDocument();
  });

  it('renders the prize amount in a heading', () => {
    render(<GameOverScreen earnedPrize={milestoneprize} onRestart={vi.fn()} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      '$16,000 earned',
    );
  });
});
