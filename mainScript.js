// Javascript File Start
"use strict";

import variables from "./variables.js";

var keys = {};
const tileCanvas = document.getElementById("tileCanvas");
const tileCtx = tileCanvas.getContext("2d");
const gameCanvas = document.getElementById("gameCanvas");
const gameCtx = gameCanvas.getContext("2d");
const tileMargin = 50;


var player = variables.player;

var canvasTiles = variables.canvasTiles;

function drawGameCanvas(gameCtx) {
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
   
    gameCanvas.style.backgroundColor = "transparent";
    gameCanvas.style.position = "absolute";
    gameCanvas.style.top = "50%";
    gameCanvas.style.left = "50%";
    gameCanvas.style.transform = "translate(-50%, -50%)";
    gameCanvas.width = window.innerWidth/1.5;
    gameCanvas.height = window.innerHeight/1.5;
    
}

function drawTileCanvas(tileCtx) {
    tileCtx.clearRect(0, 0, tileCanvas.width, tileCanvas.height);
    tileCanvas.style.border = "5px solid blue";
    tileCanvas.style.position = "absolute";
    tileCanvas.style.top = "50%";
    tileCanvas.style.left = "50%";
    tileCanvas.style.transform = "translate(-50%, -50%)";
    tileCanvas.width = window.innerWidth / 1.5;
    tileCanvas.height = window.innerHeight / 1.5;
    tileCtx.save();
}

var level = 15;
var tilesVisible = [];

function drawTiles() {
    const tileCanvas = document.getElementById("tileCanvas");
    const tileCtx = tileCanvas.getContext("2d");
    const tileInnerWidth = tileCanvas.width - tileMargin * 2;
    const tileInnerHeight = tileCanvas.height - tileMargin * 2;
    const rows = 4;
    const cols = 4;
    const tileWidth = tileInnerWidth / cols;
    const tileHeight = tileInnerHeight / rows;

    drawTileCanvas(tileCtx);
    tileCtx.translate(tileMargin, tileMargin);

    // draw canvas tiles
    for (let i = 0; i < level + 1; i++) {
        const tile = canvasTiles[i];
        tileCtx.fillStyle = tile.color.color;
        tileCtx.fillRect(tile.x * tileWidth, tile.y * tileHeight, tileWidth - 50, tileHeight - 30);
        tileCtx.fillStyle = "white";
        tileCtx.strokeStyle = "black";
        tileCtx.font = "16px Arial";
        tileCtx.textAlign = "center";
        tileCtx.textBaseline = "center";
        tileCtx.lineWidth = 1;
        tileCtx.strokeText(tile.color.colorname.toUpperCase(), tile.x * tileWidth + tileWidth / 2, tile.y * tileHeight + 20);
        tileCtx.fillText(tile.color.colorname.toUpperCase(), tile.x * tileWidth + tileWidth / 2, tile.y * tileHeight + 20);
        tilesVisible[i] = tile.color.color;
    }
    return tilesVisible; //fix this to return the visible tiles so that the player color can be set to a random color from the visible tiles.
};




function drawGame() {
    const gameCanvas = document.getElementById("gameCanvas");
    const gameCtx = gameCanvas.getContext("2d");


    drawGameCanvas(gameCtx);
    drawTiles();

    if (!player.playerColorSet && tilesVisible.length > 0) {
        player.playerColor =
            tilesVisible[Math.floor(Math.random() * tilesVisible.length)];
        player.playerColorSet = true;
    }


    drawPlayer(gameCtx, player.playerPos, player.playerWidth, player.playerHeight);
    updatePlayerPosition(gameCanvas, player.playerWidth, player.playerHeight, player);
    requestAnimationFrame(drawGame);
}

requestAnimationFrame(drawGame);



function drawPlayer(gameCtx, playerPos, playerWidth, playerHeight) {
    gameCtx.fillStyle = player.playerColor;
    gameCtx.fillRect(playerPos.x, playerPos.y, playerWidth, playerHeight);
    // add an alt tag to the player for accessibility
    gameCtx.fillText("Player", playerPos.x, playerPos.y - 10);
}

window.addEventListener("load", function () {

    drawGameCanvas(gameCtx);
    drawTileCanvas(tileCtx);


    // draw player

    drawPlayer(gameCtx, player.playerPos, player.playerWidth, player.playerHeight);
});





document.addEventListener("keydown", function(event) {
    keys[event.key] = true;
    // add another array for up down left and right.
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





