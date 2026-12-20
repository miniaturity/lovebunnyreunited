<script lang="ts">
    import { MAX_BOARD_SIZE, MIN_BOARD_SIZE, TILE_SIZE } from "#lib/engine/global/consts.ts";
    import type { LevelData, Position } from "#lib/engine/global/types.ts";
    import { BRUSHES } from "#lib/engine/level/level-data.ts";
    import { FEAR_ROWS } from "#lib/engine/render/draw.ts";
    import type { EditorTool } from "../board/tool";

    let {
        level = $bindable(),
        tool = $bindable(),
        tileSheet,
        characterSheet,
        error,
        importError,
        canUndo,
        canRedo,
        onResize,
        onUndo,
        onRedo,
        onExport,
        onImportFile,
        onPlay
    }: {
        level: LevelData;
        tool: EditorTool;
        tileSheet: HTMLImageElement;
        characterSheet: HTMLImageElement;
        error: string | null;
        importError: string | null;
        canUndo: boolean;
        canRedo: boolean;
        onResize: (rows: number, cols: number) => void;
        onUndo: () => void;
        onRedo: () => void;
        onExport: () => void;
        onImportFile: (file: File) => void;
        onPlay: () => void;
    } = $props();

    const ICON_SCALE = 2;

    const objects: { tool: EditorTool; name: string; row: number }[] = [
        { tool: "carrot", name: "carrot", row: 4 },
        { tool: "bunnyA", name: "white bunny", row: 0 },
        { tool: "bunnyB", name: "brown bunny", row: 1 },
        { tool: "bees", name: "bees", row: FEAR_ROWS.bees },
        { tool: "bird", name: "bird", row: FEAR_ROWS.bird }
    ];

    function iconStyle(img: HTMLImageElement, sprite: Position) {
        const cell = TILE_SIZE * ICON_SCALE;
        return `
            background-image: url(${img.src});
            background-position: -${sprite.x * cell}px -${sprite.y * cell}px;
            background-size: ${img.naturalWidth * ICON_SCALE}px ${img.naturalHeight * ICON_SCALE}px;
            width: ${cell}px; height: ${cell}px;
        `;
    }

    let fileInput = $state<HTMLInputElement>();

    function handleFileChange(e: Event) {
        const input = e.currentTarget as HTMLInputElement;
        const file = input.files?.[0];
        if (file) onImportFile(file);
        input.value = "";
    }

    const rows = $derived(level.board.length);
    const cols = $derived(level.board[0]?.length ?? 0);
</script>

<aside class="deck">
    <section>
        <h2>tiles</h2>
        <div class="swatches">
            {#each BRUSHES as brush (brush.tileId)}
                <button class="swatch" class:selected={tool === brush.tileId} onclick={() => (tool = brush.tileId)}>
                    <span class="icon" style={iconStyle(tileSheet, brush.sprite)}></span>
                    {brush.name}
                </button>
            {/each}
        </div>
    </section>

    <section>
        <h2>objects</h2>
        <div class="swatches">
            {#each objects as obj (obj.tool)}
                <button class="swatch" class:selected={tool === obj.tool} onclick={() => (tool = obj.tool)}>
                    <span class="icon" style={iconStyle(characterSheet, { x: 0, y: obj.row })}></span>
                    {obj.name}
                </button>
            {/each}
        </div>
    </section>

    <section>
        <h2>size</h2>
        <div class="row">
            <span>{rows} rows</span>
            <button class="btn" disabled={rows <= MIN_BOARD_SIZE} onclick={() => onResize(rows - 1, cols)}>−</button>
            <button class="btn" disabled={rows >= MAX_BOARD_SIZE} onclick={() => onResize(rows + 1, cols)}>+</button>
        </div>
        <div class="row">
            <span>{cols} cols</span>
            <button class="btn" disabled={cols <= MIN_BOARD_SIZE} onclick={() => onResize(rows, cols - 1)}>−</button>
            <button class="btn" disabled={cols >= MAX_BOARD_SIZE} onclick={() => onResize(rows, cols + 1)}>+</button>
        </div>
    </section>

    <section>
        <h2>materials</h2>
        <label class="field">bridges
            <input type="number" min="0" max="99" bind:value={level.materials.bridges} />
        </label>
        <label class="field">walls
            <input type="number" min="0" max="99" bind:value={level.materials.walls} />
        </label>
    </section>

    <section>
        <h2>level</h2>
        <label class="field">name
            <input type="text" maxlength="40" bind:value={level.title} />
        </label>
        <label class="field">dialogue
            <input
                type="text"
                placeholder="(none)"
                value={level.dialogue ?? ""}
                oninput={(e) => (level.dialogue = e.currentTarget.value || undefined)}
            />
        </label>
        <div class="row">
            <button class="btn light" disabled={!canUndo} onclick={onUndo}>undo</button>
            <button class="btn light" disabled={!canRedo} onclick={onRedo}>redo</button>
        </div>
        <div class="row">
            <button class="btn" onclick={onExport}>export</button>
            <button class="btn active" onclick={() => fileInput?.click()}>import</button>
            <input bind:this={fileInput} type="file" accept="application/json,.json" onchange={handleFileChange} hidden />
        </div>
        {#if importError}<p class="error">{importError}</p>{/if}
    </section>

    <section>
        {#if error}<p class="error">{error}</p>{/if}
        <div class="row">
            <button class="btn active" disabled={!!error} onclick={onPlay}>play test</button>
            <a class="btn light" href="/">back</a>
        </div>
    </section>
</aside>

<style lang="scss">
    .deck {
        width: 260px;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 12px;
        overflow-y: auto;
        background: rgba(0, 0, 0, 0.18);

        @media screen and (max-width: 768px) {
            width: 100%;
            max-height: 45dvh;
        }
    }

    h2 {
        margin: 0 0 6px;
        font-size: 1rem;
        font-weight: normal;
        opacity: 0.8;
    }

    section {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .swatches {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
    }

    .swatch {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 4px 2px;
        font: inherit;
        font-size: 0.8rem;
        color: #000;
        background: #fff;
        border: 3px solid transparent;
        cursor: pointer;

        &:hover, &.selected {
            border-color: var(--carrot-orange);
        }
    }

    .icon {
        display: block;
        image-rendering: pixelated;
    }

    .row {
        display: flex;
        align-items: center;
        gap: 8px;

        span {
            flex: 1;
        }
    }

    .field {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;

        input {
            width: 120px;
            padding: 4px 6px;
            font: inherit;
            color: #000;
            border: none;
            outline: none;
            background: #fff;

            &:focus {
                background: #fef6d8;
            }
        }
    }

    .error {
        margin: 0;
        padding: 4px 6px;
        font-size: 0.9rem;
        background: var(--reset-red);
    }
</style>