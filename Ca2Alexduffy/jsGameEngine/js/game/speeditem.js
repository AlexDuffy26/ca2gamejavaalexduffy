import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

//structure is similar to collecitble
class SpeedItem extends GameObject {
    constructor(x, y, width, height, color = "cyan", img = null) {
        super(x, y);
        this.addComponent(new Renderer(color, width, height, img));
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.tag = "speed";
    }
}

export default SpeedItem;
