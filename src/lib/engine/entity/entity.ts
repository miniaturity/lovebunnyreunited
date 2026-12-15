import { CARDINAL_DIRS } from "../global/consts";
import type { Direction, EntityType, Position } from "../global/types";
import type { Game } from "../state/game.svelte";

export class Entity {
    constructor(
        public id: EntityType,
        public pos: Position,
        public facing: Direction,
        public alive: boolean,
        public readonly isEffector: boolean = false
    ) {}

    public effectorEnter?(): void;
    public entityInLOS(other: Entity, game: Game): boolean {
        if (!this.entityInBounds(game)) return false;
        if (this.pos === other.pos) return true;
        
        const { x, y } = this.pos;
        const [rows, cols] = [game.board.length, game.board[0].length];

        const queue: [number, number][] = [[x, y]];
        let head = 0;

        while (head < queue.length) {
            const [r, c] = queue[head++];

            for (const [dr, dc] of CARDINAL_DIRS) {
                const nr = r + dr;
                const nc = c + dc;

                
            }
        }

        


        return false;
    }
    public entityInBounds(game: Game): boolean {
        const { x, y } = this.pos;
        const [rows, cols] = [game.board.length, game.board[0].length];

        if (x < 0 || x >= rows || y < 0 || y >= cols) {
            return false;
        }

        return true;
    }
}

export class BunnyEntity extends Entity {
    constructor(...s: ConstructorParameters<typeof Entity>) {
        super(...s);
    }

    public isAfraid(game: Game) {
        
    }
}

export class CarrotEntity extends Entity {
    constructor(public readonly iid: number, ...s: ConstructorParameters<typeof Entity>) {
        super(...s);
    }

    override effectorEnter(): void {
        
    }
}