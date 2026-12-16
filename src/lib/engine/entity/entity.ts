import { BUNNY_FEARS } from "../global/consts";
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

    public entityInLOS(other: Entity, game: Game): boolean {
        let { x, y } = this.pos;
        const { x: tx, y: ty } = other.pos;
        const dx = Math.abs(tx - x);
        const dy = Math.abs(ty - y);
        const sx = x < tx ? 1 : -1;
        const sy = y < ty ? 1 : -1;
        let err = dx - dy;

        while (x !== tx || y !== ty) {
            const e2 = 2 * err;
            if (e2 > -dy) { err -= dy; x += sx; }
            if (e2 < dx) { err += dx; y += sy; }
            if ((x !== tx || y !== ty) && game.board[y]?.[x]?.blocksSight) return false;
        }

        return true;
    }
}

export class BunnyEntity extends Entity {
    constructor(public readonly bunnyId: BunnyId, pos: Position) {
        super(bunnyId, pos);
    }

    get fears(): readonly FearType[] {
        return BUNNY_FEARS[this.bunnyId];
    }

    public isAfraid(game: Game): boolean {
        return game.fears.some((f) => this.fears.includes(f.fear) && this.entityInLOS(f, game));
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
}