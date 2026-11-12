// Javascript File Start
"use strict";
// import { playerDmg, playerLives, playerSpeed, enemyHealth, enemyDmg, bossHealth, bossDmg } from 'variables.js';
//function resizeCanvas(canvName, heightPerc, widthPerc) {             ---------STILL IN TESTING---------
//    canvName.setDimensions({
//        width: window.innerWidth * (widthPerc / 100),
//        height: window.innerHeight * (heightPerc / 100)
//    });
//    canvName.requestRenderAll();
//};


//function createMainMenu(menu) {
    
//    menu.add (new fabric.Rect({
//        top: menu.getHeight() * 2 + 50,
//        left: menu.getWidth() / 4,
//        width: menu.getWidth() / 2 - 50,
//        height: menu.getHeight() / 2 ,
//        fill: "black",
//        stroke: "blue",
//        strokeWidth: 2,
//        rx: 5,
//        ry: 5,
//        selectable: false,
//        hoverCursor: "pointer"
//    }));
//    menu.stroke = " 2px solid blue";
//};

var keys = {};
const gameCanvas = document.getElementById("gameCanvas");
const gameCtx = gameCanvas.getContext("2d"); // saying cannot read property of null getContext. try fix pls

// FIX THIS --------------------------------------------------------------------------------------------------------------------------- Must get the canvas and context outside the load event listener 

var playerPos = {x: 0, y: 0};
var playerWidth = gameCanvas.width / 20;
var playerHeight = gameCanvas.height / 20;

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

function updatePlayerPosition(gameCanvas, playerWidth, playerHeight, playerPos) {
    if (isKeyPressed("w")) {
        playerPos.y -= 10;
    } 
    if (isKeyPressed("s")) {
        playerPos.y += 10;
    } 
    if (isKeyPressed("a")) {
        playerPos.x -= 10;
    } 
    if (isKeyPressed("d")) {
        playerPos.x += 10;
    } 
    playerPos.x = Math.max(0, Math.min(gameCanvas.width - playerWidth, playerPos.x));
    playerPos.y = Math.max(0, Math.min(gameCanvas.height - playerHeight, playerPos.y));
    
}

function drawGame() {
    const gameCanvas = document.getElementById("gameCanvas");
    const gameCtx = gameCanvas.getContext("2d");
    
    drawGameCanvas(gameCtx);
    drawPlayer(gameCtx, playerPos, playerWidth, playerHeight);
    updatePlayerPosition(gameCanvas, playerWidth, playerHeight, playerPos);
    requestAnimationFrame(drawGame);
}

requestAnimationFrame(drawGame);