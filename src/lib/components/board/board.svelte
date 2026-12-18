<script lang="ts">
    import { FEAR_RADIUS, FEAR_RETRACT_MS, FEAR_SPREAD_MS, TILE_SIZE, BOARD_BORDER } from "#lib/engine/global/consts.ts";
    import type { FearEntity } from "#lib/engine/entity/entity.ts";    
    import type { BuildTool, BunnyId, Position } from "#lib/engine/global/types.ts";
    import {
        SCALE, createTweener, drawAfraid, drawCellOutline, drawCharacter, drawFear, drawFearZone,
        drawGrid, drawPath, drawTile, prepare
    } from "#lib/engine/render/draw.ts";
    import { gameManager } from "#lib/engine/state/game-manager.svelte.ts";
    import type { Game } from "#lib/engine/state/game.svelte.ts";

    
    let {
        game,
        tileSheet,
        characterSheet,
        indicatorSheet,
        tool,
        onMove,
        onBuild
    }: {
        game: Game;
        tileSheet: HTMLImageElement;
        indicatorSheet: HTMLImageElement;
        characterSheet: HTMLImageElement;
        tool: BuildTool | null;
        onMove: (id: BunnyId, path: Position[]) => void;
        onBuild: (tool: BuildTool, x: number, y: number) => void;
    } = $props();

    let canvasRef: HTMLCanvasElement;
    let drag = $state<{ id: BunnyId; path: Position[] } | null>(null);
    let hovered = $state<Position | null>(null);

    const cols = $derived(game.board[0]?.length ?? 0);
    const rows = $derived(game.board.length);

    $effect(() => {
        const g = game;
        const ctx = canvasRef.getContext("2d");
        if (!ctx) return;

        const displayPos = createTweener();
        let zoneFear: FearEntity | undefined;
        let zoneProgress = 0;
        let lastT: number | undefined;
        let frame: number;

        const render = (t: number) => {
            prepare(ctx, canvasRef);

            for (let y = 0; y < g.board.length; y++) {
                for (let x = 0; x < g.board[y].length; x++) {
                    drawTile(ctx, tileSheet, g, g.board[y][x], x, y, t);
                }
            }
            drawGrid(ctx, g.board[0].length, g.board.length);

            if (tool && hovered) {
                drawCellOutline(ctx, hovered.x, hovered.y, g.canBuild(tool, hovered.x, hovered.y) ? "#fff" : "#c20202");
            }

            for (const fear of g.fears) drawFear(ctx, characterSheet, fear.fear, fear.pos.x, fear.pos.y, t);
            for (const carrot of g.carrots) drawCharacter(ctx, characterSheet, 4, carrot.pos.x, carrot.pos.y, t);

            const dt = lastT === undefined ? 0 : t - lastT;
            lastT = t;

            const hoveredFear = hovered ? g.fearAt(hovered.x, hovered.y) : undefined;
            if (hoveredFear && hoveredFear !== zoneFear) {
                zoneFear = hoveredFear;
                zoneProgress = 0;
            }

            if (hoveredFear) zoneProgress = Math.min(1, zoneProgress + dt / FEAR_SPREAD_MS);
            else zoneProgress = Math.max(0, zoneProgress - dt / FEAR_RETRACT_MS);

            if (zoneFear && zoneProgress > 0) {
                drawFearZone(ctx, zoneFear.zone(g), g.board[0].length, FEAR_RADIUS, zoneProgress, {
                    x: BOARD_BORDER,
                    y: BOARD_BORDER,
                    w: g.level.board[0].length,
                    h: g.level.board.length
                });
            } else if (!hoveredFear) {
                zoneFear = undefined;
            }

            const a = displayPos(g.bunny_a, t);
            const b = displayPos(g.bunny_b, t);
            drawCharacter(ctx, characterSheet, 0, a.x, a.y, t, g.bunny_a.facing === "left");
            drawCharacter(ctx, characterSheet, 1, b.x, b.y, t, g.bunny_b.facing === "left");

            if (g.status === "won") {
                drawCharacter(ctx, characterSheet, 2, (a.x + b.x) / 2, (a.y + b.y) / 2, t);
            }

            if (g.status === "playing") {
                if (g.bunny_a.isAfraid(g)) drawAfraid(ctx, a.x, a.y);
                if (g.bunny_b.isAfraid(g)) drawAfraid(ctx, b.x, b.y);
            }

            if (drag) drawPath(ctx, indicatorSheet, drag.path);

            frame = requestAnimationFrame(render);
        };

        frame = requestAnimationFrame(render);
        return () => cancelAnimationFrame(frame);
    });

    function cellFromPointer(e: PointerEvent): Position | null {
        const rect = canvasRef.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;

        const x = Math.floor(((e.clientX - rect.left) / rect.width) * cols);
        const y = Math.floor(((e.clientY - rect.top) / rect.height) * rows);
        return game.inBounds(x, y) ? { x, y } : null;
    }

    function handlePointerDown(e: PointerEvent) {
        const cell = cellFromPointer(e);
        if (!cell || game.busy || game.status !== "playing") return;

        if (tool) {
            onBuild(tool, cell.x, cell.y);
            return;
        }

        const bunny = game.bunnyAt(cell.x, cell.y);
        if (!bunny || bunny.isAfraid(game)) return;

        canvasRef.setPointerCapture(e.pointerId);
        drag = { id: bunny.bunnyId, path: [{ ...bunny.pos }] };
    }

    function handlePointerMove(e: PointerEvent) {
        const cell = cellFromPointer(e);
        hovered = cell;
        if (!drag || !cell) return;

        const path = drag.path;
        const last = path[path.length - 1];
        if (Math.abs(cell.x - last.x) + Math.abs(cell.y - last.y) !== 1) return;

        const prev = path[path.length - 2];
        if (prev && prev.x === cell.x && prev.y === cell.y) {
            path.pop();
            return;
        }

        if (path.some((p) => p.x === cell.x && p.y === cell.y)) return;

        if (game.isPassable(cell.x, cell.y)) {
            path.push(cell);
        }
    }
    function handlePointerUp() {
        if (drag && drag.path.length > 1) {
            onMove(drag.id, drag.path.slice(1).map((p) => ({ x: p.x, y: p.y })));
        }
        drag = null;
    }

    $effect(() => {
        if (!gameManager.gameEl)
            gameManager.gameEl = canvasRef;
    })
</script>

<div class="stage">
    <canvas
        bind:this={canvasRef}
        
        width={cols * TILE_SIZE * SCALE}
        height={rows * TILE_SIZE * SCALE}
        style:--ratio={cols / (rows || 1)}
        class:building={!!tool}
        onpointerdown={handlePointerDown}
        onpointermove={handlePointerMove}
        onpointerup={handlePointerUp}
        onpointercancel={() => (drag = null)}
        onpointerleave={() => (hovered = null)}
    ></canvas>
</div>

<style lang="scss">
    .stage {
        flex: 1;
        min-height: 0;
        container-type: size;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 4rem;
    }

    canvas {
        width: min(100cqw, 100cqh * var(--ratio));
        aspect-ratio: var(--ratio);
        touch-action: none;
        image-rendering: pixelated;

        &.building {
            cursor: crosshair;
        }
    }
</style>