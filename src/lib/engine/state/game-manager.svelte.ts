import type { Game } from "./game.svelte";


export class GameManager {
    public level = $state<number>(0);
    public game = $state<Game>();

    public loaded = $state<boolean>(false);
}