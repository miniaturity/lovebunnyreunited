import { SvelteMap } from "svelte/reactivity";
import { clamp } from "./helpers";

const SOUND_FOLDER = "/sound/";

export class SoundManager {
    protected registry: SvelteMap<string, HTMLAudioElement> = new SvelteMap();
    readyCount = $state<number>(0);
    ready = $derived(this.registry.size >= this.readyCount);
    masterVolume = $state<number>(0.5);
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
        const audio = new Audio(SOUND_FOLDER + file);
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

        audio.play();
    }

    clear() {
        this.registry.clear();
    }

    setVolume(volume: number) {
        this.masterVolume = clamp(volume, 0, 1);
        this.onVolumeChange();
    }

    toggleMute() { 
        this.masterVolume = this.masterVolume === 0 
            ? 1 
            : 0; 
        
        this.onVolumeChange(); 
    }

    private onVolumeChange() {
        for (const file of this.registry.entries()) {
            const audio = file[1];
            audio.volume = this.masterVolume;
        }
    }
}
