import { BOARD_BORDER, TILE_SIZE, TWEEN_MS } from "../global/consts";
import type { FearType, Position, SpriteResult } from "../global/types";
import type { Game } from "../state/game.svelte";
import type { Tile } from "../tile/tile";

export const SCALE = 4;
const IDLE_FRAME_MS = 400;

// TODO
export const FEAR_ROWS: Record<FearType, number> = { bees: 5, bird: 6 };
const FEAR_COLORS: Record<FearType, string> = { bees: "#f5c518", bird: "#6a4cc2" };

export function prepare(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.scale(SCALE, SCALE);
}

export function drawTile(
    ctx: CanvasRenderingContext2D,
    sheet: HTMLImageElement,
    game: Game,
    tile: Tile,
    x: number,
    y: number,
    t: number
) {
    const s = tile.getSprite(game, x, y, t) as Position & Partial<SpriteResult>;

    ctx.save();
    ctx.translate(x * TILE_SIZE + TILE_SIZE / 2, y * TILE_SIZE + TILE_SIZE / 2);
    if (s.rotation) ctx.rotate((s.rotation * Math.PI) / 180);
    if (s.flipX) ctx.scale(-1, 1);
    ctx.drawImage(
        sheet,
        s.x * TILE_SIZE, s.y * TILE_SIZE, TILE_SIZE, TILE_SIZE,
        -TILE_SIZE / 2, -TILE_SIZE / 2, TILE_SIZE, TILE_SIZE
    );
    ctx.restore();
}

export function drawGrid(ctx: CanvasRenderingContext2D, cols: number, rows: number) {
    const inset = 1 / SCALE / 2;
    ctx.strokeStyle = "rgba(253, 224, 244, 0.1)";
    ctx.lineWidth = 1 / SCALE;

    for (let y = BOARD_BORDER; y < rows - BOARD_BORDER; y++) {
        for (let x = BOARD_BORDER; x < cols - BOARD_BORDER; x++) {
            ctx.strokeRect(x * TILE_SIZE + inset, y * TILE_SIZE + inset, TILE_SIZE - inset * 2, TILE_SIZE - inset * 2);
        }
    }
}

export function drawCharacter(
    ctx: CanvasRenderingContext2D,
    sheet: HTMLImageElement,
    row: number,
    x: number,
    y: number,
    t: number,
    flip = false
) {
    const frame = Math.floor(t / IDLE_FRAME_MS) % 2;

    ctx.save();
    ctx.translate(x * TILE_SIZE + TILE_SIZE / 2, y * TILE_SIZE + TILE_SIZE / 2);
    if (flip) ctx.scale(-1, 1);
    ctx.drawImage(
        sheet,
        frame * TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE,
        -TILE_SIZE / 2, -TILE_SIZE / 2, TILE_SIZE, TILE_SIZE
    );
    ctx.restore();
}

export function drawFear(
    ctx: CanvasRenderingContext2D,
    sheet: HTMLImageElement,
    type: FearType,
    x: number,
    y: number,
    t: number
) {
    const row = FEAR_ROWS[type];
    if (sheet.naturalHeight >= (row + 1) * TILE_SIZE) {
        drawCharacter(ctx, sheet, row, x, y, t);
        return;
    }

    ctx.fillStyle = FEAR_COLORS[type];
    ctx.beginPath();
    ctx.arc(x * TILE_SIZE + TILE_SIZE / 2, y * TILE_SIZE + TILE_SIZE / 2, 5, 0, Math.PI * 2);
    ctx.fill();
}

export function drawAfraid(ctx: CanvasRenderingContext2D, x: number, y: number) {
    ctx.fillStyle = "#c20202";
    ctx.font = "bold 8px monospace";
    ctx.textAlign = "center";
    ctx.fillText("!", x * TILE_SIZE + TILE_SIZE / 2, y * TILE_SIZE + 2);
}

export function drawCellOutline(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5 / SCALE;
    ctx.strokeRect(x * TILE_SIZE + 1, y * TILE_SIZE + 1, TILE_SIZE - 2, TILE_SIZE - 2);
}

export function drawPath(ctx: CanvasRenderingContext2D, path: Position[]) {
    const center = (p: Position) => ({ x: p.x * TILE_SIZE + TILE_SIZE / 2, y: p.y * TILE_SIZE + TILE_SIZE / 2 });
    const square = (x: number, y: number, half: number) => {
        ctx.fillRect(x - half, y - half, half * 2, half * 2);
        ctx.strokeRect(x - half, y - half, half * 2, half * 2);
    };

    ctx.fillStyle = "#fff";
    ctx.lineWidth = 0.5;

    for (let i = 0; i < path.length - 1; i++) {
        const from = center(path[i]);
        const to = center(path[i + 1]);
        square((from.x + to.x) / 2, (from.y + to.y) / 2, 0.9);
        square(to.x, to.y, 1.8);
    }
}

interface Tween {
    from: Position;
    to: Position;
    start: number;
}

export function createTweener() {
    const tweens = new Map<object, Tween>();

    const sample = (tw: Tween, now: number): Position => {
        const p = Math.min(1, Math.max(0, (now - tw.start) / TWEEN_MS));
        const eased = 0.5 - Math.cos(Math.PI * p) / 2;
        return {
            x: tw.from.x + (tw.to.x - tw.from.x) * eased,
            y: tw.from.y + (tw.to.y - tw.from.y) * eased
        };
    };

    return (entity: { pos: Position }, now: number): Position => {
        let tw = tweens.get(entity);
        if (!tw) {
            tw = { from: entity.pos, to: entity.pos, start: now };
        } else if (tw.to.x !== entity.pos.x || tw.to.y !== entity.pos.y) {
            tw = { from: sample(tw, now), to: entity.pos, start: now };
        }
        tweens.set(entity, tw);
        return sample(tw, now);
    };
}