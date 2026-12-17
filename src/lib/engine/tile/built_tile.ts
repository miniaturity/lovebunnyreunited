import { StaticTile } from "./static_tile";
import type { Tile } from "./tile";

export class Bridge extends StaticTile {
    constructor(public readonly under: Tile) {
        // TODO: bridge sprite
        super({ x: 9, y: 2 }, 100, "bridge");
    }
}

export class BuiltWall extends StaticTile {
    constructor(public readonly under: Tile) {
        // TODO: player wall sprite
        super({ x: 10, y: 2 }, 101, "built-wall");
        this.isPassable = false;
    }
}