import { STEP_MS, TILE_SIZE, sleep } from "../global/consts";
import { soundManager } from "../global/sound.svelte";
import type { BuildTool, BunnyId, LevelData, Position } from "../global/types";
import { Game } from "./game.svelte";

export class GameManager {
    public levels = $state.raw<LevelData[]>([]);
    public level = $state<number>(0);
    public game = $state<Game>();
    public loaded = $state<boolean>(false);
    public tool = $state<BuildTool | null>(null);

    public hasNext = $derived(this.level < this.levels.length - 1);
    public canAdvance = $derived(this.game?.status === "won" && this.hasNext);

    public waveTiles = $state<{ top: number; left: number }[]>([]);
    public gameEl = $state<HTMLCanvasElement>();
    public tileDisplaySize = $state(TILE_SIZE);

    public total_moves = $state<number>(0);

    onInteract() {
        soundManager.onInteract();
        soundManager.playLoop("music/bgm_evening_song_waapp.mp3");
    }

    onWin(game: Game) {
        this.total_moves += game.moves;
    }

    updateTileDisplaySize() {
        if (!this.gameEl || !this.game) { 
            console.error(!this.gameEl ? "gameEl doesnt exist" : "game doesn't exist");
            return; 
        }
        const cols = this.game.board[0].length || 1;
        this.tileDisplaySize = this.gameEl.clientWidth / cols;
    }

    load(levels: LevelData[], start = 0) {
        this.levels = levels;
        this.startLevel(start);
        this.loaded = true;
    }

    startLevel(index: number) {
        const data = this.levels[index];
        if (!data) return;
        this.level = index;
        this.tool = null;
        this.game = new Game(data);
    }

    reset() {
        this.startLevel(this.level);
    }

    nextLevel() {
        if (this.canAdvance) {
            if (this.game) 
                this.total_moves += this.game?.moves;
            this.startLevel(this.level + 1); 
        }
    }

    selectTool(tool: BuildTool) {
        this.tool = this.tool === tool ? null : tool;
    }

    build(tool: BuildTool, x: number, y: number) {
        const game = this.game;
        if (!game?.build(tool, x, y)) return;
        if (tool === "bridge" && game.materials.bridges === 0) this.tool = null;
        if (tool === "wall" && game.materials.walls === 0) this.tool = null;
    }

    async moveAlong(id: BunnyId, path: Position[]) {
        const game = this.game;
        if (!game || game.busy || game.status !== "playing") return;

        const bunny = game.bunny(id);
        game.busy = true;

        for (const target of path) {
            if (this.game !== game) return;

            const d = { x: target.x - bunny.pos.x, y: target.y - bunny.pos.y };
            if (Math.abs(d.x) + Math.abs(d.y) !== 1 || !game.tryStep(bunny, d)) break;
            await sleep(STEP_MS);
        }

        game.busy = false;
    }
}

export const gameManager = new GameManager();