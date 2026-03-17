'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { SoundType } from '@/types/game';

type UseSoundManager = {
  playSound: (sound: SoundType) => void;
  stopSound: (sound: SoundType) => void;
  stopAllSounds: () => void;
  isMuted: boolean;
  toggleMute: () => void;
  initAudio: () => void;
};

const MUTE_STORAGE_KEY = 'millionaire-muted';

const SOUND_FILES: Record<SoundType, string> = {
  select: '/sounds/select.mp3',
  correct: '/sounds/correct.mp3',
  wrong: '/sounds/wrong.mp3',
  gameOver: '/sounds/game-over.mp3',
  background: '/sounds/background.mp3',
};

const setStoredMute = (muted: boolean): void => {
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, String(muted));
  } catch {
    // localStorage unavailable
  }
};

const getInitialMuted = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

export const useSoundManager = (): UseSoundManager => {
  const [isMuted, setIsMuted] = useState(getInitialMuted);
  const audioElementsRef = useRef<Map<SoundType, HTMLAudioElement>>(new Map());
  const isMutedRef = useRef(isMuted);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const initAudio = useCallback(() => {
    if (isInitializedRef.current) return;
    if (typeof window === 'undefined') return;

    isInitializedRef.current = true;

    for (const [type, src] of Object.entries(SOUND_FILES)) {
      const audio = new Audio(src);

      if (type === 'background') {
        audio.preload = 'auto';
        audio.loop = true;
        audio.volume = 0.3;
      } else {
        audio.preload = 'none';
        audio.volume = 0.6;
      }

      audioElementsRef.current.set(type as SoundType, audio);
    }
  }, []);

  const stopSound = useCallback((sound: SoundType) => {
    const audio = audioElementsRef.current.get(sound);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, []);

  const stopAllSounds = useCallback(() => {
    for (const audio of audioElementsRef.current.values()) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, []);

  const playSound = useCallback((sound: SoundType) => {
    if (isMutedRef.current) return;

    const audio = audioElementsRef.current.get(sound);
    if (!audio) return;

    if (sound !== 'background') {
      audio.pause();
      audio.currentTime = 0;
    }

    audio.play().catch(() => {
      // Autoplay blocked or audio unavailable
    });
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      setStoredMute(next);

      if (next) {
        for (const audio of audioElementsRef.current.values()) {
          audio.pause();
        }
      } else {
        const bg = audioElementsRef.current.get('background');
        if (bg && bg.currentTime > 0) {
          bg.play().catch(() => {
            // Autoplay blocked
          });
        }
      }

      return next;
    });
  }, []);

  useEffect(() => {
    const elements = audioElementsRef.current;
    return () => {
      for (const audio of elements.values()) {
        audio.pause();
        audio.src = '';
      }
      elements.clear();
    };
  }, []);

  return {
    playSound,
    stopSound,
    stopAllSounds,
    isMuted,
    toggleMute,
    initAudio,
  };
};

export type { UseSoundManager };
