import { useEffect, useRef, useState } from 'react';

const LOOP_START_SEC = 15;
const LOOP_END_SEC = 45;

/**
 * Plays background audio from 0:15 to 0:45 in a continuous loop
 * while the user is on the website. Attempts immediate autoplay on load
 * and falls back to unlocking on the very first tap/click/keypress anywhere.
 */
export function useBackgroundAudio(soundEnabled: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio('/sounds/bg-theme.aac');
    audio.preload = 'auto';
    audio.volume = 0.4;
    audioRef.current = audio;

    const ensureLoopWindow = () => {
      if (audio.currentTime < LOOP_START_SEC || audio.currentTime >= LOOP_END_SEC) {
        try {
          audio.currentTime = LOOP_START_SEC;
        } catch {
          // Ignore seek errors before metadata is loaded
        }
      }
    };

    const handleLoadedMetadata = () => {
      if (audio.duration > LOOP_START_SEC) {
        ensureLoopWindow();
      }
      if (soundEnabledRef.current && audio.paused) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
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

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    const removeUnlockListeners = () => {
      window.removeEventListener('click', handleUnlock);
      window.removeEventListener('touchend', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };

    const handleUnlock = () => {
      if (!soundEnabledRef.current) return;
      ensureLoopWindow();
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          removeUnlockListeners();
        })
        .catch(() => {});
    };

    const handleBeforeUnload = () => {
      audio.pause();
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    window.addEventListener('click', handleUnlock, { passive: true });
    window.addEventListener('touchend', handleUnlock, { passive: true });
    window.addEventListener('keydown', handleUnlock, { passive: true });
    window.addEventListener('beforeunload', handleBeforeUnload);

    if (soundEnabledRef.current) {
      ensureLoopWindow();
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          removeUnlockListeners();
        })
        .catch(() => {});
    }

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      removeUnlockListeners();
      window.removeEventListener('beforeunload', handleBeforeUnload);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (soundEnabled) {
      if (audio.currentTime < LOOP_START_SEC || audio.currentTime >= LOOP_END_SEC) {
        try {
          audio.currentTime = LOOP_START_SEC;
        } catch {
          // Ignore seek errors before metadata is loaded
        }
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [soundEnabled]);

  return { isPlaying };
}
