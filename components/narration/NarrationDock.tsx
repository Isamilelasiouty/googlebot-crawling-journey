'use client';

import React, { useState } from 'react';
import { useAudioNarration } from './AudioProvider';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Subtitles,
  FileText,
  ChevronUp,
  ChevronDown,
  Sparkles,
  X,
} from 'lucide-react';

export const NarrationDock: React.FC = () => {
  const {
    currentSceneId,
    isPlaying,
    isMuted,
    currentTime,
    duration,
    activeCue,
    speed,
    subtitlesEnabled,
    sceneData,
    togglePlay,
    replayScene,
    toggleMute,
    setSpeed,
    toggleSubtitles,
    jumpToScene,
  } = useAudioNarration();

  const [showTranscript, setShowTranscript] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  // Split active subtitle text and highlight keywords
  const renderHighlightedSubtitle = () => {
    if (!activeCue) {
      return (
        <span className="text-zinc-500 italic text-xs md:text-sm">
          Select or scroll to a scene, then press play for technical narration.
        </span>
      );
    }

    const words = activeCue.text.split(' ');
    const lowerKeywords = activeCue.keywords.map((k) => k.toLowerCase());

    return (
      <span className="text-zinc-100 text-xs md:text-sm font-normal leading-relaxed">
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
          const isKey = lowerKeywords.some((k) => k.includes(cleanWord) || cleanWord.includes(k));

          if (isKey && cleanWord.length > 2) {
            return (
              <span
                key={idx}
                className="inline-block px-1.5 py-0.5 mx-0.5 rounded font-mono font-medium text-[11px] md:text-xs bg-crawler-lime/15 text-crawler-lime border border-crawler-lime/30 shadow-[0_0_8px_rgba(196,240,65,0.25)] transition-all duration-300"
              >
                {word}{' '}
              </span>
            );
          }
          return <span key={idx}>{word} </span>;
        })}
      </span>
    );
  };

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl transition-all duration-300"
      role="region"
      aria-label="Technical SEO Audio Narration & Subtitle HUD"
    >
      {/* Collapsed Bar Trigger */}
      {isCollapsed ? (
        <button
          onClick={() => setIsCollapsed(false)}
          className="mx-auto flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-zinc-950/95 border border-crawler-lime/50 text-crawler-lime shadow-2xl backdrop-blur-md text-xs font-mono tracking-wider hover:border-crawler-lime transition-colors"
          aria-label="Expand Narration HUD"
        >
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>EXPAND NARRATION HUD (SCENE {currentSceneId})</span>
          <ChevronUp className="w-4 h-4 ml-1" />
        </button>
      ) : (
        <div className="relative rounded-2xl bg-zinc-950/95 border border-zinc-800/80 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl overflow-hidden p-3.5 md:p-4 transition-all">
          {/* Progress hairline at top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-zinc-900">
            <div
              className="h-full bg-gradient-to-r from-crawler-cyan via-crawler-lime to-crawler-emerald transition-all duration-100"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Top Bar: Scene selector & collapse */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-zinc-800/60 text-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <span className="font-mono text-zinc-500 uppercase text-[10px] font-semibold whitespace-nowrap">
                SCENE:
              </span>
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <button
                  key={num}
                  onClick={() => jumpToScene(num)}
                  className={`px-2 py-1 rounded font-mono text-[11px] transition-all ${
                    currentSceneId === num
                      ? 'bg-crawler-lime text-zinc-950 font-bold shadow-[0_0_10px_rgba(196,240,65,0.4)]'
                      : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
                  }`}
                  aria-label={`Jump to Scene ${num}`}
                >
                  S0{num}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsCollapsed(true)}
              className="flex items-center justify-center min-w-[36px] min-h-[36px] text-zinc-400 hover:text-zinc-100 rounded-lg hover:bg-zinc-900 transition-colors"
              title="Collapse Dock"
              aria-label="Collapse Narration HUD"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Center: Interactive Subtitle Display */}
          {subtitlesEnabled && (
            <div className="my-2 px-3 py-2 rounded-xl bg-zinc-900/60 border border-zinc-800/50 min-h-[48px] flex items-center justify-center text-center">
              {renderHighlightedSubtitle()}
            </div>
          )}

          {/* Bottom Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            {/* Playback Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className={`flex items-center justify-center w-9 h-9 rounded-full transition-all shadow-md ${
                  isPlaying
                    ? 'bg-crawler-lime text-zinc-950 shadow-[0_0_14px_rgba(196,240,65,0.5)]'
                    : 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
                }`}
                aria-label={isPlaying ? 'Pause Narration' : 'Play Narration'}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>

              <button
                onClick={replayScene}
                className="flex items-center justify-center w-8 h-8 rounded-full text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
                title="Replay Scene"
                aria-label="Replay Scene"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <div className="font-mono text-[11px] text-zinc-400 pl-1">
                <span className="text-zinc-200">{formatTime(currentTime)}</span> / {formatTime(duration)}
              </div>
            </div>

            {/* Scene Title HUD */}
            <div className="hidden md:block truncate max-w-xs text-zinc-400 text-xs font-mono">
              <span className="text-crawler-cyan font-semibold">[{sceneData.title.split(':')[0]}]</span>{' '}
              {sceneData.title.split(':')[1] || ''}
            </div>

            {/* Audio Settings & Transcript Toggle */}
            <div className="flex items-center gap-2">
              {/* Speed Button */}
              <button
                onClick={() => setSpeed(speed === 1.0 ? 1.25 : speed === 1.25 ? 1.5 : 1.0)}
                className="px-2.5 py-1.5 rounded-lg bg-zinc-900 text-zinc-300 hover:text-zinc-100 font-mono text-[11px] border border-zinc-800 transition-colors"
                title="Playback Speed"
              >
                {speed}x
              </button>

              {/* Subtitles Toggle */}
              <button
                onClick={toggleSubtitles}
                className={`p-2 rounded-lg transition-colors ${
                  subtitlesEnabled
                    ? 'text-crawler-cyan bg-crawler-cyan/10 border border-crawler-cyan/30'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
                title="Toggle Subtitles"
                aria-label="Toggle Subtitles"
              >
                <Subtitles className="w-4 h-4" />
              </button>

              {/* Mute Toggle */}
              <button
                onClick={toggleMute}
                className={`p-2 rounded-lg transition-colors ${
                  isMuted ? 'text-crawler-orphan' : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Transcript Drawer Toggle */}
              <button
                onClick={() => setShowTranscript(!showTranscript)}
                className={`p-2 rounded-lg transition-colors ${
                  showTranscript
                    ? 'text-crawler-lime bg-crawler-lime/10 border border-crawler-lime/30'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="View Full Scene Transcript"
                aria-label="View Full Scene Transcript"
              >
                <FileText className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Transcript Modal Drawer */}
          {showTranscript && (
            <div
              className="mt-3 pt-3 border-t border-zinc-800/80 max-h-56 overflow-y-auto text-left space-y-2 pr-1"
              role="region"
              aria-label="Full Scene Transcript"
            >
              <div className="flex items-center justify-between pb-1 sticky top-0 bg-zinc-950/95 py-1">
                <h4 className="text-xs font-mono font-bold text-crawler-lime uppercase">
                  Scene {currentSceneId} Transcript ({duration}s)
                </h4>
                <button
                  onClick={() => setShowTranscript(false)}
                  className="text-zinc-500 hover:text-zinc-300 p-0.5 rounded"
                  aria-label="Close Transcript"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {sceneData.cues.map((cue, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg text-xs transition-colors ${
                    activeCue === cue ? 'bg-zinc-800/80 border border-zinc-700 text-zinc-100' : 'bg-zinc-900/40 text-zinc-400'
                  }`}
                >
                  <span className="font-mono text-zinc-500 text-[10px] mr-2">
                    [{formatTime(cue.start)} - {formatTime(cue.end)}]
                  </span>
                  <span>{cue.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
