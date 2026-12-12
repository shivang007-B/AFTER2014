import gameBgMusicSrc from "./../assets/audio/bg_music.mp3";

let sharedGameBgAudio: HTMLAudioElement | null = null;

/**
 * Returns the singleton Audio element for in-game background music.
 * Reusing a single element lets StartPage unlock it synchronously on click.
 */
export function getGameBgAudio(): HTMLAudioElement {
  if (!sharedGameBgAudio) {
    sharedGameBgAudio = new Audio(gameBgMusicSrc);
    sharedGameBgAudio.loop = true;
    sharedGameBgAudio.preload = "auto";
    sharedGameBgAudio.volume = 0.35;
  }
  return sharedGameBgAudio;
}

/**
 * Call synchronously inside a click/tap handler (e.g. Start button) so browsers
 * unlock playback before navigating to /game after a transition delay.
 */
export function primeGameBgAudio(isMuted: boolean): void {
  if (isMuted) return;
  const audio = getGameBgAudio();
  audio.volume = 0.35;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}
