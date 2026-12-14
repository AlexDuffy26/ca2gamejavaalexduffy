import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import { Images } from "../engine/resources.js";

class CheckPoint extends GameObject {
    constructor(x, y, width, height, color = "gold") {
        super(x, y);
        this.addComponent(new Renderer(color, width, height, Images.checkpoint));
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.tag = "checkpoint";
    }
}

export default CheckPoint;
