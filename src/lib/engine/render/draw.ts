import { BOARD_BORDER, TILE_SIZE, TWEEN_MS } from "../global/consts";
import type { FearType, HoverIndicatorType, Position, SpriteResult } from "../global/types";
import type { Game } from "../state/game.svelte";
import type { Tile } from "../tile/tile";

const ZONE_EDGE_PX = 0.5;
const ZONE_FILL_ALPHA = 0.25;
const ZONE_COLOR = "#c20202";

const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

const INDICATOR_MAIN = 0;
const INDICATOR_AUX = 1;

const INDICATOR_HOVER_1 = 0;
const INDICATOR_HOVER_2 = 1;

export const SCALE = 4;
const IDLE_FRAME_MS = 400;

export const FEAR_ROWS: Record<FearType, number> = { bees: 5, bird: 6 };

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
    flip = false,
    overrideFrame?: number
) {
    let frame = Math.floor(t / IDLE_FRAME_MS) % 2;

    if (overrideFrame) frame = overrideFrame;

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

export function drawFearZone(
    ctx: CanvasRenderingContext2D,
    zone: Map<number, number>,
    cols: number,
    radius: number,
    progress: number,
    bounds: { x: number; y: number; w: number; h: number }
) {
    if (progress <= 0) return;

    const T = TILE_SIZE;
    const w = ZONE_EDGE_PX;
    const reach = easeOutCubic(Math.min(1, progress)) * (radius + 1);

    const alphaAt = (x: number, y: number) => {
        if (x < 0 || x >= cols) return 0;
        const d = zone.get(y * cols + x);
        return d === undefined ? 0 : Math.min(1, Math.max(0, reach - d));
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(bounds.x * T, bounds.y * T, bounds.w * T, bounds.h * T);
    ctx.clip();

    ctx.fillStyle = ZONE_COLOR;

    for (const k of zone.keys()) {
        const x = k % cols;
        const y = Math.floor(k / cols);
        const a = alphaAt(x, y);
        if (a <= 0) continue;

        const px = x * T;
        const py = y * T;

        ctx.globalAlpha = a * ZONE_FILL_ALPHA;
        ctx.fillRect(px, py, T, T);

        const edge = (nx: number, ny: number) => Math.max(0, a - alphaAt(nx, ny));

        let e = edge(x, y - 1);
        if (e > 0) { ctx.globalAlpha = e; ctx.fillRect(px, py, T, w); }
        e = edge(x, y + 1);
        if (e > 0) { ctx.globalAlpha = e; ctx.fillRect(px, py + T - w, T, w); }
        e = edge(x - 1, y);
        if (e > 0) { ctx.globalAlpha = e; ctx.fillRect(px, py, w, T); }
        e = edge(x + 1, y);
        if (e > 0) { ctx.globalAlpha = e; ctx.fillRect(px + T - w, py, w, T); }
    }

    ctx.restore(); 
}

export function drawAfraid(ctx: CanvasRenderingContext2D, x: number, y: number) {
    ctx.fillStyle = "#c20202";
    ctx.font = "bold 12px \"Dico\"";
    ctx.textAlign = "center";
    ctx.fillText("!", x * TILE_SIZE + TILE_SIZE / 2, y * TILE_SIZE + 12);
}

const HOVER_INDICATOR_REGISTRY: Record<HoverIndicatorType, number> = {
    "normal": 1,
    "bad": 2,
    "build": 3,
    "hovering_build": 4
}

export function drawHoverIndicator(
    ctx: CanvasRenderingContext2D,
    type: HoverIndicatorType, 
    index: number,
    sheet: HTMLImageElement, 
    x: number, 
    y: number,
    cols: number,
    rows: number
) {
    if (y < BOARD_BORDER || y >= rows + BOARD_BORDER) return;
    if (x < BOARD_BORDER || x >= cols + BOARD_BORDER) return;
    ctx.drawImage(
        sheet,
        index * TILE_SIZE, HOVER_INDICATOR_REGISTRY[type] * TILE_SIZE, TILE_SIZE, TILE_SIZE,
        x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE
    )
}

export function drawCellOutline(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5 / SCALE;
    ctx.strokeRect(x * TILE_SIZE + 1, y * TILE_SIZE + 1, TILE_SIZE - 2, TILE_SIZE - 2);
}

function drawIndicator(
    ctx: CanvasRenderingContext2D,
    sheet: HTMLImageElement,
    index: number,
    tileX: number,
    tileY: number
) {
    ctx.drawImage(
        sheet,
        index * TILE_SIZE, 0, TILE_SIZE, TILE_SIZE,
        Math.round(tileX * TILE_SIZE), Math.round(tileY * TILE_SIZE), TILE_SIZE, TILE_SIZE
    );
}

export function drawPath(
    ctx: CanvasRenderingContext2D, 
    indicatorSheet: HTMLImageElement,
    path: Position[]
) {
    ctx.imageSmoothingEnabled = false;

    for (let i = 0; i < path.length - 1; i++) {
        const from = path[i];
        const to = path[i + 1];

        drawIndicator(ctx, indicatorSheet, INDICATOR_AUX, (from.x + to.x) / 2, (from.y + to.y) / 2);
        drawIndicator(ctx, indicatorSheet, INDICATOR_MAIN, to.x, to.y);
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