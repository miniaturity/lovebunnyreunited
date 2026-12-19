<script lang="ts">
    import type { BuildTool, Position } from "#lib/engine/global/types.ts";
    import type { Game } from "#lib/engine/state/game.svelte.ts";
    import SpriteIcon from "./spriteIcon.svelte";

    let {
        game,
        tool,
        onTool,
        tileSheet,
        indicatorSheet
    }: {
        game: Game;
        tool: BuildTool | null;
        onTool: (tool: BuildTool) => void;
        tileSheet: HTMLImageElement;
        indicatorSheet: HTMLImageElement;
    } = $props();


    const TOOL_ICONS: Record<BuildTool, { sheet: "tiles" | "indicators"; sprite: Position }> = {
        bridge: { sheet: "tiles", sprite: { x: 5, y: 0 } },
        wall: { sheet: "tiles", sprite: { x: 4, y: 2 } },
        break: { sheet: "indicators", sprite: { x: 0, y: 2 } } 
    };

    const tools = $derived<{ id: BuildTool; count?: number }[]>([
        { id: "bridge", count: game.materials.bridges },
        { id: "wall", count: game.materials.walls },
        { id: "break" }
    ]);

    const locked = $derived(game.busy || game.status !== "playing");
    const sheetFor = (id: BuildTool) =>
        TOOL_ICONS[id].sheet === "tiles" ? tileSheet : indicatorSheet;
</script>

<div class="tools">
    {#each tools as t (t.id)}
        <button
            class="tool btn"
            class:active={tool === t.id}
            disabled={locked || t.count === 0}
            onclick={() => onTool(t.id)}
        >
            <SpriteIcon sheet={sheetFor(t.id)} sprite={TOOL_ICONS[t.id].sprite} label={t.id} />
            <span>{t.id}{t.count !== undefined ? ` ×${t.count}` : ""}</span>
        </button>
    {/each}
</div>

<style lang="scss">
    .tools {
        position: absolute;
        left: 1.5%;
        top: 50%;
        transform: translateY(-50%);

        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .tool {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.5rem;
        cursor: pointer;
        font-size: 1.25rem;

        border: none;
        background-color: #fff;

        &:hover:not(:disabled), &:focus {
            background-color: var(--l-carrot);
        }

        &.active {
            background-color: var(--l-carrot);
            scale: 1.1;
        }

        &:disabled {
            cursor: not-allowed;
        }
    }
</style>