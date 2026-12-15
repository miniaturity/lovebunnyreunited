import type { Position } from "../global/types";
import { AnimatedTile } from "./animated_tile";

export abstract class StateTile extends AnimatedTile {
    public stateSprites: Record<string, Position[]> = {};

    constructor(
        private _currentState: string,
        ...p: ConstructorParameters<typeof AnimatedTile>
    ) {
        super(...p);
    }

    get currentState() { return this._currentState; }
    set currentState(s: keyof typeof this.stateSprites) {
        this._currentState = s;
        this.defaultSprite = this.stateSprites[s] ?? this.defaultSprite;
    }
}