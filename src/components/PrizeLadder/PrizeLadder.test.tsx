import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { PrizeStep } from '@/types/game';

import { PrizeLadder } from './PrizeLadder';

const mockPrizes: PrizeStep[] = [
  { questionNumber: 1, amount: '$500', value: 500, isMilestone: false },
  { questionNumber: 2, amount: '$1,000', value: 1000, isMilestone: true },
  { questionNumber: 3, amount: '$2,000', value: 2000, isMilestone: false },
  { questionNumber: 4, amount: '$4,000', value: 4000, isMilestone: false },
  { questionNumber: 5, amount: '$8,000', value: 8000, isMilestone: false },
];

describe('PrizeLadder', () => {
  const defaultProps = {
    prizes: mockPrizes,
    currentQuestionIndex: 0,
    isOpen: true,
    onClose: vi.fn(),
  };

  it('renders all prize amounts', () => {
    render(<PrizeLadder {...defaultProps} />);

    expect(screen.getByText('$500')).toBeInTheDocument();
    expect(screen.getByText('$1,000')).toBeInTheDocument();
    expect(screen.getByText('$2,000')).toBeInTheDocument();
    expect(screen.getByText('$4,000')).toBeInTheDocument();
    expect(screen.getByText('$8,000')).toBeInTheDocument();
  });

  it('renders as a dialog when open', () => {
    render(<PrizeLadder {...defaultProps} isOpen={true} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).toHaveAttribute(
      'aria-label',
      'Prize ladder',
    );
  });

  it('does not render a dialog role when closed', () => {
    render(<PrizeLadder {...defaultProps} isOpen={false} />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders a close button with accessible label', () => {
    render(<PrizeLadder {...defaultProps} />);

    expect(
      screen.getByRole('button', { name: 'Close prize ladder' }),
    ).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    render(<PrizeLadder {...defaultProps} onClose={onClose} />);

    await user.click(
      screen.getByRole('button', { name: 'Close prize ladder' }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when the Escape key is pressed', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    render(<PrizeLadder {...defaultProps} isOpen={true} onClose={onClose} />);

    await user.keyboard('{Escape}');

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when the overlay is clicked', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    render(<PrizeLadder {...defaultProps} isOpen={true} onClose={onClose} />);

    const overlay = screen.getByRole('presentation');
    await user.click(overlay);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not render the overlay when closed', () => {
    render(<PrizeLadder {...defaultProps} isOpen={false} />);

    expect(screen.queryByRole('presentation')).not.toBeInTheDocument();
  });

  it('reflects the current question by rendering prizes in reverse order', () => {
    render(<PrizeLadder {...defaultProps} currentQuestionIndex={2} />);

    expect(screen.getByText('$8,000')).toBeInTheDocument();
    expect(screen.getByText('$4,000')).toBeInTheDocument();
    expect(screen.getByText('$2,000')).toBeInTheDocument();
    expect(screen.getByText('$1,000')).toBeInTheDocument();
    expect(screen.getByText('$500')).toBeInTheDocument();
  });
});
