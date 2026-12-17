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

    public entityInLOS(other: Entity, game: Game, maxRange: number = Infinity): boolean {
        if (!this.entityInBounds(game) || !other.entityInBounds(game)) return false;

        const { x: sx, y: sy } = this.pos;
        const { x: tx, y: ty } = other.pos;

        if (sx === tx && sy === ty) return true;

        const dx = tx - sx;
        const dy = ty - sy;

        if (dx * dx + dy * dy > maxRange * maxRange) return false;

        const board = game.board;
        const adx = Math.abs(dx);
        const ady = Math.abs(dy);
        const stepX = Math.sign(dx);
        const stepY = Math.sign(dy);

        const deltaX = 2 * ady;
        const deltaY = 2 * adx;
        let tMaxX = adx === 0 ? Infinity : ady;
        let tMaxY = ady === 0 ? Infinity : adx;

        let x = sx;
        let y = sy;

        while (x !== tx || y !== ty) {
            if (tMaxX < tMaxY) {
                x += stepX;
                tMaxX += deltaX;
            } else if (tMaxY < tMaxX) {
                y += stepY;
                tMaxY += deltaY;
            } else {
                if (!board[y][x + stepX].isPassable || !board[y + stepY][x].isPassable) {
                    return false;
                }
                x += stepX;
                y += stepY;
                tMaxX += deltaX;
                tMaxY += deltaY;
            }

            if ((x !== tx || y !== ty) && !board[y][x].isPassable) return false;
        }

        return true;
    }

    public entityInBounds(game: Game): boolean {
        const { x, y } = this.pos;
        const rows = game.board.length;
        const cols = game.board[0]?.length ?? 0;

        return x >= 0 && x < cols && y >= 0 && y < rows;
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