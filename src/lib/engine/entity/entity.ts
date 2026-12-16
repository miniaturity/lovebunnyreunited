import { CARDINAL_DIRS, MOVE_REGISTRY } from "../global/consts";
import type { Direction, EntityType, MoveName, Position } from "../global/types";
import type { Game } from "../state/game.svelte";

export class Entity {
    public static entities: Entity[] = [];

    constructor(
        public id: EntityType,
        public pos: Position,
        public facing: Direction,
        public alive: boolean,
        public readonly isEffector: boolean = false,
    ) { Entity.entities.push(this); }

    public effectorEnter?(): void;

    public entityTypeInLOS(other: EntityType, game: Game, maxRange: number = Infinity) {
        const candidates: Entity[] = [];

        for (const e of Entity.entities) {
            if (e.id === other) candidates.push(e);
        }

        for (const c of candidates) {
            if (this.entityInLOS(c, game, maxRange))
                return true;
        }

        return false;
    }
    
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

    public entityInBounds(game: Game, pos?: Position): boolean {
        const { x, y } = pos ?? this.pos;
        const [rows, cols] = [game.board.length, game.board[0].length];


        if (x < 0 || x >= rows || y < 0 || y >= cols) {
            return false;
        }

        return true;
    }


}

export class BunnyEntity extends Entity {
    constructor(
        public readonly fear: EntityType,
        ...s: ConstructorParameters<typeof Entity>
    ) {
        super(...s);
    }

    public isAfraid(game: Game): boolean {
        return this.entityTypeInLOS(this.fear, game);
    }

    public canMove(game: Game, move: MoveName): boolean {
        const { x, y } = MOVE_REGISTRY[move];

        if (!this.entityInBounds(game, { x, y })) return false;

        const tile = game.board[x][y];
        if (!tile.isPassable) return false;
        
        return true;
    }


}

export class CarrotEntity extends Entity {
    constructor(public readonly iid: number, ...s: ConstructorParameters<typeof Entity>) {
        super(...s);
    }

    override effectorEnter(): void {
        
    }
}