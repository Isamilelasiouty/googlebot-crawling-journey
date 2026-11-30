'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { NarrationCue, SceneNarration } from '@/lib/audio/types';
import { SpeechService } from '@/lib/audio/speech';

// Import all 7 scene narrations statically
import scene1Data from '@/content/narration/scene-1.json';
import scene2Data from '@/content/narration/scene-2.json';
import scene3Data from '@/content/narration/scene-3.json';
import scene4Data from '@/content/narration/scene-4.json';
import scene5Data from '@/content/narration/scene-5.json';
import scene6Data from '@/content/narration/scene-6.json';
import scene7Data from '@/content/narration/scene-7.json';

const SCENE_SCRIPTS: Record<number, SceneNarration> = {
  1: scene1Data as SceneNarration,
  2: scene2Data as SceneNarration,
  3: scene3Data as SceneNarration,
  4: scene4Data as SceneNarration,
  5: scene5Data as SceneNarration,
  6: scene6Data as SceneNarration,
  7: scene7Data as SceneNarration,
};

interface AudioContextValue {
  currentSceneId: number;
  isPlaying: boolean;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  activeCue: NarrationCue | null;
  speed: number;
  subtitlesEnabled: boolean;
  sceneData: SceneNarration;
  playScene: (sceneId: number) => void;
  togglePlay: () => void;
  replayScene: () => void;
  toggleMute: () => void;
  setSpeed: (rate: number) => void;
  toggleSubtitles: () => void;
  jumpToScene: (sceneId: number) => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSceneId, setCurrentSceneId] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [speed, setSpeedState] = useState<number>(1.0);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState<boolean>(true);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const currentCueIndexRef = useRef<number>(-1);

  const sceneData = SCENE_SCRIPTS[currentSceneId] || SCENE_SCRIPTS[1];
  const duration = sceneData.totalDuration;

  // Find active cue based on currentTime
  const activeCue =
    sceneData.cues.find((c) => currentTime >= c.start && currentTime <= c.end) || null;

  // Web Speech trigger for current cue
  const speakCurrentCue = useCallback(
    (cue: NarrationCue) => {
      if (isMuted) return;
      SpeechService.speak(cue.text, {
        rate: 0.95 * speed,
        pitch: 1.0,
      });
    },
    [isMuted, speed]
  );

  const stopAllAudio = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    SpeechService.cancel();
  }, []);

  const startPlayback = useCallback(
    (startSec: number = 0) => {
      stopAllAudio();
      setIsPlaying(true);
      setCurrentTime(startSec);
      startTimeRef.current = Date.now() - startSec * 1000;
      currentCueIndexRef.current = -1;

      // Timer ticker for frame/cue tracking
      timerRef.current = setInterval(() => {
        const elapsed = ((Date.now() - startTimeRef.current) / 1000) * speed;
        if (elapsed >= duration) {
          stopAllAudio();
          setIsPlaying(false);
          setCurrentTime(duration);
          return;
        }

        setCurrentTime(elapsed);

        // Find current cue and speak if changed
        const cueIdx = sceneData.cues.findIndex((c) => elapsed >= c.start && elapsed <= c.end);
        if (cueIdx !== -1 && cueIdx !== currentCueIndexRef.current) {
          currentCueIndexRef.current = cueIdx;
          speakCurrentCue(sceneData.cues[cueIdx]);
        }
      }, 100);
    },
    [duration, sceneData, speakCurrentCue, speed, stopAllAudio]
  );

  const playScene = useCallback(
    (sceneId: number) => {
      setCurrentSceneId(sceneId);
      currentCueIndexRef.current = -1;
      startPlayback(0);
    },
    [startPlayback]
  );

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stopAllAudio();
      setIsPlaying(false);
    } else {
      startPlayback(currentTime >= duration ? 0 : currentTime);
    }
  }, [currentTime, duration, isPlaying, startPlayback, stopAllAudio]);

  const replayScene = useCallback(() => {
    startPlayback(0);
  }, [startPlayback]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        SpeechService.cancel();
      }
      return next;
    });
  }, []);

  const setSpeed = useCallback((newSpeed: number) => {
    setSpeedState(newSpeed);
  }, []);

  const toggleSubtitles = useCallback(() => {
    setSubtitlesEnabled((prev) => !prev);
  }, []);

  const jumpToScene = useCallback(
    (sceneId: number) => {
      stopAllAudio();
      setCurrentSceneId(sceneId);
      setCurrentTime(0);
      setIsPlaying(false);
    },
    [stopAllAudio]
  );

  useEffect(() => {
    SpeechService.init();
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  return (
    <AudioContext.Provider
      value={{
        currentSceneId,
        isPlaying,
        isMuted,
        currentTime,
        duration,
        activeCue,
        speed,
        subtitlesEnabled,
        sceneData,
        playScene,
        togglePlay,
        replayScene,
        toggleMute,
        setSpeed,
        toggleSubtitles,
        jumpToScene,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudioNarration = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudioNarration must be used within an AudioProvider');
  }
  return ctx;
};
