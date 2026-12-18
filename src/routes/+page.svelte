<script lang="ts">
    import { onMount } from "svelte";
    import PlayView from "#lib/components/game/playView.svelte";
    import { LEVELS } from "#lib/engine/level/levels.ts";
    import { gameManager } from "#lib/engine/state/game-manager.svelte.ts";
    import { loadSheets, type Sheets } from "#lib/engine/render/sheets.ts";
    import { WAVE_COUNT } from "#lib/engine/global/consts.ts";
    import wave from "#lib/assets/images/wave.gif";
    import TitleScreen from "#lib/components/game/titleScreen.svelte";
    import { soundManager } from "#lib/engine/global/sound.svelte.ts";

    let sheets = $state<Sheets>();

    onMount(async () => {
        gameManager.load(LEVELS);
        sheets = await loadSheets();
    });

    $effect(() => {
        gameManager.game;

        if (gameManager.game) {
            gameManager.waveTiles = Array.from({ length: WAVE_COUNT }, () => ({
                top: Math.random() * 100,
                left: Math.random() * 100
            }));

            gameManager.updateTileDisplaySize();

            const resizeObserver = new ResizeObserver(gameManager.updateTileDisplaySize);
            if (gameManager.gameEl) resizeObserver.observe(gameManager.gameEl);
            window.addEventListener("resize", gameManager.updateTileDisplaySize);

            return () => {
                resizeObserver.disconnect();
                window.removeEventListener("resize", gameManager.updateTileDisplaySize);
            }
        }
    });

    let interacted = $state<boolean>(false);

    function onInteract() {
        gameManager.onInteract();
        interacted = true;
    }
</script>


<TitleScreen onclick={onInteract} {interacted} />



<main>
    {#if sheets && gameManager.loaded && interacted}
        <PlayView {sheets} />
    {/if}
    <a class="btn light editor-link" href="/editor">editor</a>
</main>


<div class="background">
	{#each gameManager.waveTiles as tile}
		<img
			class="wave-tile"
			src={wave}
			alt=""
			style={`
				top: ${tile.top}%;
				left: ${tile.left}%;
				width: ${gameManager.tileDisplaySize}px;
				height: ${gameManager.tileDisplaySize}px;`
			}
		/>
	{/each}
</div>

<style>
    main {
        position: relative;
        height: 100dvh;
    }

    .editor-link {
        position: absolute;
        right: 12px;
        bottom: 12px;
    }

    .background {
        position: absolute;
        inset: 0;
        z-index: -3;
        overflow: hidden;
        pointer-events: none;
        
    }

    .wave-tile {
        position: absolute;
        transform: translate(-50%, -50%);
        image-rendering: pixelated;
    }
</style>