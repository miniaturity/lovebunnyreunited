import { NEIGHBOR_OFFSETS } from "../global/consts";
import { flipX, rotate90 } from "../global/helpers";
import type { ITileRule, Match, Position, Rotation, SpriteResult } from "../global/types";
import type { Game } from "../state/game.svelte";
import { AnimatedTile } from "./animated_tile";
import type { Tile } from "./tile";

export abstract class RuleTile extends AnimatedTile {
    protected rules: ITileRule[] = [];

    public getSprite(game: Game, x: number, y: number, timestamp: number): SpriteResult {
        const neighbors = this.getNeighbors(game, x, y);

        for (const rule of this.rules) {
            const permutations = this.getPermutations(rule);

            for (const perm of permutations) {
                if (this.checkMatch(perm.pattern, neighbors)) {
                    // calculate which frame in the animation sequence to display
                    const coord = this.getAnimatedFrame(rule.sprite, timestamp, rule.frameDuration ?? this.defaultFrameDuration);

                    return {
                        x: coord.x,
                        y: coord.y,
                        rotation: ((perm.angle) - (rule?.initRotation || 0)) as Rotation,
                        flipX: perm.flipped
                    };
                }
            }
        }

        const defaultCoord = this.getAnimatedFrame(this.defaultSprite, timestamp, this.defaultFrameDuration);
        return { x: defaultCoord.x, y: defaultCoord.y, rotation: 0, flipX: false };
    }

    private getPermutations(rule: ITileRule) {
        const results: { pattern: Match[]; angle: number; flipped: boolean }[] = [];

        let currentPattern = rule.pattern;
        let currentAngle = 0;

        const maxRotations = rule.rotations ? 4 : 1;

        for (let r = 0; r < maxRotations; r++) {
            results.push({ pattern: currentPattern, angle: currentAngle, flipped: true })
        
            if (rule.mirrorX) {
                results.push({ pattern: flipX(currentPattern), angle: currentAngle, flipped: true });
            }

            currentPattern = rotate90(currentPattern);
            currentAngle = (currentAngle + 90) % 360;
        }

        return results;
    }

    private checkMatch(pattern: Match[], neighbors: (Tile | null)[]) {
        for (let i = 0; i < 8; i++) {
            const requirement = pattern[i];
            if (requirement === null) continue;

            const neighborTile = neighbors[i];
            const isMatch = neighborTile !== null && neighborTile.name === this.name;

            if (requirement === 1 && !isMatch) return false;
            if (requirement === 0 && isMatch) return false;
        }

        return true;
    }

    private getNeighbors(game: Game, x: number, y: number) {
        return NEIGHBOR_OFFSETS.map(off => {
            const nx = x + off.x;
            const ny = y + off.y;
            if (ny < 0 || ny >= game.board.length || nx < 0 || nx >= game.board[0].length) {
                return null;
            }
            return game.board[ny][nx];
        });
    }
}