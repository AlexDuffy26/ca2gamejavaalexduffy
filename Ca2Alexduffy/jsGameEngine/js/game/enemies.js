import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import { Images } from "../engine/resources.js";
import Player from "./player.js";

class Enemy extends GameObject {
    constructor(x, y) {
        super(x, y);
        this.addComponent(new Renderer('red', 50, 50, Images.enemy));
        this.addComponent(new Physics({ x: 50, y: 0 }, { x: 0, y: 0 }));
        this.movementDistance = 0;
        this.movementLimit = 100;
        this.movingRight = true;
    }

    update(deltaTime) {
        if (deltaTime > 0.05) deltaTime = 0.05;
        const physics = this.getComponent(Physics);

        if (this.movingRight) {
            if (this.movementDistance < this.movementLimit) {
                physics.velocity.x = 50;
                this.movementDistance += Math.abs(physics.velocity.x) * deltaTime;
            } else {
                this.movingRight = false;
                this.movementDistance = 0;
            }
        } else {
            if (this.movementDistance < this.movementLimit) {
                physics.velocity.x = -50;
                this.movementDistance += Math.abs(physics.velocity.x) * deltaTime;
            } else {
                this.movingRight = true;
                this.movementDistance = 0;
            }
        }

        super.update(deltaTime);

        const player = this.game.gameObjects.find((obj) => obj instanceof Player);
        if (player && physics.isColliding(player.getComponent(Physics))) {
            player.collidedWithEnemy();
        }

        const platforms = this.game.gameObjects.filter((obj) => obj.tag == "platform");
        for (const platform of platforms) {
            if (physics.isColliding(platform.getComponent(Physics))) {
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = platform.y - this.getComponent(Renderer).height;
            }
        }
    }
}

export default Enemy;
