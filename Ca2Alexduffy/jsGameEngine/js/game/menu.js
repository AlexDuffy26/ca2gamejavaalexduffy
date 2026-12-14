import Game from '../engine/game.js';
import Button from './button.js';

class Menu extends Game {
    constructor(canvasId) {
        super(canvasId);
        let startBtn = new Button(100, 100, 100, 40, 'blue', "Start"); //start button
        this.addGameObject(startBtn);
        this.camera.target = startBtn;
    }
}

export default Menu;
