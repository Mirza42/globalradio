export class AudioPlayer {
    constructor() {
        this.audio = new Audio();
        this.audio.crossOrigin = "anonymous";
    }

    play(url) {
        this.audio.src = url;
        return this.audio.play();
    }

    pause() {
        this.audio.pause();
    }

    toggle() {
        if (this.audio.paused) {
            this.audio.play();
        } else {
            this.audio.pause();
        }
    }

    setVolume(val) {
        this.audio.volume = val;
    }

    get isPaused() {
        return this.audio.paused;
    }
}
