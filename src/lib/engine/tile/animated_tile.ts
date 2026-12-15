import type { Position } from "../global/types";
import { Tile } from "./tile";

export abstract class AnimatedTile extends Tile {
    public defaultSprite: Position[] = [{ x: 0, y: 0 }];
    public defaultFrameDuration = 800;

    protected getAnimatedFrame(
        sprite: Position[],
        timestamp: number,
        duration: number
    ): Position {
        if (sprite.length === 1) {
            return sprite[0];
        }

        const frameIndex = Math.floor(timestamp / duration) % sprite.length;
        return sprite[frameIndex];
    }
}