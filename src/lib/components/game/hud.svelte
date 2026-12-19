<script lang="ts">
    import type { BuildTool, Position } from "#lib/engine/global/types.ts";
    import { gameManager } from "#lib/engine/state/game-manager.svelte.ts";
    import type { Game } from "#lib/engine/state/game.svelte.ts";
    import carrot_start from "#lib/assets/images/carrot-start.png";
    import carrot_end from "#lib/assets/images/carrot-end.png";
    import WinText from "./winText.svelte";
    import WinScreen from "./winScreen.svelte";
    import { TILE_SIZE } from "#lib/engine/global/consts.ts";
    

    let {
        game,
        label,
        tool,
        onTool,
        onReset,
        onNext,
        spriteSheet,
        indicatorSheet
    }: {
        game: Game;
        label: string;
        tool: BuildTool | null;
        onTool: (tool: BuildTool) => void;
        onReset: () => void;
        onNext: () => void;
        spriteSheet: HTMLImageElement;
        indicatorSheet: HTMLImageElement;
    } = $props();

    const tools = $derived<{ id: BuildTool; count?: number }[]>([
        { id: "bridge", count: game.materials.bridges },
        { id: "wall", count: game.materials.walls },
        { id: "break" }
    ]);

    const tool_sprites: Record<BuildTool, Position> = {
        "break": { x: 0, y: 2 },
        "bridge": { x: 0, y: 5 },
        "wall": { x: 2, y: 3 }
    }

    const hasMaterials = $derived(game.level.materials.bridges + game.level.materials.walls > 0);
    const locked = $derived(game.busy || game.status !== "playing");

    const ICON_SCALE = 2;

    function iconStyle(img: HTMLImageElement, sprite: Position) {
        const cell = TILE_SIZE * ICON_SCALE;
        return `
            background-image: url(${img.src});
            background-position: -${sprite.x * cell}px -${sprite.y * cell}px;
            background-size: ${img.naturalWidth * ICON_SCALE}px ${img.naturalHeight * ICON_SCALE}px;
            width: ${cell}px; height: ${cell}px;
        `;
    }
</script>

<WinText won={gameManager.canAdvance} next={onNext}/>
<WinScreen finished={!gameManager.canAdvance && gameManager.game?.status === "won"} moves={gameManager.total_moves}/>


<header class="title-carrot">

    {#if gameManager.game}
      
        <div class="subtitle">
            <div class="level">
                <div class="carrot-start">
                    <img alt="" src={carrot_start}/>
                </div>

                <div class="level-text">
                    {#each label as char, i}
                        <span 
                            class="char"
                            style={`--index: ${i}`}
                        >
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    {/each}
                </div>

                <div class="carrot-end">
                    <img alt="" src={carrot_end}/>
                </div>
            </div>
        </div>
    {/if}
</header>

<header class="hud">

    {#if hasMaterials}
        <div class="tools">
            {#each tools as t (t.id)}
                <button
                    class="tool btn"
                    class:active={tool === t.id}
                    disabled={locked || t.count === 0}
                    onclick={() => onTool(t.id)}
                >
                    <div class="icon" style={iconStyle(spriteSheet, tool_sprites[t.id])}>

                    </div>
                    <div>
                        {t.id}{t.count !== undefined ? ` ×${t.count}` : ""}
                    </div>
                </button>
            {/each}
        </div>
    {/if}

    <div class="actions">
        <button class="btn danger" onclick={onReset}>reset</button>
    </div>
</header>

<style lang="scss">
    .title-carrot {
        position: absolute;
        top: 2.5%;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        font-family: "Halogen";
    }

    .carrot-start, .carrot-end {
        width: 100%; height: 100%;
    }

    .subtitle {
        display: flex;
        flex-direction: row;
        font-size: clamp(1rem, 2vw, 1.2rem);
        color: #fff;

        position: relative;
        image-rendering: pixelated;

        & .level {
            display: flex;
            position: relative;
            flex-direction: row;
            align-items: center;
            justify-content: center;
            padding: 12px;
            
            & img {
                height: 100%;
                width: auto;
            }

            & .level-text {
                width: fit-content;
                white-space: nowrap;
                background-color: var(--carrot-orange);
                padding: 8px;
                text-align: center;
                line-height: 1.5;

                & span {
                    transition: opacity 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
                }
            }
        }
    }

    .hud {
        width: 100%; height: 100%;
        position: absolute;
        top: 0; left: 0;
        pointer-events: none;
    }


    .tools, .actions {
        display: flex;
        gap: 8px;
    }

    .btn {
        cursor: pointer;
        font-size: 1.25rem;
    }

    .tools {
        position: absolute;
        left: 1.5%;
        top: 50%;
        transform: translateY(-50%);

        display: flex;
        flex-direction: column;
    }

    .tool {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: .5rem;
        padding: .5rem;
    }


    @keyframes letterfloat_title {
        0% {
            color: var(--col);
            transform: translateY(0px);
        } 50% {
            color: var(--col2);
            transform: translateY(2px);
        } 100% {
            color: var(--col);
            transform: translateY(0px);
        }
    }

    @keyframes letterfloat {
        0% {
            transform: translateY(0px);
        } 50% {
            transform: translateY(2px);
        } 100% {
            transform: translateY(0px);
        }
    }
</style>