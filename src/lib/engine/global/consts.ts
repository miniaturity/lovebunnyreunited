import type { BunnyId, FearType, Move, MoveName, Position } from "./types";


export const ALL_SOUNDS: string[] = [
    "music/bgm_evening_song_waapp.mp3",
    "sfx/win.mp3",
    "sfx/eat.mp3"
];
export const MOVE_REGISTRY: Record<MoveName, { x: Move, y: Move }> = {
    "u": { x: 0, y: -1 },
    "d": { x: 0, y: 1 },
    "l": { x: -1, y: 0 },
    "r": { x: 1, y: 0 }
}

export const CARDINAL_DIRS: readonly Position[] = [
    { x: 0, y: -1 },
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: -1, y: 0 }
];

export const NEIGHBOR_OFFSETS = [
	{ x: 0, y: -1 }, { x: 1, y: -1 },
	{ x: 1, y: 0 }, { x: 1, y: 1 },
	{ x: 0, y: 1 }, { x: -1, y: 1 },
	{ x: -1, y: 0 }, { x: -1, y: -1 }
];

export const BUNNY_FEARS: Record<BunnyId, readonly FearType[]> = {
    bunny_a: ["bees"],
    bunny_b: ["bird"]
};


export const TILE_SIZE = 16;
export const BOARD_BORDER = 2;
export const MIN_BOARD_SIZE = 3;
export const MAX_BOARD_SIZE = 20;

export const STEP_MS = 180;
export const TWEEN_MS = 140;

export const WAVE_COUNT = 24;

export const FEAR_RADIUS = 3;
export const FEAR_SPREAD_MS = 450;
export const FEAR_RETRACT_MS = 200; 

export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));