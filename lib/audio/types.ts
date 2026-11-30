export interface NarrationCue {
  start: number; // in seconds
  end: number;
  text: string;
  keywords: string[];
  action: string;
}

export interface SceneNarration {
  sceneId: number;
  title: string;
  totalDuration: number;
  cues: NarrationCue[];
}

export interface AudioState {
  currentSceneId: number;
  isPlaying: boolean;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  mode: 'audio-file' | 'web-speech' | 'subtitles-only';
  activeCue: NarrationCue | null;
  speed: number;
}
