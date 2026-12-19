import { ALL_SOUNDS, BOARD_BORDER } from "../global/consts";
import type { BuildTool, BunnyId, GameStatus, LevelData, Materials, Position } from "../global/types";
import { BunnyEntity, CarrotEntity, FearEntity } from "../entity/entity";
import { mapToBoard } from "../tile/board";
import { Bridge, BuiltWall } from "../tile/built_tile";
import type { Tile } from "../tile/tile";
import { soundManager } from "../global/sound.svelte";

const offset = (p: Position): Position => ({ x: p.x + BOARD_BORDER, y: p.y + BOARD_BORDER });

export class Game {
    public board = $state<Tile[][]>([]);
    public status = $state<GameStatus>("playing");
    public moves = $state(0);
    public collected = $state(0);
    public busy = $state(false);
    public materials = $state<Materials>({ bridges: 0, walls: 0 });
    public carrots = $state<CarrotEntity[]>([]);

    public readonly bunny_a: BunnyEntity;
    public readonly bunny_b: BunnyEntity;
    public readonly fears: FearEntity[];
    public readonly totalCarrots: number;
    

    constructor(public readonly level: LevelData) {
        this.board = mapToBoard(level.board);
        this.bunny_a = new BunnyEntity("bunny_a", offset(level.a));
        this.bunny_b = new BunnyEntity("bunny_b", offset(level.b));
        this.carrots = level.carrots.map((c, i) => new CarrotEntity(i, offset(c)));
        this.fears = level.fears.map((f) => new FearEntity(f.type, offset(f.pos)));
        this.materials = { ...level.materials };
        this.totalCarrots = level.carrots.length;

        this.collectAt(this.bunny_a);
        this.collectAt(this.bunny_b);
        
        soundManager.registerAll(ALL_SOUNDS);

    }


    public bunny(id: BunnyId) {
        return id === "bunny_a" ? this.bunny_a : this.bunny_b;
    }

    public otherBunny(bunny: BunnyEntity) {
        return bunny === this.bunny_a ? this.bunny_b : this.bunny_a;
    }

    public bunnyAt(x: number, y: number) {
        return [this.bunny_a, this.bunny_b].find((b) => b.pos.x === x && b.pos.y === y);
    }

    public fearAt(x: number, y: number) {
        return this.fears.find((f) => f.pos.x === x && f.pos.y === y);
    }

    public carrotAt(x: number, y: number) {
        return this.carrots.find((c) => c.pos.x === x && c.pos.y === y);
    }

    public inBounds(x: number, y: number) {
        return y >= 0 && y < this.board.length && x >= 0 && x < this.board[0].length;
    }

    public inMap(x: number, y: number) {
        return (
            x >= BOARD_BORDER && x < BOARD_BORDER + this.level.board[0].length &&
            y >= BOARD_BORDER && y < BOARD_BORDER + this.level.board.length
        );
    }

    public isPassable(x: number, y: number) {
        return this.inBounds(x, y) && this.board[y][x].isPassable && !this.fearAt(x, y);
    }

    public consumeCarrot(iid: number) {
        const index = this.carrots.findIndex((c) => c.iid === iid);
        if (index === -1) return;
        this.carrots.splice(index, 1);
        this.collected++;
        soundManager.play("sfx/eat.mp3");
    }

    public tryStep(bunny: BunnyEntity, d: Position): boolean {
        if (this.status !== "playing" || bunny.isAfraid(this)) return false;

        const nx = bunny.pos.x + d.x;
        const ny = bunny.pos.y + d.y;
        if (!this.isPassable(nx, ny)) return false;

        const other = this.otherBunny(bunny);
        if (other.pos.x === nx && other.pos.y === ny) {
            const px = nx + d.x;
            const py = ny + d.y;
            if (!this.isPassable(px, py)) return false;
            other.pos = { x: px, y: py };
            this.collectAt(other);
        }

        bunny.pos = { x: nx, y: ny };
        if (d.x !== 0) bunny.facing = d.x < 0 ? "left" : "right";
        this.collectAt(bunny);
        this.moves++;
        this.checkWin();
        return true;
    }

    public canBuild(tool: BuildTool, x: number, y: number): boolean {
        if (this.status !== "playing" || this.busy || !this.inMap(x, y)) return false;

        const tile = this.board[y][x];
        if (tool === "break") {
            return tile instanceof BuiltWall || (tile instanceof Bridge && !this.bunnyAt(x, y));
        }

        if (this.bunnyAt(x, y) || this.fearAt(x, y) || this.carrotAt(x, y)) return false;
        if (tool === "bridge") return this.materials.bridges > 0 && tile.name === "water";
        return this.materials.walls > 0 && tile.isPassable;
    }

    public build(tool: BuildTool, x: number, y: number): boolean {
        if (!this.canBuild(tool, x, y)) return false;

        const tile = this.board[y][x];
        if (tool === "break") {
            this.board[y][x] = (tile as Bridge | BuiltWall).under;
        } else if (tool === "bridge") {
            this.materials.bridges--;
            this.board[y][x] = new Bridge(tile);
        } else {
            this.materials.walls--;
            this.board[y][x] = new BuiltWall(tile);
        }

        return true;
    }

    private collectAt(bunny: BunnyEntity) {
        const carrot = this.carrotAt(bunny.pos.x, bunny.pos.y);
        carrot?.effectorEnter?.(this);
    }

    private checkWin() {
        const { bunny_a: a, bunny_b: b } = this;
        const isAfraid = a.isAfraid(this) || b.isAfraid(this);
        const adjacent = Math.abs(a.pos.x - b.pos.x) + Math.abs(a.pos.y - b.pos.y) === 1;
        if (adjacent && this.carrots.length === 0 && !isAfraid) { 
            this.onWin();
            this.status = "won"; 
        }
    }

    private onWin() {
        soundManager.play("sfx/win.mp3");
    }

    public getStats() {
        return this.moves;
    }
}