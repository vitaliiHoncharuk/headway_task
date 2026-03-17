'use client';

import { useCallback, useState } from 'react';

import { ErrorScreen } from '@/components/ErrorScreen';
import { GameOverScreen } from '@/components/GameOverScreen';
import { MuteButton } from '@/components/MuteButton';
import { PrizeLadder } from '@/components/PrizeLadder';
import { QuestionScreen } from '@/components/QuestionScreen';
import { StartScreen } from '@/components/StartScreen';
import gameConfig from '@/config/game.json';
import { useGameReducer } from '@/hooks/useGameReducer';
import { useGameSounds } from '@/hooks/useGameSounds';
import { useGameTimers } from '@/hooks/useGameTimers';
import { useSoundManager } from '@/hooks/useSoundManager';
import { validateConfig } from '@/lib/validateConfig';
import type { GameConfig } from '@/types/game';

import styles from './Game.module.css';

const validation = validateConfig(gameConfig);

const Game = () => {
  if (!validation.valid) {
    return <ErrorScreen errors={validation.errors} />;
  }

  return <GameInner config={validation.config} />;
};

const GameInner = ({ config }: { config: GameConfig }) => {
  const [state, dispatch] = useGameReducer(config.prizes);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    playSound,
    stopSound,
    stopAllSounds,
    isMuted,
    toggleMute,
    initAudio,
  } = useSoundManager();

  const { phase, currentQuestionIndex, selectedAnswerId, answerStatus } = state;
  const currentQuestion = config.questions[currentQuestionIndex];

  const handleMenuClose = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleMenuOpen = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  useGameTimers({
    state,
    config,
    dispatch,
    onMenuClose: handleMenuClose,
  });

  useGameSounds({
    answerStatus,
    phase,
    playSound,
    stopSound,
    stopAllSounds,
  });

  const handleSelectAnswer = useCallback(
    (answerId: string) => {
      dispatch({ type: 'SELECT_ANSWER', answerId });
    },
    [dispatch],
  );

  const handleStart = useCallback(() => {
    initAudio();
    dispatch({ type: 'START_GAME' });
  }, [dispatch, initAudio]);

  const handleRestart = useCallback(() => {
    initAudio();
    dispatch({ type: 'RESTART' });
  }, [dispatch, initAudio]);

  if (phase === 'START') {
    return <StartScreen gameName={config.gameName} onStart={handleStart} />;
  }

  if (phase === 'GAME_OVER') {
    return (
      <GameOverScreen
        earnedPrize={state.earnedPrize}
        onRestart={handleRestart}
      />
    );
  }

  if (!currentQuestion) {
    return <ErrorScreen errors={['Question not found']} />;
  }

  return (
    <div className={styles.gameLayout}>
      <MuteButton isMuted={isMuted} onToggle={toggleMute} />
      <button
        className={styles.menuButton}
        onClick={handleMenuOpen}
        type="button"
        aria-label="Open prize ladder"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 12h18M3 6h18M3 18h18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <main className={styles.mainArea}>
        <QuestionScreen
          question={currentQuestion}
          selectedAnswerId={selectedAnswerId}
          answerStatus={answerStatus}
          onSelectAnswer={handleSelectAnswer}
        />
      </main>
      <PrizeLadder
        prizes={config.prizes}
        currentQuestionIndex={currentQuestionIndex}
        isOpen={isMenuOpen}
        onClose={handleMenuClose}
      />
    </div>
  );
};

export { Game };
