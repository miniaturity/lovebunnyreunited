import { BOARD_BORDER } from "../global/consts";
import type { Tile } from "./tile";
import { Ground, GroundGrass, StaticWater, Wall, Water } from "./tile_registry";

export const TileRegistry: Record<number, () => Tile> = {
    0: () => new Water(),
    1: () => new Ground(0),
    2: () => new GroundGrass(1),
    3: () => new Wall(2),
    4: () => new Ground(3, { x: 7, y: 0 }),
    5: () => new Wall(4, { x: 4, y: 2 })
};

export function getTile(id: number): Tile {
    return TileRegistry[id]();
}

export function mapToBoard(map: number[][]): Tile[][] {
    const mapHeight = map.length;
    const mapWidth = map[0]?.length ?? 0;

    const grid: Tile[][] = [];

    for (let y = 0; y < mapHeight + BOARD_BORDER * 2; y++) {
        const row: Tile[] = [];
        for (let x = 0; x < mapWidth + BOARD_BORDER * 2; x++) {
            const dx = x < BOARD_BORDER ? BOARD_BORDER - x : Math.max(0, x - (BOARD_BORDER + mapWidth - 1));
            const dy = y < BOARD_BORDER ? BOARD_BORDER - y : Math.max(0, y - (BOARD_BORDER + mapHeight - 1));
            const distance = Math.max(dx, dy);

            if (distance === 0) {
                const create = TileRegistry[map[y - BOARD_BORDER][x - BOARD_BORDER]];
                row.push(create ? create() : new Water());
            } else if (distance === 1) {
                row.push(new Water());
            } else {
                row.push(new StaticWater());
            }
        }
        grid.push(row);
    }

    return grid;
}