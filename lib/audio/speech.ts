/**
 * Web Speech API and Audio helpers
 */
export class SpeechService {
  private static synth: SpeechSynthesis | null = null;
  private static preferredVoice: SpeechSynthesisVoice | null = null;

  public static init(): boolean {
    if (typeof window === 'undefined') return false;
    if ('speechSynthesis' in window) {
      SpeechService.synth = window.speechSynthesis;
      SpeechService.loadVoice();
      if (SpeechService.synth.onvoiceschanged !== undefined) {
        SpeechService.synth.onvoiceschanged = () => SpeechService.loadVoice();
      }
      return true;
    }
    return false;
  }

  private static loadVoice(): void {
    if (!SpeechService.synth) return;
    const voices = SpeechService.synth.getVoices();
    // Prefer English natural voices
    SpeechService.preferredVoice =
      voices.find((v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel'))) ||
      voices.find((v) => v.lang.startsWith('en')) ||
      voices[0] ||
      null;
  }

  public static speak(
    text: string,
    options: {
      rate?: number;
      pitch?: number;
      onEnd?: () => void;
      onError?: (err: any) => void;
    } = {}
  ): SpeechSynthesisUtterance | null {
    if (!SpeechService.synth) {
      SpeechService.init();
    }
    if (!SpeechService.synth) return null;

    SpeechService.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    if (SpeechService.preferredVoice) {
      utterance.voice = SpeechService.preferredVoice;
    }
    utterance.rate = options.rate || 0.95;
    utterance.pitch = options.pitch || 1.0;

    if (options.onEnd) {
      utterance.onend = () => options.onEnd?.();
    }
    if (options.onError) {
      utterance.onerror = (e) => options.onError?.(e);
    }

    SpeechService.synth.speak(utterance);
    return utterance;
  }

  public static pause(): void {
    if (SpeechService.synth && SpeechService.synth.speaking) {
      SpeechService.synth.pause();
    }
  }

  public static resume(): void {
    if (SpeechService.synth && SpeechService.synth.paused) {
      SpeechService.synth.resume();
    }
  }

  public static cancel(): void {
    if (SpeechService.synth) {
      SpeechService.synth.cancel();
    }
  }

  public static isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }
}
