// Javascript File Start
"use strict";

import variables from "./variables.js";

var keys = {};
const gameCanvas = document.getElementById("gameCanvas");
const gameCtx = gameCanvas.getContext("2d");

var player = variables.player;
var enemy = variables.enemy;
var boss = variables.boss;
var canvasTiles = variables.canvasTiles;

function drawGameCanvas(gameCtx) {
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
    gameCanvas.style.border = "5px solid red";
    gameCanvas.style.position = "absolute";
   gameCanvas.style.top = "50%";
   gameCanvas.style.left = "50%";
   gameCanvas.style.transform = "translate(-50%, -50%)";
    gameCanvas.width = window.innerWidth/1.25;
    gameCanvas.height = window.innerHeight/1.25;
    
}

function drawPlayer(gameCtx, playerPos, playerWidth, playerHeight) {
    gameCtx.fillStyle = "blue";
    gameCtx.fillRect(playerPos.x, playerPos.y, playerWidth, playerHeight);
    // add an alt tag to the player for accessibility
    gameCtx.fillText("Player", playerPos.x, playerPos.y - 10);
}




window.addEventListener("load", function(){
    drawGameCanvas(gameCtx);
    drawPlayer(gameCtx, player.playerPos, player.playerWidth, player.playerHeight);
    // draw canvas tiles
    canvasTiles.forEach(function(tile) {
        gameCtx.fillStyle = "lightgray";
        gameCtx.fillRect(tile.x, tile.y, tile.width, tile.height);
    });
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

var level = 1;

function drawGame() {
    const gameCanvas = document.getElementById("gameCanvas");
    const gameCtx = gameCanvas.getContext("2d");
    
    drawGameCanvas(gameCtx);
    // draw canvas tiles
    for (let i = 0; i < level + 1; i++) {
        const tile = canvasTiles[i];
        gameCtx.fillStyle = "lightgray";
        gameCtx.fillRect(tile.x * gameCanvas.width / 2.75 + gameCanvas.width/ 20, tile.y * gameCanvas.height / 2.75  + gameCanvas.height/ 100, tile.width, tile.height);
        
    }
    drawPlayer(gameCtx, player.playerPos, player.playerWidth, player.playerHeight);
    updatePlayerPosition(gameCanvas, player.playerWidth, player.playerHeight, player);
    requestAnimationFrame(drawGame);
}

requestAnimationFrame(drawGame);