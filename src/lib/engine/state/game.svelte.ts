import { BunnyEntity, Entity } from "../entity/entity";
import { Tile } from "../tile/tile";

export class Game {
    public board = $state<Tile[][]>([]);
    public bunny_a = $state<Entity>(new BunnyEntity(
        "bees",
        "bunny_a",
        { x: 1, y: 1 },
        "right",
        true,
        false,
    ));
    public bunny_b = $state<Entity>(new BunnyEntity(
        "bird",
        "bunny_b",
        { x: 1, y: 1 },
        "right",
        true,
        false,
    ));
}