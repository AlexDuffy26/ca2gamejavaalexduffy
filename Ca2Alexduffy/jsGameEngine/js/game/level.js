import Game from "../engine/game.js";
import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Player from "./player.js";
import Confiner from "../engine/confiner.js";
import Platform from "./platform.js";
import { Images, AudioFiles } from "../engine/resources.js";
import Collectible from "./collectibles.js";
import Enemy from "./enemies.js";
import PlayerUI from "./playerui.js";
import CheckPoint from "./checkpoint.js";
import Button from "./button.js";
import SpeedItem from "./speedItem.js";

class Level extends Game {
    constructor(canvasName) {
        super(canvasName);
        const bottom = this.canvas.height;

        // Create the visual goal flag at the end of the level
        const goal = new GameObject(4420, bottom - 120);
        goal.addComponent(new Renderer("limegreen", 40, 80, Images.goal));
        this.addGameObject(goal);

        //starting area
        this.player = new Player(50, bottom - 100, Images.player);

        //camera to follow the player
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, bottom, 4500, bottom);
        
        // Start playing background music when the level loads
        AudioFiles.bgm.play();

        //all level platforms
        let platforms = [
            new Platform(0, bottom - 30, 450, 30, "#2e7d32", Images.tile),
            new Platform(530, bottom - 70, 160, 20, "#388e3c", Images.tile),
            new Platform(770, bottom - 120, 160, 20, "#388e3c", Images.tile),
            new Platform(1020, bottom - 60, 420, 60, "#2e7d32", Images.tile),
            new Platform(1520, bottom - 130, 180, 20, "#43a047", Images.tile),
            new Platform(1780, bottom - 190, 200, 20, "#43a047", Images.tile),
            new Platform(1650, bottom - 30, 350, 30, "#2e7d32", Images.tile),
            new Platform(2100, bottom - 80, 180, 20, "#388e3c", Images.tile),
            new Platform(2360, bottom - 130, 180, 20, "#388e3c", Images.tile),
            new Platform(2620, bottom - 40, 420, 40, "#1b5e20", Images.tile),
            new Platform(3120, bottom - 90, 180, 20, "#388e3c", Images.tile),
            new Platform(3380, bottom - 150, 200, 20, "#43a047", Images.tile),
            new Platform(3660, bottom - 60, 420, 60, "#2e7d32", Images.tile),
            new Platform(4140, bottom - 40, 360, 40, "#1b5e20", Images.tile),
        ];

        for (const p of platforms) {
            this.addGameObject(p);
        }

       
        this.addGameObject(this.player);

        // speed items
        let speedItems = [
            new SpeedItem(400, bottom - 70, 30, 30, "cyan", Images.shoe),
            new SpeedItem(1400, bottom - 100, 30, 30, "cyan", Images.shoe),
            new SpeedItem(2680, bottom - 80, 30, 30, "cyan", Images.shoe),
            new SpeedItem(3700, bottom - 100, 30, 30, "cyan", Images.shoe),
        ];

        for (const s of speedItems) {
            this.addGameObject(s);
        }

        // rings aka stars
        let collectibles = [
            new Collectible(150, bottom - 70, 30, 30, "yellow", Images.collectible),
            new Collectible(600, bottom - 110, 30, 30, "yellow", Images.collectible),
            new Collectible(840, bottom - 160, 30, 30, "yellow", Images.collectible),
            new Collectible(1120, bottom - 100, 30, 30, "yellow", Images.collectible),
            new Collectible(1230, bottom - 100, 30, 30, "yellow", Images.collectible),
            new Collectible(1340, bottom - 100, 30, 30, "yellow", Images.collectible),
            new Collectible(1600, bottom - 170, 30, 30, "yellow", Images.collectible),
            new Collectible(1860, bottom - 230, 30, 30, "yellow", Images.collectible),
            new Collectible(1800, bottom - 70, 30, 30, "yellow", Images.collectible),
            new Collectible(2180, bottom - 120, 30, 30, "yellow", Images.collectible),
            new Collectible(2440, bottom - 170, 30, 30, "yellow", Images.collectible),
            new Collectible(2780, bottom - 80, 30, 30, "yellow", Images.collectible),
            new Collectible(2920, bottom - 80, 30, 30, "yellow", Images.collectible),
            new Collectible(3200, bottom - 130, 30, 30, "yellow", Images.collectible),
            new Collectible(3460, bottom - 190, 30, 30, "yellow", Images.collectible),
            new Collectible(3800, bottom - 100, 30, 30, "yellow", Images.collectible),
            new Collectible(3920, bottom - 100, 30, 30, "yellow", Images.collectible),
            new Collectible(4300, bottom - 80, 30, 30, "yellow", Images.collectible),
        ];

        for (const c of collectibles) {
            this.addGameObject(c);
        }

        // Sbad guys
        let enemies = [
            new Enemy(250, bottom - 80),
            new Enemy(1120, bottom - 110),
            new Enemy(1720, bottom - 80),
            new Enemy(2740, bottom - 90),
            new Enemy(3760, bottom - 110),
        ];

        for (const e of enemies) {
            this.addGameObject(e);
        }

        // checkpoints
        let checkpoints = [
            new CheckPoint(1050, bottom - 110, 30, 50, "gold"),
            new CheckPoint(2640, bottom - 90, 30, 50, "gold"),
        ];

        for (const cp of checkpoints) {
            this.addGameObject(cp);
        }

        // ui
        this.addGameObject(new PlayerUI(10, 10));
        this.addGameObject(new Button(this.canvas.width - 110, 10, 100, 40, "lightGrey", "Pause"));
    }
}

export default Level;
