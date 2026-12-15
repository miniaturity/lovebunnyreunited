import type { Position } from "../global/types";
import type { Game } from "../state/game.svelte";
import { Tile } from "./tile";

export class StaticTile extends Tile {
    constructor(
        public readonly sprite: Position,
        ...p: ConstructorParameters<typeof Tile>
    ) {
        super(...p);
    }

    getSprite(_game: Game, _x: number, _y: number, _timestamp: number): Position {
        return this.sprite;
    }
}