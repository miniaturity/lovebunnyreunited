import { BUNNY_FEARS, FEAR_RADIUS, NEIGHBOR_OFFSETS } from "../global/consts";
import type { BunnyId, Direction, EntityType, FearType, Position } from "../global/types";
import type { Game } from "../state/game.svelte";

export class Entity {
    constructor(
        public id: EntityType,
        public pos: Position,
        public facing: Direction = "right",
        public alive: boolean = true,
        public readonly isEffector: boolean = false
    ) {}

    public effectorEnter?(game: Game): void;
}

export class BunnyEntity extends Entity {
    constructor(public readonly bunnyId: BunnyId, pos: Position) {
        super(bunnyId, pos);
    }

    get fears(): readonly FearType[] {
        return BUNNY_FEARS[this.bunnyId];
    }

    public isAfraid(game: Game): boolean {
        return game.fears.some((f) => this.fears.includes(f.fear) && f.affects(this.pos, game));
    }
}

export class CarrotEntity extends Entity {
    constructor(public readonly iid: number, pos: Position) {
        super("carrot", pos, "right", true, true);
    }

    override effectorEnter(game: Game): void {
        game.consumeCarrot(this.iid);
    }
}

export class FearEntity extends Entity {
    constructor(public readonly fear: FearType, pos: Position) {
        super(fear, pos);
    }

    zone(game: Game): Map<number, number> {
        const cols = game.board[0]?.length ?? 0;
        const key = (x: number, y: number) => y * cols + x;

        const tileBlocks = (x: number, y: number) => game.board[y][x].blocksSight;
        const bunnyBlocks = (x: number, y: number) => !!game.bunnyAt(x, y);
        const blocks = (x: number, y: number) => tileBlocks(x, y) || bunnyBlocks(x, y);

        const zone = new Map<number, number>([[key(this.pos.x, this.pos.y), 0]]);
        const queue: { x: number; y: number; d: number }[] = [{ ...this.pos, d: 0 }];

        for (let i = 0; i < queue.length; i++) {
            const cur = queue[i];
            if (cur.d >= FEAR_RADIUS) continue;

            for (const o of NEIGHBOR_OFFSETS) {
                const nx = cur.x + o.x;
                const ny = cur.y + o.y;

                if (!game.inBounds(nx, ny) || zone.has(key(nx, ny)) || tileBlocks(nx, ny)) continue;
                if (o.x !== 0 && o.y !== 0 && (blocks(cur.x + o.x, cur.y) || blocks(cur.x, cur.y + o.y))) continue;

                zone.set(key(nx, ny), cur.d + 1);

                if (bunnyBlocks(nx, ny)) continue;

                queue.push({ x: nx, y: ny, d: cur.d + 1 });
            }
        }

        return zone;
    }

    affects(pos: Position, game: Game): boolean {
        const cols = game.board[0]?.length ?? 0;
        return this.zone(game).has(pos.y * cols + pos.x);
    }
}