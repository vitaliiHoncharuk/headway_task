import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Game } from '@/components/Game';

const HomePage = () => {
  return (
    <ErrorBoundary>
      <Game />
    </ErrorBoundary>
  );
};

export default HomePage;
