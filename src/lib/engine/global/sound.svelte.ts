import { SvelteMap } from "svelte/reactivity";
import { clamp } from "./helpers";

const SOUND_FOLDER = "/sound/";

export class SoundManager {
    protected readyFiles: Set<string> = new Set();
    protected registry: SvelteMap<string, HTMLAudioElement> = new SvelteMap();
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
        
        sound.addEventListener('canplaythrough', () => {
            this.readyCount++;
        });
        
        return true;
    }

    onInteract() { this.needsUserInteraction = false; }

    register(file: string, preload: boolean = true): void {
        if (this.registry.has(file)) {
            if (preload) this.preload(file);
            return;
        }

        const audio = new Audio(SOUND_FOLDER + file);
        audio.volume = this.masterVolume;
        this.registry.set(file, audio);
        
        if (preload) 
            this.preload(file);
        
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

    clear() {
        for (const audio of this.registry.values()) {
            audio.pause();
            audio.src = "";
        }
        
        this.registry.clear();
        this.readyFiles.clear();
        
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
        for (const file of this.registry.values()) {
            file.volume = this.masterVolume;
        }
    }

    protected markReady(file: string) {
        if (!this.registry.has(file) || this.readyFiles.has(file))
            return;

        this.readyFiles.add(file);
        this.readyCount = this.readyFiles.size;
    }
}
