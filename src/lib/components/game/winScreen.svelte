<script lang="ts">
    import { onMount } from "svelte";
    import { Spring } from "svelte/motion";

    let {
        finished,
        moves
    }: {
        finished: boolean;
        moves: number;
    } = $props();

    const ANIM_DURATION_S = 2;
    
    let shownMoves = Spring.of(() => 0, {
        stiffness: 0.005,
        damping: 0.25
    });

    function animateMoves() {

        shownMoves.target = moves;
    }

    $effect(() => {
        moves;
        if (!finished) return;

        const a = setTimeout(animateMoves, ANIM_DURATION_S  );
        
        return () => clearTimeout(a);
    });

</script>

{#if finished}
    <div class="win-screen">
        <header class="ws-header">
            You Win!
        </header>
        <div class="ws-sub">
            you played {shownMoves.current.toFixed(0)} moves!
        </div>
    </div>
{/if}

<style lang="scss">
    .win-screen {
        --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        animation: enter var(--time) var(--ease-out-expo) forwards;

        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        user-select: none;

        width: 100%; height: 100%;
    }

    .ws-header {
        font-size: clamp(1.5rem, 10vw, 5rem);
        color: #fff;
        -webkit-text-stroke: 4px var(--grass-green);
        paint-order: stroke fill;
    }

    .ws-sub {
        font-size: clamp(0.75rem, 2vw, 2.5rem);
        color: #fff;
        -webkit-text-stroke: 4px var(--grass-green);
        paint-order: stroke fill;
    }

    @keyframes enter {
        from {
            transform: translate(-50%, -100vh);
        } to {
            transform: translate(-50%, -50%);
        }
    }
</style>