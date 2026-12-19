<script lang="ts">
    import { onMount } from "svelte";
    import EditorBoard from "#lib/components/board/editorBoard.svelte";
    import EditorDeck from "#lib/components/editor/editorDeck.svelte";
    import type { EditorTool } from "#lib/components/board/tool.ts";
    import PlayView from "#lib/components/game/playView.svelte";
    import { MAX_BOARD_SIZE, MIN_BOARD_SIZE } from "#lib/engine/global/consts.ts";
    import type { LevelData } from "#lib/engine/global/types.ts";
    import {
        cloneLevel, downloadLevel, emptyLevel, parseLevel, resizeLevel, validateLevel
    } from "#lib/engine/level/level-data.ts";
    import { gameManager } from "#lib/engine/state/game-manager.svelte.ts";
    import { getTile } from "#lib/engine/tile/board.ts";
    import { loadSheets, type Sheets } from "#lib/engine/render/sheets.ts";

    const DRAFT_KEY = "lovebunnyreunited:editor-draft";
    const HISTORY_LIMIT = 50;

    function restoreDraft(): LevelData {
        if (typeof localStorage !== "undefined") {
            try {
                const saved = localStorage.getItem(DRAFT_KEY);
                if (saved) return parseLevel(saved);
            } catch {
                try {
                    localStorage.removeItem?.(DRAFT_KEY);
                } catch {
                    // Hi
                }
            }
        }
        return emptyLevel(8, 8);
    }


    let level = $state<LevelData>(restoreDraft());
    let tool = $state<EditorTool>(1);
    let mode = $state<"edit" | "play">("edit");
    let sheets = $state<Sheets>();
    let importError = $state<string | null>(null);
    let past = $state<LevelData[]>([]);
    let future = $state<LevelData[]>([]);

    const error = $derived(validateLevel(level));

    onMount(async () => {
        sheets = await loadSheets();
    });

    $effect(() => {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(level));
    });

    function snapshot() {
        past.push(cloneLevel(level));
        if (past.length > HISTORY_LIMIT) past.shift();
        future = [];
    }

    function undo() {
        const prev = past.pop();
        if (!prev) return;
        future.push(cloneLevel(level));
        level = prev;
    }

    function redo() {
        const next = future.pop();
        if (!next) return;
        past.push(cloneLevel(level));
        level = next;
    }

    function resize(rows: number, cols: number) {
        const ok = (n: number) => n >= MIN_BOARD_SIZE && n <= MAX_BOARD_SIZE;
        if (!ok(rows) || !ok(cols)) return;
        snapshot();
        level = resizeLevel(level, rows, cols);
    }

    function clearAt(x: number, y: number) {
        level.carrots = level.carrots.filter((c) => c.x !== x || c.y !== y);
        level.fears = level.fears.filter((f) => f.pos.x !== x || f.pos.y !== y);
    }

    function applyTool(x: number, y: number) {
        const here = (p: { x: number; y: number }) => p.x === x && p.y === y;
        const onBunny = here(level.a) || here(level.b);

        if (typeof tool === "number") {
            const solid = !getTile(tool).isPassable;
            if (solid && onBunny) return;
            level.board[y][x] = tool;
            if (solid) clearAt(x, y);
            return;
        }

        if (!getTile(level.board[y][x]).isPassable) return;

        if (tool === "bunnyA") {
            if (here(level.b)) return;
            clearAt(x, y);
            level.a = { x, y };
        } else if (tool === "bunnyB") {
            if (here(level.a)) return;
            clearAt(x, y);
            level.b = { x, y };
        } else if (tool === "carrot") {
            if (onBunny) return;
            const i = level.carrots.findIndex(here);
            if (i >= 0) {
                level.carrots.splice(i, 1);
            } else {
                clearAt(x, y);
                level.carrots.push({ x, y });
            }
        } else {
            if (onBunny) return;
            const i = level.fears.findIndex((f) => here(f.pos));
            if (i >= 0 && level.fears[i].type === tool) {
                level.fears.splice(i, 1);
            } else {
                clearAt(x, y);
                level.fears.push({ type: tool, pos: { x, y } });
            }
        }
    }

    async function importFile(file: File) {
        try {
            const parsed = parseLevel(await file.text());
            snapshot();
            level = parsed;
            importError = null;
        } catch (e) {
            importError = e instanceof Error ? e.message : "Could not import that level.";
        }
    }

    function play() {
        if (error) return;
        gameManager.load([cloneLevel(level)]);
        mode = "play";
    }
</script>

<div class="editor">
    {#if sheets}
        {#if mode === "edit"}
            <EditorDeck
                bind:level
                bind:tool
                tileSheet={sheets.tiles}
                characterSheet={sheets.characters}
                {error}
                {importError}
                canUndo={past.length > 0}
                canRedo={future.length > 0}
                onResize={resize}
                onUndo={undo}
                onRedo={redo}
                onExport={() => downloadLevel(level)}
                onImportFile={importFile}
                onPlay={play}
            />
            <EditorBoard
                {level}
                {tool}
                tileSheet={sheets.tiles}
                characterSheet={sheets.characters}
                onCell={applyTool}
                {snapshot}
            />
        {:else}
            <div class="play"><PlayView {sheets} /></div>
            <button class="btn light back" onclick={() => (mode = "edit")}>back to editor</button>
        {/if}
    {/if}
</div>

<style lang="scss">
    .editor {
        position: relative;
        display: flex;
        height: 100dvh;

        @media screen and (max-width: 768px) {
            flex-direction: column;
        }
    }

    .play {
        flex: 1;
        min-width: 0;
    }

    .back {
        position: absolute;
        right: 12px;
        bottom: 12px;
    }
</style>