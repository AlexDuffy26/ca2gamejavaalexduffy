// Import the Level class from './game/level.js'.
//import Level from './game/level.js';

// Create a new instance of the Level class with 'gameCanvas' as the canvas ID.
//const game = new Level('gameCanvas');

// Start the game by calling the start method of the Level instance.
//game.start();

//document.onvisibilitychange = async (evt) => {
  //  game.hide();

//};
import Menu from "./game/menu.js";

const menu = new Menu("gameCanvas"); // Keep whatever canvasId string your start.js already uses
menu.start();//allows the menu to load
