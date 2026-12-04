import { useEffect, useRef } from 'react';

const LOOP_START_SEC = 15;
const LOOP_END_SEC = 45;

/**
 * Plays background audio from 0:15 to 0:45 in a continuous loop
 * while the user is on the website, respecting the HUD sound toggle
 * and browser autoplay policies.
 */
export function useBackgroundAudio(soundEnabled: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  useEffect(() => {
    const audio = new Audio('/sounds/bg-theme.aac');
    audio.preload = 'auto';
    audio.volume = 0.4;
    audioRef.current = audio;

    const ensureLoopWindow = () => {
      if (audio.currentTime < LOOP_START_SEC || audio.currentTime >= LOOP_END_SEC) {
        audio.currentTime = LOOP_START_SEC;
      }
    };

    const handleLoadedMetadata = () => {
      if (audio.duration > LOOP_START_SEC) {
        audio.currentTime = LOOP_START_SEC;
      }
    };

    const handleTimeUpdate = () => {
      if (audio.currentTime >= LOOP_END_SEC) {
        audio.currentTime = LOOP_START_SEC;
        if (soundEnabledRef.current && audio.paused) {
          audio.play().catch(() => {});
        }
      }
    };

    const handleEnded = () => {
      audio.currentTime = LOOP_START_SEC;
      if (soundEnabledRef.current) {
        audio.play().catch(() => {});
      }
    };

    const tryStartPlayback = () => {
      if (!soundEnabledRef.current || startedRef.current) return;
      ensureLoopWindow();
      audio
        .play()
        .then(() => {
          startedRef.current = true;
        })
        .catch(() => {
          // Autoplay blocked until user gesture; listener below will start it
        });
    };

    const handleFirstInteraction = () => {
      if (!soundEnabledRef.current) return;
      ensureLoopWindow();
      audio
        .play()
        .then(() => {
          startedRef.current = true;
          window.removeEventListener('pointerdown', handleFirstInteraction);
          window.removeEventListener('keydown', handleFirstInteraction);
        })
        .catch(() => {});
    };

    const handleBeforeUnload = () => {
      audio.pause();
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });
    window.addEventListener('beforeunload', handleBeforeUnload);

    tryStartPlayback();

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      audioRef.current = null;
      startedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (soundEnabled) {
      if (audio.currentTime < LOOP_START_SEC || audio.currentTime >= LOOP_END_SEC) {
        audio.currentTime = LOOP_START_SEC;
      }
      audio
        .play()
        .then(() => {
          startedRef.current = true;
        })
        .catch(() => {});
    } else {
      audio.pause();
    }
  }, [soundEnabled]);
}
