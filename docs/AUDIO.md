# Audio Architecture & Studio Narration Guide (docs/AUDIO.md)

## Audio Architecture Overview
The narration and voiceover experience in **Inside Google's Crawling Journey** is designed around a three-tier resilient fallback ladder:

```
                          +-------------------------------------------------+
                          |             AudioProvider Hook / Context        |
                          +------------------------+------------------------+
                                                   |
                   +-------------------------------+-------------------------------+
                   |                               |                               |
                   v                               v                               v
    +------------------------------+ +------------------------------+ +------------------------------+
    | Tier 1: Studio MP3 Audio     | | Tier 2: Browser Web Speech   | | Tier 3: Silent Subtitles     |
    | - Checked at /public/audio/  | | - window.speechSynthesis     | | - High-contrast keyword HUD  |
    | - High-fidelity human/neural | | - Zero external dependencies | | - Perfect for quiet reading  |
    | - Exact millisecond syncing  | | - Automatic rate & pitch     | | - Screen-reader accessible   |
    +------------------------------+ +------------------------------+ +------------------------------+
```

### Features Supported
1. **Scene-based Playback**: Each of the 7 scenes has independent playback, pause, rewind, and replay controls.
2. **Interactive Subtitles with Keyword Highlighting**: As narration plays, active cue keywords (e.g. `Googlebot`, `200 OK`, `PageRank`, `Contextual links`) glow in neon accents (`#C4F041` / `#38BDF8`).
3. **Mute / Silent Mode**: Full animation and subtitle experience without audio output.
4. **Accessible Transcripts**: Full textual transcripts are available directly on the web page for screen readers and search bots.

---

## How to Generate Studio Audio (Optional Offline Upgrade)

To upgrade the native Web Speech engine to pristine neural studio voices (e.g. ElevenLabs, Google Cloud Text-to-Speech, OpenAI TTS, or Amazon Polly), follow this guide:

### Required Audio Files
Save 44.1kHz or 48kHz MP3 files into `/public/audio/` matching the exact scene IDs:
- `/public/audio/scene-1.mp3`
- `/public/audio/scene-2.mp3`
- `/public/audio/scene-3.mp3`
- `/public/audio/scene-4.mp3`
- `/public/audio/scene-5.mp3`
- `/public/audio/scene-6.mp3`
- `/public/audio/scene-7.mp3`

### Recommended Voice Configuration
- **Voice Style**: Technical Senior Architect, deliberate, clear, documentary narrator.
- **Pacing**: ~130–145 words per minute.
- **Tone**: Analytical, educational, authoritative (avoid generic commercial excitement).

### Automated Node Script Example (Google Cloud TTS / OpenAI TTS / ElevenLabs)
```bash
# Example generating with OpenAI or ElevenLabs CLI:
# curl https://api.openai.com/v1/audio/speech \
#   -H "Authorization: Bearer $OPENAI_API_KEY" \
#   -H "Content-Type: application/json" \
#   -d '{
#     "model": "tts-1-hd",
#     "input": "Every crawling cycle begins when Googlebot requests a known seed URL or sitemap entry point over HTTP...",
#     "voice": "onyx"
#   }' \
#   --output public/audio/scene-1.mp3
```

When audio files are placed into `/public/audio/scene-[N].mp3`, `AudioProvider` detects them and plays them with HTML5 `<audio>`, falling back gracefully to Web Speech synthesis if absent.
