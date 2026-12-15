import { Entity } from "../entity/entity";
import { Tile } from "../tile/tile";

export class Game {
    public board = $state<Tile[][]>([]);
    public bunny_a = $state<Entity>({
        id: "bunny_a",
        pos: { x: 1, y: 1 },
        facing: "right",
        alive: true,
        isEffector: false,
    });
    public bunny_b = $state<Entity>({
        id: "bunny_b",
        pos: { x: 1, y: 1 },
        facing: "right",
        alive: true,
        isEffector: false,
    });
}