import { useEffect } from 'react';

import type { GamePhase, SoundType } from '@/types/game';
import { AnswerStatus } from '@/types/game';

const ANSWER_SOUND_MAP: Partial<Record<AnswerStatus, SoundType>> = {
  [AnswerStatus.Selected]: 'select',
  [AnswerStatus.Correct]: 'correct',
  [AnswerStatus.Wrong]: 'wrong',
};

type UseGameSoundsParams = {
  answerStatus: AnswerStatus;
  phase: GamePhase;
  playSound: (sound: SoundType) => void;
  stopSound: (sound: SoundType) => void;
  stopAllSounds: () => void;
};

export const useGameSounds = ({
  answerStatus,
  phase,
  playSound,
  stopSound,
  stopAllSounds,
}: UseGameSoundsParams): void => {
  useEffect(() => {
    const sound = ANSWER_SOUND_MAP[answerStatus];
    if (sound) playSound(sound);
  }, [answerStatus, playSound]);

  useEffect(() => {
    switch (phase) {
      case 'PLAYING':
        playSound('background');
        break;
      case 'GAME_OVER':
        stopSound('background');
        playSound('gameOver');
        break;
      default:
        stopAllSounds();
    }
  }, [phase, playSound, stopSound, stopAllSounds]);
};
