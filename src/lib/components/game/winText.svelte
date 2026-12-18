<script lang="ts">
    let {
        won,
        next,
    }: {
        won: boolean;
        next: () => void;
    } = $props();

    const ANIM_TIME_S = 2;
</script>

{#if won}
    <button class="win-text" style={`--time: ${ANIM_TIME_S}s`} onclick={next}>
        <header class="wt-header">
            Reunited!
        </header>
        <div class="wt-sub">
            click anywhere to continue
        </div>
    </button>
{/if}

<style lang="scss">

    .win-text {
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

        border: none;
        background: transparent;
        outline: none;
        cursor: pointer;
    }

    .wt-header {
        font-size: clamp(1.5rem, 10vw, 5rem);
        color: #fff;
        -webkit-text-stroke: 4px var(--grass-green);
        paint-order: stroke fill;
    }

    .wt-sub {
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