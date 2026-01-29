/**
 * Handles audio playback for radio streams.
 */
class AudioController {
    constructor() {
        this.audio = new Audio();
        this.audio.crossOrigin = "anonymous";
    }

    play(url) {
        if (!url) return;
        this.audio.src = url;
        this.audio.play().catch(err => console.error("Playback failed:", err));
    }

    pause() {
        this.audio.pause();
    }

    setVolume(value) {
        this.audio.volume = Math.max(0, Math.min(1, value));
    }
}

module.exports = { AudioController };
