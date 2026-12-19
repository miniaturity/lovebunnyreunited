<script lang="ts">
    import { BOARD_BORDER, TILE_SIZE } from "#lib/engine/global/consts.ts";
    import type { LevelData, Position } from "#lib/engine/global/types.ts";
    import {
        FEAR_ROWS,
        SCALE, drawCellOutline, drawCharacter, drawGrid, drawTile, prepare
    } from "#lib/engine/render/draw.ts";
    import type { Game } from "#lib/engine/state/game.svelte.ts";
    import { getTile, mapToBoard } from "#lib/engine/tile/board.ts";
    import type { EditorTool } from "./tool";

    let {
        level,
        tool,
        tileSheet,
        characterSheet,
        onCell,
        snapshot
    }: {
        level: LevelData;
        tool: EditorTool;
        tileSheet: HTMLImageElement;
        characterSheet: HTMLImageElement;
        onCell: (x: number, y: number) => void;
        snapshot: () => void;
    } = $props();

    let canvasRef: HTMLCanvasElement;
    let painting = false;
    let lastCell: Position | null = null;
    let hovered = $state<Position | null>(null);

    const renderBoard = $derived(mapToBoard(level.board));
    const standin = $derived({ board: renderBoard } as unknown as Game);
    const cols = $derived(renderBoard[0]?.length ?? 0);
    const rows = $derived(renderBoard.length);

    $effect(() => {
        const ctx = canvasRef.getContext("2d");
        if (!ctx) return;

        let frame: number;

        const render = (t: number) => {
            prepare(ctx, canvasRef);

            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const preview =
                        typeof tool === "number" &&
                        hovered?.x === x - BOARD_BORDER &&
                        hovered?.y === y - BOARD_BORDER;
                    const tile = preview ? getTile(tool as number) : renderBoard[y][x];
                    drawTile(ctx, tileSheet, standin, tile, x, y, t);
                }
            }
            drawGrid(ctx, cols, rows);

            

            if (hovered) drawCellOutline(ctx, hovered.x + BOARD_BORDER, hovered.y + BOARD_BORDER, "#fff");

            const at = (p: Position) => ({ x: p.x + BOARD_BORDER, y: p.y + BOARD_BORDER });


            for (const fear of level.fears) {
                const p = at(fear.pos);
                drawCharacter(ctx, characterSheet, FEAR_ROWS[fear.type], p.x, p.y, t);
            }

            for (const carrot of level.carrots) {
                const p = at(carrot);
                drawCharacter(ctx, characterSheet, 4, p.x, p.y, t);
            }
            const a = at(level.a);
            const b = at(level.b);
            drawCharacter(ctx, characterSheet, 0, a.x, a.y, t);
            drawCharacter(ctx, characterSheet, 1, b.x, b.y, t);

            frame = requestAnimationFrame(render);
        };

        frame = requestAnimationFrame(render);
        return () => cancelAnimationFrame(frame);
    });

    function cellFromPointer(e: PointerEvent): Position | null {
        const rect = canvasRef.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;

        const x = Math.floor(((e.clientX - rect.left) / rect.width) * cols) - BOARD_BORDER;
        const y = Math.floor(((e.clientY - rect.top) / rect.height) * rows) - BOARD_BORDER;
        const inside = x >= 0 && y >= 0 && x < level.board[0].length && y < level.board.length;
        return inside ? { x, y } : null;
    }

    function handlePointerDown(e: PointerEvent) {
        const cell = cellFromPointer(e);
        if (!cell) return;

        snapshot();
        canvasRef.setPointerCapture(e.pointerId);
        painting = typeof tool === "number";
        lastCell = cell;
        onCell(cell.x, cell.y);
    }

    function handlePointerMove(e: PointerEvent) {
        const cell = cellFromPointer(e);
        hovered = cell;
        if (!cell || !painting) return;

        if (!lastCell || lastCell.x !== cell.x || lastCell.y !== cell.y) {
            lastCell = cell;
            onCell(cell.x, cell.y);
        }
    }

    function stopPainting() {
        painting = false;
        lastCell = null;
    }
</script>

<div class="stage">
    <canvas
        bind:this={canvasRef}
        width={cols * TILE_SIZE * SCALE}
        height={rows * TILE_SIZE * SCALE}
        style:--ratio={cols / (rows || 1)}
        onpointerdown={handlePointerDown}
        onpointermove={handlePointerMove}
        onpointerup={stopPainting}
        onpointercancel={stopPainting}
        onpointerleave={() => (hovered = null)}
    ></canvas>
</div>

<style lang="scss">
    .stage {
        flex: 1;
        min-width: 0;
        min-height: 0;
        container-type: size;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    canvas {
        width: min(100cqw, 100cqh * var(--ratio));
        aspect-ratio: var(--ratio);
        touch-action: none;
        image-rendering: pixelated;
    }
</style>