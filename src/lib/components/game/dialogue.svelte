<script lang="ts">
    import dialogue_bunny from "#lib/assets/images/dialogue_bunny.gif";

    let {
        dialogue
    }: {
        dialogue?: string;
    } = $props();
</script>

{#if dialogue}
    <div class="dialogue-bunny">
        {#key dialogue}
            <div class="bubble">{dialogue}</div>
        {/key}
        <img class="bunny" alt="" src={dialogue_bunny} />
    </div>
{/if}

<style lang="scss">
    .dialogue-bunny {
        position: absolute;
        right: 24px;
        bottom: 50%;
        transform: translateY(50%);
        z-index: 2;

        display: flex;
        flex-direction: column;
        align-items: center;
        max-width: min(320px, 60vw);

        pointer-events: none;
        user-select: none;
    }

    .bubble {
        position: relative;
        margin: 0 0 14px 16px;
        padding: 8px 12px;

        font-size: clamp(0.9rem, 1.4vw, 1.2rem);
        line-height: 1.3;
        color: #000;
        background-color: #fff;
        
        animation: pop 0.25s steps(4) both;

        &::after {
            content: "";
            position: absolute;
            left: calc(50% - 5px);
            bottom: -10px;

            transform: translateX(-50%);
            width: 0;
            height: 0;
            border-left: 8px solid transparent;
            border-right: 8px solid transparent;
            border-top: 10px solid #fff;
        }
    }

    .bunny {
        width: clamp(64px, 10vw, 112px);
        height: auto;
        image-rendering: pixelated;
    }

    @keyframes pop {
        from {
            transform: scale(0.6);
            opacity: 0;
        } to {
            transform: scale(1);
            opacity: 1;
        }
    }

    @media screen and (max-width: 767px) {
        .dialogue-bunny {
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
        }
    }
</style>