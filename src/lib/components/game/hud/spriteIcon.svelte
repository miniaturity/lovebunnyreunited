<script lang="ts">
    import { TILE_SIZE } from "#lib/engine/global/consts.ts";
    import type { Position } from "#lib/engine/global/types.ts";

    let {
        sheet,
        sprite,
        scale = 2,
        label = ""
    }: {
        sheet: HTMLImageElement;
        sprite: Position;
        scale?: number;
        label?: string;
    } = $props();

    let canvas: HTMLCanvasElement;

    $effect(() => {
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const sx = sprite.x * TILE_SIZE;
        const sy = sprite.y * TILE_SIZE;

        ctx.clearRect(0, 0, TILE_SIZE, TILE_SIZE);
        ctx.imageSmoothingEnabled = false;

        if (!sheet.complete || sheet.naturalWidth === 0) {
            console.warn(`[SpriteIcon ${label}] sheet not loaded yet`);
            return;
        }

        if (sx + TILE_SIZE > sheet.naturalWidth || sy + TILE_SIZE > sheet.naturalHeight) {
            console.warn(
                `[SpriteIcon ${label}] sprite (${sprite.x}, ${sprite.y}) is outside the sheet ` +
                `(${sheet.naturalWidth}x${sheet.naturalHeight} = ` +
                `${sheet.naturalWidth / TILE_SIZE} cols x ${sheet.naturalHeight / TILE_SIZE} rows)`
            );
            return;
        }

        ctx.drawImage(sheet, sx, sy, TILE_SIZE, TILE_SIZE, 0, 0, TILE_SIZE, TILE_SIZE);
    });
</script>

<canvas
    bind:this={canvas}
    width={TILE_SIZE}
    height={TILE_SIZE}
    style:width={`${TILE_SIZE * scale}px`}
    style:height={`${TILE_SIZE * scale}px`}
></canvas>

<style>
    canvas {
        display: block;
        flex-shrink: 0;
        image-rendering: pixelated;
    }
</style>