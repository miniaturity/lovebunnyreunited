import type { Position } from "../global/types";
import type { Game } from "../state/game.svelte";
import { AnimatedTile } from "./animated_tile";
import { RuleTile } from "./rule_tile";
import { StaticTile } from "./static_tile";

export class Water extends RuleTile {
    constructor() { 
        super(0, "water"); 
        this.isPassable = false;
        this.defaultSprite = [{ x: 2, y: 0 }];

        // Rules are ordered most-specific -> least-specific: the first match wins.
        // Corners must come before edges, otherwise a corner tile would match an
        // edge rule first. Pattern indices are [N, NE, E, SE, S, SW, W, NW] where
        // 1 = neighbour is water (same tile), 0 = neighbour is NOT water (land /
        // out-of-bounds), null = don't care.
        this.rules = [
            {
                // solid: completely surrounded by ground,
                pattern: [0, null, 0, null, 0, null, 0, null],
                sprite: [
                    { x: 5, y: 2 },
                    { x: 6, y: 2 } 
                ]
            },
            {
                // solid: completely surrounded by water -> deep water.
                pattern: [1, 1, 1, 1, 1, 1, 1, 1],
                sprite: [{ x: 2, y: 0 }]
            },
            {
                // outer corner: surrounded (wall N)
                pattern: [0, null, 0, null, 1, 0, 1, null],
                sprite: [
                    { x: 12, y: 1 },
                    { x: 13, y: 1 },
                ],
                mirrorX: true
            },
            {
                // outer corner: land on two adjacent cardinal sides with the
                // opposite sides open water.
                pattern: [0, null, 0, null, 1, null, 1, null],
                sprite: [
                    { x: 14, y: 0 },
                    { x: 15, y: 0 }
                ],
                mirrorX: true
            },
            {
                // outer corner: surrounded (wall non-N)
                pattern: [1, 0, 1, null, 0, null, 0],
                sprite: [
                    { x: 18, y: 1 },
                    { x: 19, y: 1 }
                ],
                mirrorX: true,
            },
            {
                // outer corner: non-north
                pattern: [1, null, 1, null, 0, null, 0],
                sprite: [
                    { x: 16, y: 0 },
                    { x: 17, y: 0 },
                ],
                mirrorX: true
            },
            {
                // inner corner x4
                pattern: [1, 0, 1, 0, 1, 0, 1, 0],
                sprite: [
                    { x: 4, y: 1 },
                    { x: 5, y: 1 }
                ],
                rotations: true
            },
            {
                // inner corner x3
                pattern: [1, 1, 1, 0, 1, 0, 1, 0],
                sprite: [
                    { x: 2, y: 1 },
                    { x: 3, y: 1 }
                ],
                rotations: true,
                initRotation: 180
            },
            {
                // inner corner x2 + wall (north)
                pattern: [0, null, 1, 0, 1, 0, 1, null],
                sprite: [
                    { x: 10, y: 1 },
                    { x: 11, y: 1 },
                ],
                mirrorX: true
            },
            {
                // inner corner x2 + wall (non-north)
                pattern: [1, 0, 1, null, 0, null, 1, 0],
                sprite: [
                    { x: 8, y: 1 },
                    { x: 9, y: 1 }
                ],
                rotations: true
            },
            {
                // inner corner x2
                pattern: [1, 0, 1, null, null, null, 1, 0],
                sprite: [
                    { x: 0, y: 1 },
                    { x: 1, y: 1 }
                ],
                rotations: true
            },
            {
                // inner corner + wall (north)
                pattern: [0, null, 1, 0, 1, null, 1, null],
                sprite: [
                    { x: 2, y: 2 },
                    { x: 3, y: 2 }
                ],
                mirrorX: true
            },
            {
                // inner corner + wall (horizontal weird)
                pattern: [1, null, 0, null, 1, 0, 1, 1],
                sprite: [
                    { x: 7, y: 2 },
                    { x: 8, y: 2 }
                ],
                initRotation: 90,
                rotations: true
            },
            {
                // inner corner + wall (non-north)
                pattern: [1, 0, 1, null, 0, null, 1, null],
                sprite: [
                    { x: 0, y: 2 },
                    { x: 1, y: 2 }
                ],
                mirrorX: true,
                rotations: true
            },
            
            {
                // inner corner (concave)
                pattern: [1, 0, 1, null, null, null, null, null],
                sprite: [
                    { x: 10, y: 0 },
                    { x: 11, y: 0 }
                ],
                rotations: true,
            },
            {
                // corridor shoreline: land n/s, water w/e
                pattern: [0, null, 1, null, 0, null, 1, null],
                sprite: [
                    { x: 16, y: 1 },
                    { x: 17, y: 1 }
                ],
                mirrorX: true
            },
            {
                // corridor shoreline: land w/e, water n and s
                pattern: [1, null, 0, null, 1, null, 0, null],
                sprite: [
                    { x: 12, y: 0 },
                    { x: 13, y: 0 }
                ],
                rotations: true,
            },
            {
                // corridor end shoreline (land n),
                pattern: [0, null, 0, null, 1, null, 0, null],
                sprite: [
                    { x: 18, y: 0 },
                    { x: 19, y: 0 }
                ],
                mirrorX: true
            },
            {
                // corridor end shoreline (horizontal, land n)
                pattern: [0, null, 1, null, 0, null, 0, null],
                sprite: [
                    { x: 14, y: 1 },
                    { x: 15, y: 1 }
                ],
                mirrorX: true
            },
            {
                // corridor end shoreline (land w/e/s),
                pattern: [0, null, 0, null, 1, null, 0, null],
                sprite: [
                    { x: 6, y: 1 },
                    { x: 7, y: 1 }
                ],
                rotations: true,
                initRotation: 270
            },
            {
                // vertical shoreline: land to the north, open water to the south.
                // rotations produce the south-facing (bottom) shoreline as well.
                // As above, requiring the opposite side to be water prevents the
                // outer map border from converting into a shoreline.
                pattern: [0, null, null, null, 1, null, null, null],
                sprite: [
                    { x: 0, y: 0 },
                    { x: 1, y: 0 }
                ],
            },
            {
                // horizontal shoreline: land to the east, open water to the west.
                // mirrorX flips it to also draw the west-facing (left) shoreline.
                // Requiring the opposite side to be water keeps the map border
                // (where out-of-bounds counts as land) from becoming a beach.
                pattern: [null, null, 0, null, null, null, 1, null],
                sprite: [
                    { x: 8, y: 0 },
                    { x: 9, y: 0 }
                ],
                rotations: true,
            },
        ]
    }
}

export class StaticWater extends StaticTile {
    constructor() {
        super({ x: 2, y: 0 }, 0, "water");
        this.isPassable = false;
    }
}

export class Ground extends StaticTile {
    constructor(id: number, loc?: Position) { 
        super(loc || { x: 3, y: 0 }, id, "ground");
    }
}

export class GroundGrass extends AnimatedTile {
    constructor(id: number) {
        super(id, "ground-grass");

        this.defaultSprite = [
            { x: 5, y: 0 },
            { x: 6, y: 0 }
        ];
    }

    public getSprite(_game: Game, _x: number, _y: number, timestamp: number): Position {
        return this.getAnimatedFrame(this.defaultSprite, timestamp, this.defaultFrameDuration);
    }
}

export class Wall extends StaticTile {
    constructor(id: number, loc?: Position) {
        super(loc || { x: 4, y: 0 }, id, "wall");
        this.isPassable = false; 
    }
}