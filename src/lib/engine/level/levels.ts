import type { LevelData } from "../global/types";

export const LEVELS: LevelData[] = [
    {
        title: "first carrot",
        board: [
            [1, 1, 1, 2, 1],
            [1, 4, 1, 1, 2],
            [1, 1, 1, 1, 1],
            [2, 1, 1, 4, 1],
            [1, 1, 2, 1, 1]
        ],
        a: { x: 0, y: 0 },
        b: { x: 4, y: 4 },
        carrots: [{ x: 2, y: 2 }],
        fears: [],
        materials: { bridges: 0, walls: 0 },
        dialogue: "HIHIHIHHHIIHIHIHIH"
    },
    {
        title: "river",
        board: [
            [1, 2, 1, 0, 1, 1, 1],
            [1, 1, 1, 0, 1, 4, 1],
            [1, 1, 1, 0, 2, 1, 1],
            [4, 1, 1, 0, 1, 1, 1],
            [1, 1, 2, 0, 1, 1, 1]
        ],
        a: { x: 0, y: 2 },
        b: { x: 6, y: 2 },
        carrots: [{ x: 1, y: 0 }],
        fears: [],
        materials: { bridges: 1, walls: 0 }
    },
    {
        title: "shy bunnies",
        board: [
            [3, 3, 1, 1, 2, 1, 1],
            [1, 1, 1, 1, 1, 1, 4],
            [1, 2, 1, 1, 1, 1, 1],
            [1, 1, 1, 3, 1, 1, 3],
            [3, 1, 4, 1, 1, 2, 1]
        ],
        a: { x: 3, y: 1 },
        b: { x: 5, y: 3 },
        carrots: [{ x: 0, y: 3 }],
        fears: [
            { type: "bird", pos: { x: 0, y: 2 } }
        ],
        materials: { bridges: 0, walls: 1 }
    },
    {
        title: "the long way",
        board: [
            [1, 5, 1, 0, 1, 1, 3],
            [1, 1, 1, 0, 1, 2, 1],
            [1, 4, 1, 0, 1, 5, 1],
            [1, 1, 1, 5, 1, 1, 1],
            [1, 1, 2, 0, 1, 4, 1],
            [1, 1, 1, 0, 1, 1, 1]
        ],
        a: { x: 5, y: 1 },
        b: { x: 5, y: 3 },
        carrots: [{ x: 1, y: 4 }],
        fears: [
            { type: "bees", pos: { x: 1, y: 5 } },
            { type: "bird", pos: { x: 6, y: 1 } }
        ],
        materials: { bridges: 1, walls: 1 }
    }
];