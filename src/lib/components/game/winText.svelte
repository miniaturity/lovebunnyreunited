<script lang="ts">
    let {
        won
    }: {
        won: boolean
    } = $props();

    const ANIM_TIME_S = 1;
</script>

{#if won}
    <div class="win-text" style={`--time: ${ANIM_TIME_S}s`}>
        <header class="wt-header">
            Nicely Done!
        </header>
        <div class="wt-sub">
            click anywhere to continue
        </div>
    </div>
{/if}

<style lang="scss">

    .win-text {
        --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
        font-family: "Dico";
        display: flex;
        flex-direction: column;
        align-items: center;
        animation: enter var(--time) var(--ease-out-expo) forwards;

        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }

    @keyframes enter {
        from {
            transform: translate(-50%, -100vh);
        } to {
            transform: translate(-50%, -50%);
        }
    }

</style>