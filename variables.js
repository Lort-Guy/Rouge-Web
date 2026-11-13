"use strict";
const gameCanvas = document.getElementById("gameCanvas");

// Player Variables
var playerPos = {x: gameCanvas.width / 2 , y: gameCanvas.height / 2 };
var playerWidth = gameCanvas.width / 20;
var playerHeight = gameCanvas.height / 20;
var playerLives = 5; // player has certain amount of lives
var playerDmg = 2; // player hits for 2 dmg
var playerVelX = 10; // player moves x pixels per frame
var playerVelY = 10; // player moves x pixels per frame


// Enemy Variables
var enemyPos = {x: 0, y: 0};
var enemyWidth = playerWidth;
var enemyHeight = playerHeight;
var enemyDmg = 1; // enemy does 1 life
var enemyHealth = 4; // player gives 2 hits to kill
var enemyVelX = 5; // enemy moves x pixels per frame
var enemyVelY = 5; // enemy moves x pixels per frame


// Boss Variables
var bossPos = {x: 0, y: 0};
var bossWidth = playerWidth * 2;
var bossHeight = playerHeight * 2;
var bossDmg = 5; // one shot's player 
var bossHealth = 8; // double enemy health
var bossVelX = 2; // boss moves x pixels per frame
var bossVelY = 2; // boss moves x pixels per frame


// Create player, enemy, and boss objects
var player = {playerPos, playerWidth, playerHeight, playerVelX, playerVelY, playerDmg, playerLives};
var enemy = {enemyPos, enemyWidth, enemyHeight, enemyVelX, enemyVelY, enemyDmg, enemyHealth};
var boss = {bossPos, bossWidth, bossHeight, bossDmg, bossHealth, bossVelX, bossVelY};


// Create canvas tiles
var canvasTiles = [
    {x: 0, y: 0, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75},
    {x: 1, y: 0, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75},
    { x: 0, y: 1, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75 },
    {x: 1, y: 1, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75 },
    {x: 2, y: 0, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75 },
    {x: 2, y: 1, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75 },
    {x: 2, y: 2, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75 },
    {x: 1, y: 2, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75 },
    {x: 0, y: 2, width: gameCanvas.width / 2.75, height: gameCanvas.height / 2.75 }
   
];



// Export variables
var variables = { player, enemy, boss, canvasTiles };
export default variables;