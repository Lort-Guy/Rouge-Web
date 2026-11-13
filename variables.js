"use strict";
const gameCanvas = document.getElementById("gameCanvas");
var playerLives = 5; // player has certain amount of lives
var playerDmg = 2; // player hits for 2 dmg
var enemyDmg = 1; // enemy does 1 life
var enemyHealth = 4; // player gives 2 hits to kill
var bossDmg = 5; // one shot's player 
var bossHealth = 8; // double enemy health
var playerSpeed = 100;
var playerPos = {x: 0, y: 0};
var playerWidth = gameCanvas.width / 20;
var playerHeight = gameCanvas.height / 20;
var enemyPos = {x: 0, y: 0};
var enemyWidth = playerWidth;
var enemyHeight = playerHeight;
var player = {playerPos, playerWidth, playerHeight, playerVelX: 10, playerVelY: 10, playerDmg, playerLives};
var enemy = {enemyPos, enemyWidth, enemyHeight, enemyVelX: 5, enemyVelY: 5, enemyDmg, enemyHealth};
var boss = {bossHealth, bossDmg};
export default { player, enemy, boss };