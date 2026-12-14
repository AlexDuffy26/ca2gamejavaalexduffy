import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

class Collectible extends GameObject {
  constructor(x, y, width, height, color = "gold", img = null) {
    super(x, y);
    this.addComponent(new Renderer(color, width, height, img));
    this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
    this.tag = "collectible";
    this.value = 1;
  }

  update(deltaTime) {
    super.update(deltaTime);
  }
}

export default Collectible;


