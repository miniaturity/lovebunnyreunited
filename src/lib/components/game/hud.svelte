<script lang="ts">
    import type { BuildTool } from "#lib/engine/global/types.ts";
    import { gameManager } from "#lib/engine/state/game-manager.svelte.ts";
    import type { Game } from "#lib/engine/state/game.svelte.ts";
    import carrot_start from "#lib/assets/images/carrot-start.png";
    import carrot_end from "#lib/assets/images/carrot-end.png";
    import { LEVELS } from "#lib/engine/level/levels.ts";


    let {
        game,
        label,
        tool,
        canAdvance,
        hasNext,
        onTool,
        onReset,
        onNext
    }: {
        game: Game;
        label: string;
        tool: BuildTool | null;
        canAdvance: boolean;
        hasNext: boolean;
        onTool: (tool: BuildTool) => void;
        onReset: () => void;
        onNext: () => void;
    } = $props();

    const tools = $derived<{ id: BuildTool; count?: number }[]>([
        { id: "bridge", count: game.materials.bridges },
        { id: "wall", count: game.materials.walls },
        { id: "break" }
    ]);
    const hasMaterials = $derived(game.level.materials.bridges + game.level.materials.walls > 0);
    const locked = $derived(game.busy || game.status !== "playing");

    const title = "bunniesin.love: reunited";
</script>

<header class="title-carrot">
    <div class="title">
        {#each title as char, i}
            <span 
                class="tchar"
                style={`
                    --index: ${i};
                    --col: #fff;
                    --col2: var(--l-carrot);
                `}
            >
                {char}
            </span>
        {/each}
    </div>

    {#if gameManager.game}
        {@const i_level = gameManager.level}
        {@const level = LEVELS[i_level]}
        {@const title = level.title}
        <div class="subtitle">
            <div class="level">
                <div class="carrot-start">
                    <img alt="" src={carrot_start}/>
                </div>

                <div class="level-text">
                    {#each title as char, i}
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
                    class="btn"
                    class:active={tool === t.id}
                    disabled={locked || t.count === 0}
                    onclick={() => onTool(t.id)}
                >
                    {t.id}{t.count !== undefined ? ` ×${t.count}` : ""}
                </button>
            {/each}
        </div>
    {/if}

    <div class="actions">
        <button class="btn danger" onclick={onReset}>reset</button>
        {#if canAdvance}
            <button class="btn active" onclick={onNext}>next level</button>
        {/if}
    </div>
</header>

{#if game.status === "won"}
    <div class="win">{hasNext ? "reunited!" : "reunited! that was the last level."}</div>
{/if}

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

    .title {
        color: #fff;
        font-size: clamp(2rem, 4vw, 3rem);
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

    .win {
        position: absolute;
        top: 72px;
        left: 50%;
        transform: translateX(-50%);
        padding: 6px 14px;
        font-size: 1.4rem;
        color: #fff;
        background: var(--carrot-orange);
        box-shadow: 2px 2px #000;
        pointer-events: none;
    }

    .tchar {
        display: inline-block;
        animation: letterfloat_title 3s ease-in-out infinite;
        animation-delay: calc(0.2s * var(--index));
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