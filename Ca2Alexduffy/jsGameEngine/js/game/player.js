import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import Physics from "../engine/physics.js";
import { Images, AudioFiles } from "../engine/resources.js";
// import Projectile from "../engine/projectile.js";

class Player extends GameObject {
    constructor(x, y) {
        super(x, y);
        this.addComponent(new Renderer("blue", 35, 50, Images.player));//player hitbox
        this.addComponent(new Input());
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }));
        this.direction = 1;
        this.isOnPlatform = false;
        this.isJumping = false;
        this.jumpForce = 300;
        this.jumpTime = 1.0;
        this.jumpTimer = 0;
        this.lives = 3;
        this.score = 0;
        this.isInvulnerable = false;
        this.tag = "player";
        this.lastCheckpoint = { x: x, y: y };
        // this.fireCooldown = 0.5;
        // this.fireCount = 0;
        //speed item consturcutor multiplier
        this.speedMultiplier = 1;

    }

    update(deltaTime) {
        // this.fireCount -= deltaTime;
        let input = this.getComponent(Input);
        let physics = this.getComponent(Physics);
        let render = this.getComponent(Renderer);

        // if (input.isKeyDown("Enter") && this.fireCount <= 0) {
        //     this.fire();
        // }
       
       
    //speed*physics for movement
    //inputs for moving
    if (input.isKeyDown("ArrowLeft")) {
    physics.velocity.x = -100 * this.speedMultiplier;
    this.direction = -1;
    } 
    else if (input.isKeyDown("ArrowRight")) 
    {
    physics.velocity.x = 100 * this.speedMultiplier;
    this.direction = 1;
    } 
    else 
    {
    physics.velocity.x = 0;
    }
        if (input.isKeyDown("ArrowUp") && this.isOnPlatform) {
            this.startJump();
        }

        if (this.isJumping) {
            this.updateJump(deltaTime);
        }

        this.isOnPlatform = false;
        let platforms = this.game.gameObjects.filter((obj) => obj.tag == "platform");
        for (const platform of platforms) {
            if (physics.isColliding(platform.getComponent(Physics))) {
                if (!this.isJumping && physics.velocity.y >= 0) {
                    physics.velocity.y = 0;
                    // physics.acceleration.y = 0;
                    this.y = platform.y - render.height;
                    this.isOnPlatform = true;
                }
            }
        }

        if (this.y > this.game.canvas.height) {
            this.lives--;
            if (this.lives <= 0) {
                this.lives = 3;
                this.score = 0;
                this.lastCheckpoint = { x: 50, y: this.game.canvas.height - 100 };
            }
            this.resetPlayerState();
        }

        this.checkCheckpoints();
        this.checkCollectibles();
        this.checkSpeedItems();
        super.update(deltaTime);
    }

    startJump() {
        AudioFiles.jump.play();
        if (this.isOnPlatform) {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
        }
    }

    updateJump(deltaTime) {
        this.jumpTimer -= deltaTime;
        if (this.jumpTimer <= 0 || this.getComponent(Physics).velocity.y > 0) {
            this.isJumping = false;
        }
    }

    resetPlayerState() {
        this.x = this.lastCheckpoint.x;
        this.y = this.lastCheckpoint.y;
        this.getComponent(Physics).velocity = { x: 0, y: 0 };
        this.direction = 1;
        this.isOnPlatform = false;
        this.isJumping = false;
        this.jumpTimer = 0;
    }

    collidedWithEnemy() {
        if (!this.isInvulnerable) {
            this.lives--;
            if (this.lives <= 0) {
                this.lives = 3;
                this.score = 0;
                this.lastCheckpoint = { x: 50, y: this.game.canvas.height - 100 };
            }
            this.resetPlayerState();
            this.isInvulnerable = true;
            setTimeout(() => {
                this.isInvulnerable = false;
            }, 2000);
        }
    }

       checkCollectibles() {
        const physics = this.getComponent(Physics);
        let collectibles = this.game.gameObjects.filter((obj) => obj.tag == "collectible");
        for (const c of collectibles) {
            if (physics.isColliding(c.getComponent(Physics))) {
                this.score += c.value;
                AudioFiles.collect.play();
                this.game.removeGameObject(c);
            }
        }
    }


    checkCheckpoints() {
        const physics = this.getComponent(Physics);
        const cps = this.game.gameObjects.filter((obj) => obj.tag == "checkpoint");
        for (const checkpoint of cps) {
            if (physics.isColliding(checkpoint.getComponent(Physics))) {
                this.lastCheckpoint = { x: checkpoint.x, y: checkpoint.y };
            }
        }
    }


    checkSpeedItems() {
        const physics = this.getComponent(Physics);
        let speedItems = this.game.gameObjects.filter((obj) => obj.tag == "speed");//looks for speed tag
        for (const item of speedItems) {
            if (physics.isColliding(item.getComponent(Physics))) { //applies powerup for player
                this.applyPowerUp("speed");
                this.game.removeGameObject(item); 
            }
        }
    }

    applyPowerUp(type) {
        if (type === "speed") { // applies for 3 seconds
        this.speedMultiplier = 2;
        setTimeout(() => {
            this.speedMultiplier = 1;
        }, 3000);
    }


    }

    // fire() {
    //     let rend = this.getComponent(Renderer);
    //     let x = this.x + rend.width / 2;
    //     let y = this.y + rend.height / 2;
    //     let p = new Projectile(x, y, this.direction, 25, 10, Images.projectile);
    //     this.game.addGameObject(p);
    //     this.fireCount = this.fireCooldown;
    // }
}

export default Player;
