import { SvelteMap } from "svelte/reactivity";
import { clamp } from "./helpers";

const SOUND_FOLDER = "/sound/";

export interface StopLoopOptions {
    fadeMs?: number;
}

class SoundManager {
    protected registry: SvelteMap<string, HTMLAudioElement> = new SvelteMap();
    protected loops: Map<string, HTMLAudioElement> = new Map();
    protected fadeTimers: Map<string, number> = new Map();
    protected readyFiles: Set<string> = new Set();
    protected preloadedFiles: Set<string> = new Set();

    readyCount = $state<number>(0);
    ready = $derived(
        this.registry.size > 0 && this.readyCount >= this.registry.size
    );
    masterVolume = $state<number>(0.5);
    protected previousVolume = 0.5;
    needsUserInteraction = $state<boolean>(true);
    muted = $derived(this.masterVolume === 0);

    preload(file: string): boolean {
        const sound = this.registry.get(file);
        if (!sound) {
            console.error("Failed to preload sound: not registered!");
            return false;
        }

        sound.preload = "auto";

        if (this.preloadedFiles.has(file)) {
            return true;
        }
        this.preloadedFiles.add(file);

        if (sound.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
            this.markReady(file);
            return true;
        }

        sound.addEventListener(
            "canplaythrough",
            () => {
                this.markReady(file);
            },
            { once: true }
        );

        sound.load();
        return true;
    }

    protected markReady(file: string): void {
        if (!this.registry.has(file) || this.readyFiles.has(file)) {
            return;
        }
        this.readyFiles.add(file);
        this.readyCount = this.readyFiles.size;
    }

    onInteract() {
        this.needsUserInteraction = false;
    }

    register(file: string, preload: boolean = true): void {
        if (this.registry.has(file)) {
            if (preload) this.preload(file);
            return;
        }

        const audio = new Audio(SOUND_FOLDER + file);
        audio.volume = this.masterVolume;
        this.registry.set(file, audio);

        if (preload) {
            this.preload(file);
        }
    }

    registerAll(files: string[]): void {
        for (const file of files) this.register(file);
    }

    play(file: string) {
        if (this.needsUserInteraction) {
            console.warn(`User interaction required to play ${file}!`);
            return;
        }

        const audio = this.registry.get(file);
        if (!audio) {
            console.error("Audio file not found");
            return;
        }

        const instance = audio.cloneNode(true) as HTMLAudioElement;
        instance.volume = this.masterVolume;

        instance.play().catch((err) => {
            console.warn(`Playback failed for ${file}:`, err);
        });
    }

    playLoop(file: string): HTMLAudioElement | null {
        if (this.needsUserInteraction) {
            console.warn(`User interaction required to play ${file}!`);
            return null;
        }

        const source = this.registry.get(file);
        if (!source) {
            console.error("Audio file not found");
            return null;
        }

        this.clearFadeTimer(file);

        let loopAudio = this.loops.get(file);
        if (!loopAudio) {
            loopAudio = new Audio(source.src);
            loopAudio.loop = true;
            this.loops.set(file, loopAudio);
        }

        loopAudio.volume = this.masterVolume;
        loopAudio.currentTime = 0;

        loopAudio.play().catch((err) => {
            console.warn(`Loop playback failed for ${file}:`, err);
        });

        return loopAudio;
    }

    stopLoop(file: string, options: StopLoopOptions = {}): void {
        const loopAudio = this.loops.get(file);
        if (!loopAudio) return;

        const fadeMs = Math.max(0, options.fadeMs ?? 0);
        this.clearFadeTimer(file);

        if (fadeMs === 0 || loopAudio.paused || loopAudio.volume === 0) {
            loopAudio.pause();
            loopAudio.currentTime = 0;
            loopAudio.volume = this.masterVolume;
            return;
        }

        const startVolume = loopAudio.volume;
        const startTime = performance.now();
        const stepMs = 16;

        const tick = () => {
            const elapsed = performance.now() - startTime;
            const progress = Math.min(1, elapsed / fadeMs);
            loopAudio.volume = clamp(startVolume * (1 - progress), 0, 1);

            if (progress >= 1) {
                this.fadeTimers.delete(file);
                loopAudio.pause();
                loopAudio.currentTime = 0;
                loopAudio.volume = this.masterVolume;
                return;
            }

            const id = window.setTimeout(tick, stepMs);
            this.fadeTimers.set(file, id);
        };

        const id = window.setTimeout(tick, stepMs);
        this.fadeTimers.set(file, id);
    }

    protected clearFadeTimer(file: string): void {
        const timerId = this.fadeTimers.get(file);
        if (timerId !== undefined) {
            window.clearTimeout(timerId);
            this.fadeTimers.delete(file);
        }
    }

    clear() {
        for (const file of this.fadeTimers.keys()) {
            this.clearFadeTimer(file);
        }

        for (const loopAudio of this.loops.values()) {
            loopAudio.pause();
            loopAudio.currentTime = 0;
            loopAudio.src = "";
        }
        this.loops.clear();

        for (const audio of this.registry.values()) {
            audio.pause();
            audio.src = "";
        }
        this.registry.clear();
        this.readyFiles.clear();
        this.preloadedFiles.clear();
        this.readyCount = 0;
    }

    setVolume(volume: number) {
        const clamped = clamp(volume, 0, 1);
        this.masterVolume = clamped;
        if (clamped > 0) {
            this.previousVolume = clamped;
        }
        this.onVolumeChange();
    }

    toggleMute() {
        if (this.masterVolume === 0) {
            this.masterVolume = this.previousVolume > 0 ? this.previousVolume : 0.5;
        } else {
            this.previousVolume = this.masterVolume;
            this.masterVolume = 0;
        }

        this.onVolumeChange();
    }

    private onVolumeChange() {
        for (const audio of this.registry.values()) {
            audio.volume = this.masterVolume;
        }

        for (const [file, loopAudio] of this.loops.entries()) {
            if (!this.fadeTimers.has(file)) {
                loopAudio.volume = this.masterVolume;
            }
        }
    }
}

export const soundManager = new SoundManager();