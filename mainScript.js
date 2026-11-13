// Javascript File Start
"use strict";

var keys = {};
const gameCanvas = document.getElementById("gameCanvas");
const gameCtx = gameCanvas.getContext("2d");

var playerPos = {x: 0, y: 0};
var playerWidth = gameCanvas.width / 20;
var playerHeight = gameCanvas.height / 20;
var enemyPos = {x: 0, y: 0};
var enemyWidth = playerWidth;
var enemyHeight = playerHeight;
var player = {playerPos,playerWidth,playerHeight,playerVelX: 10,playerVelY: 10};
var enemy = {enemyPos,enemyWidth,enemyHeight,enemyVelX: 5,enemyVelY: 5};


function drawGameCanvas(gameCtx) {
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
    gameCanvas.style.border = "5px solid red";
    gameCanvas.style.position = "absolute";
    gameCanvas.style.top = "50%";
    gameCanvas.style.left = "50%";
    gameCanvas.style.transform = "translate(-50%, -50%)";
    gameCanvas.width = window.innerWidth / 2;
    gameCanvas.height = window.innerHeight / 2;
}

function drawPlayer(gameCtx, playerPos, playerWidth, playerHeight) {
    gameCtx.fillStyle = "blue";
    gameCtx.fillRect(playerPos.x, playerPos.y, playerWidth, playerHeight);
}




window.addEventListener("load", function(){
    drawGameCanvas(gameCtx);
    drawPlayer(gameCtx, playerPos, playerWidth, playerHeight);
});


document.addEventListener("keydown", function(event) {
    keys[event.key] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});

function isKeyPressed(key) {
    return !!keys[key];
}

function updatePlayerPosition(gameCanvas, playerWidth, playerHeight, player) {
    if (isKeyPressed("w")) {
        player.playerPos.y -= player.playerVelY;
    } 
    if (isKeyPressed("s")) {
        player.playerPos.y += player.playerVelY;
    } 
    if (isKeyPressed("a")) {
        player.playerPos.x -= player.playerVelX;
    } 
    if (isKeyPressed("d")) {
        player.playerPos.x += player.playerVelX;
    } 
    player.playerPos.x = Math.max(0, Math.min(gameCanvas.width - playerWidth, player.playerPos.x));
    player.playerPos.y = Math.max(0, Math.min(gameCanvas.height - playerHeight, player.playerPos.y));
    
}

function drawGame() {
    const gameCanvas = document.getElementById("gameCanvas");
    const gameCtx = gameCanvas.getContext("2d");
    
    drawGameCanvas(gameCtx);
    drawPlayer(gameCtx, playerPos, player.playerWidth, player.playerHeight);
    updatePlayerPosition(gameCanvas, player.playerWidth, player.playerHeight, player);
    requestAnimationFrame(drawGame);
}

requestAnimationFrame(drawGame);