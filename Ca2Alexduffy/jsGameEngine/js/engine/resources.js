// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),
  shoe: new Image(),
  checkpoint: new Image(),
  goal: new Image(),
  tile: new Image()// The Image instance for the tile.
  
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
   jump: new Audio('./resources/audio/jump.mp3'),
  collect: new Audio('./resources/audio/collect.mp3'),
  bgm: new Audio('./resources/audio/bgm.mp3')
};

// Set the source of the player image.
Images.player.src = './resources/images/player/player.png'; // Update the image path

// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/enemy.png'; 
Images.tile.src = './resources/images/enemy/tile.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/star.png";
Images.shoe.src = "./resources/images/collectible/shoe.png";
Images.checkpoint.src = "./resources/images/checkpoint.png";
Images.goal.src = "./resources/images/goal.webp";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
