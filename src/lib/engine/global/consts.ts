import type { Move, MoveName } from "./types";

export const MOVE_REGISTRY: Record<MoveName, { x: Move, y: Move }> = {
    "u": { x: 0, y: -1 },
    "d": { x: 0, y: 1 },
    "l": { x: -1, y: 0 },
    "r": { x: 1, y: 0 }
}

export const CARDINAL_DIRS: readonly [number, number][] = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
];

export const NEIGHBOR_OFFSETS = [
	{ x: 0, y: -1 }, { x: 1, y: -1 },
	{ x: 1, y: 0 }, { x: 1, y: 1 },
	{ x: 0, y: 1 }, { x: -1, y: 1 },
	{ x: -1, y: 0 }, { x: -1, y: -1 }
];

export const TILE_SIZE = 16;

export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

