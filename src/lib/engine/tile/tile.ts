import type { Entity } from "../entity/entity";
import type { EntityType, Position } from "../global/types";
import type { Game } from "../state/game.svelte";


export abstract class Tile {
    private _occupant: Entity | null = null;
    public isPassable: boolean = true;

    constructor(
        public readonly id: number,
        private readonly _name: string,
    ) {}

    get name() { return this._name; }
    get occupant() { return this._occupant; }
    set occupant(o: Entity | null) { this._occupant = o; }

    get blocksSight(): boolean { return !this.isPassable && this._name !== "water"; }

    onLand?(e: EntityType, pos: Position, game: Game): void;
    onMove?(game: Game): void;
    tick?(game: Game): void;
    abstract getSprite(game: Game, x: number, y: number, timestamp: number): Position;
}