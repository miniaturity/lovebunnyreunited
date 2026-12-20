import { MAX_BOARD_SIZE, MIN_BOARD_SIZE } from "../global/consts";
import type { FearType, LevelData, Position } from "../global/types";
import { getTile } from "../tile/board";

export interface Brush {
    tileId: number;
    name: string;
    sprite: Position;
}

// NOTE: keep in sync with registry
export const BRUSHES: Brush[] = [
    { tileId: 0, name: "water", sprite: { x: 2, y: 0 } },
    { tileId: 1, name: "ground", sprite: { x: 3, y: 0 } },
    { tileId: 2, name: "grass", sprite: { x: 5, y: 0 } },
    { tileId: 4, name: "flowers", sprite: { x: 7, y: 0 } },
    { tileId: 3, name: "wall", sprite: { x: 4, y: 0 } },
    { tileId: 5, name: "rocks", sprite: { x: 4, y: 2 } }
];

const VALID_TILE_IDS = new Set(BRUSHES.map((b) => b.tileId));
const FEAR_TYPES: FearType[] = ["bees", "bird"];

export function createEmptyBoard(rows: number, cols: number, fill = 1): number[][] {
    return Array.from({ length: rows }, () => Array.from({ length: cols }, () => fill));
}

export function emptyLevel(rows = 8, cols = 8): LevelData {
    return {
        title: "untitled",
        board: createEmptyBoard(rows, cols),
        a: { x: 0, y: 0 },
        b: { x: cols - 1, y: rows - 1 },
        carrots: [],
        fears: [],
        materials: { bridges: 0, walls: 0 }
    };
}

export function cloneLevel(level: LevelData): LevelData {
    return {
        title: level.title,
        board: level.board.map((row) => [...row]),
        a: { ...level.a },
        b: { ...level.b },
        carrots: level.carrots.map((c) => ({ ...c })),
        fears: level.fears.map((f) => ({ type: f.type, pos: { ...f.pos } })),
        materials: { ...level.materials },
        dialogue: level.dialogue,
    };
}

export function resizeLevel(level: LevelData, rows: number, cols: number): LevelData {
    const clamp = (p: Position): Position => ({
        x: Math.min(Math.max(p.x, 0), cols - 1),
        y: Math.min(Math.max(p.y, 0), rows - 1)
    });
    const inside = (p: Position) => p.x < cols && p.y < rows;

    const next = cloneLevel(level);
    next.board = Array.from({ length: rows }, (_, y) =>
        Array.from({ length: cols }, (_, x) => level.board[y]?.[x] ?? 1)
    );
    next.a = clamp(level.a);
    next.b = clamp(level.b);
    next.carrots = next.carrots.filter(inside);
    next.fears = next.fears.filter((f) => inside(f.pos));
    return next;
}

const isPosition = (v: unknown): v is Position =>
    !!v && typeof v === "object" &&
    Number.isFinite((v as Position).x) && Number.isFinite((v as Position).y);

export function validateLevel(level: LevelData): string | null {
    const rows = level.board.length;
    const cols = level.board[0]?.length ?? 0;

    if (rows < MIN_BOARD_SIZE || cols < MIN_BOARD_SIZE || rows > MAX_BOARD_SIZE || cols > MAX_BOARD_SIZE) {
        return `Board must be between ${MIN_BOARD_SIZE} and ${MAX_BOARD_SIZE} tiles on each side.`;
    }
    if (!level.board.every((row) => row.length === cols)) return "Every board row must be the same length.";
    if (!level.board.every((row) => row.every((id) => VALID_TILE_IDS.has(id)))) return "Board contains an unknown tile.";

    const within = (p: Position) => p.x >= 0 && p.x < cols && p.y >= 0 && p.y < rows;
    const walkable = (p: Position) => within(p) && getTile(level.board[p.y][p.x]).isPassable;
    const same = (p: Position, q: Position) => p.x === q.x && p.y === q.y;

    if (!walkable(level.a)) return "The white bunny must start on a walkable tile.";
    if (!walkable(level.b)) return "The brown bunny must start on a walkable tile.";
    if (same(level.a, level.b)) return "The bunnies cannot start on the same tile.";

    if (!level.carrots.every(walkable)) return "Every carrot must be on a walkable tile.";
    if (!level.fears.every((f) => walkable(f.pos))) return "Every fear must be on a walkable tile.";
    if (level.fears.some((f) => same(f.pos, level.a) || same(f.pos, level.b))) return "A fear cannot share a tile with a bunny.";

    const { bridges, walls } = level.materials;
    if (![bridges, walls].every((n) => Number.isInteger(n) && n >= 0)) return "Materials must be whole numbers, 0 or more.";

    return null;
}

export function parseLevel(json: string): LevelData {
    let data: unknown;
    try {
        data = JSON.parse(json);
    } catch {
        throw new Error("That file is not valid JSON.");
    }
    if (!data || typeof data !== "object") throw new Error("Level is not an object.");

    const c = data as Record<string, unknown>;
    if (!Array.isArray(c.board) || !c.board.every(Array.isArray)) throw new Error("Level is missing a valid board.");
    if (!isPosition(c.a) || !isPosition(c.b)) throw new Error("Level is missing a bunny position.");

    const carrots = Array.isArray(c.carrots) ? c.carrots : [];
    const fears = Array.isArray(c.fears) ? c.fears : [];
    const materials = (c.materials ?? {}) as Partial<LevelData["materials"]>;

    if (!carrots.every(isPosition)) throw new Error("Level has an invalid carrot.");
    if (!fears.every((f) => f && FEAR_TYPES.includes(f.type) && isPosition(f.pos))) throw new Error("Level has an invalid fear.");

    const level: LevelData = {
        title: typeof c.title === "string" ? c.title : "untitled",
        board: (c.board as number[][]).map((row) => [...row]),
        a: { x: c.a.x, y: c.a.y },
        b: { x: c.b.x, y: c.b.y },
        carrots: carrots.map((p) => ({ x: p.x, y: p.y })),
        fears: fears.map((f) => ({ type: f.type as FearType, pos: { x: f.pos.x, y: f.pos.y } })),
        materials: { bridges: materials.bridges ?? 0, walls: materials.walls ?? 0 }
    };

    const error = validateLevel(level);
    if (error) throw new Error(error);
    return level;
}

export function exportLevel(level: LevelData): string {
    return JSON.stringify(level, null, 2);
}

export function downloadLevel(level: LevelData) {
    const name = level.title.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-") || "level";
    const url = URL.createObjectURL(new Blob([exportLevel(level)], { type: "application/json" }));

    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}.json`;
    link.click();

    URL.revokeObjectURL(url);
}