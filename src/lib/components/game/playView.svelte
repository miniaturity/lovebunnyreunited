<script lang="ts">
    import { gameManager, gameManager as gm } from "#lib/engine/state/game-manager.svelte.ts";
    import type { Sheets } from "#lib/engine/render/sheets.ts";
    import Board from "#lib/components/board/board.svelte";
    import Hud from "#lib/components/game/hud.svelte";
    import { onMount } from "svelte";

    let { sheets }: { sheets: Sheets } = $props();

    onMount(() => {
        gameManager.onPlay();
    });
</script>

{#if gm.game}
    <div class="play">
        <Hud
            game={gm.game}
            label={`${gm.level + 1}/${gm.levels.length} - ${gm.game.level.title}`}
            tool={gm.tool}
            canAdvance={!!gm.canAdvance}
            hasNext={gm.hasNext}
            onTool={(t) => gm.selectTool(t)}
            onReset={() => gm.reset()}
            onNext={() => gm.nextLevel()}
        />

        <Board
            game={gm.game}
            tileSheet={sheets.tiles}
            indicatorSheet={sheets.indicators}
            characterSheet={sheets.characters}
            tool={gm.tool}
            onMove={(id, path) => gm.moveAlong(id, path)}
            onBuild={(t, x, y) => gm.build(t, x, y)}
        />
    </div>
{/if}

<style>
    .play {
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    

</style>