export type MoveName = "u" | "d" | "l" | "r"
export type Move = -1 | 0 | 1

export type GameStatus = "playing" | "won" | "menu"

export type HoverIndicatorType = "normal" | "bad" | "build" | "hovering_build"
export type EntityType = "bunny_a" | "bunny_b" | "carrot" | "bees" | "bird"
export type BunnyId = "bunny_a" | "bunny_b"
export type FearType = "bees" | "bird"
export type BuildTool = "bridge" | "wall" | "break"

export type Direction = "left" | "right"
export type Position = { x: number, y: number }

/**
 *  @param 1 - Matched tile must **match** current tile.
 * @param 0 - Matched tile must **not** match current tile.
 * @param null - Matched tile can be **any** tile.
 * @param string - Matched tile must be of id **string** 
 */
export type Match = 
    | 1 
    | 0 
    | null 
    | string;

export type Rotation = 0 | 90 | 180 | 270;

export interface ITileRule {
    /**
     * The match pattern for this tile rule to be true,
     * strictly in the following order:
     * 
     * **[N, NE, E, SE, S, SW, W, NW]**
     */
    pattern: Match[];
    sprite: Position[];
    frameDuration?: number;
    rotations?: boolean;
    mirrorX? :boolean;
    initRotation?: Rotation;
}

export interface SpriteResult {
    x: number;
    y: number;
    rotation: Rotation;
    flipX: boolean;
}

export interface Materials {
    bridges: number;
    walls: number;
}

export interface FearPlacement {
    type: FearType;
    pos: Position;
}

export interface LevelData {
    title: string;
    board: number[][];
    a: Position;
    b: Position;
    carrots: Position[];
    fears: FearPlacement[];
    materials: Materials;
    dialogue?: DialogueTree;
}

export type DialogueEntry = "start";
export type DialogueTree = Record<string, DialogueNode>;
export interface DialogueNode {
    id: string | DialogueEntry;
    text: string;
    next?: string;
}