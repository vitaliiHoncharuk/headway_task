import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { StartScreen } from './StartScreen';

vi.mock('next/image', () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    return <img alt={props.alt} {...props} />;
  },
}));

describe('StartScreen', () => {
  const defaultProps = {
    gameName: 'Who wants to be a millionaire?',
    onStart: vi.fn(),
  };

  it('renders the game name as a heading', () => {
    render(<StartScreen {...defaultProps} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Who wants to be a millionaire?',
    );
  });

  it('renders a Start button', () => {
    render(<StartScreen {...defaultProps} />);

    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  it('calls onStart when the Start button is clicked', async () => {
    const onStart = vi.fn();
    const user = userEvent.setup();

    render(<StartScreen gameName="Test Game" onStart={onStart} />);

    await user.click(screen.getByRole('button', { name: 'Start' }));

    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('renders the hand illustration image', () => {
    const { container } = render(<StartScreen {...defaultProps} />);

    const img = container.querySelector('img[src="/images/hand.svg"]');
    expect(img).toBeInTheDocument();
  });

  it('renders with a custom game name', () => {
    render(<StartScreen gameName="Custom Trivia" onStart={vi.fn()} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Custom Trivia',
    );
  });
});
