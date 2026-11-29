"use strict";
const gameCanvas = document.getElementById("gameCanvas");
const startButton = document.getElementById("startButton");
const nextBoardButton = document.getElementById("nextBoardButton");

// Player Variables
var playerPos = { x: gameCanvas.width / 2, y: gameCanvas.height / 2 };
var playerWidth = gameCanvas.width / 20;
var playerHeight = gameCanvas.height / 20;
var playerLives = 5; // player has certain amount of lives
var playerColorSet = false; // player color is not set yet
var playerVelX = 10; // player moves x pixels per frame
var playerVelY = 10; // player moves x pixels per frame
var playerColor = "#00FFFF"; // player color




// Create player object
var player = { playerPos, playerWidth, playerHeight, playerVelX, playerVelY, playerColor, playerLives, playerColorSet };


const colors = [
    { color: "#FF2B00", colorname: "red" },
    { color: "#FFB82B", colorname: "orange" },
    { color: "#FFFB2B", colorname: "yellow" },
    { color: "#00FF15", colorname: "green" },
    { color: "#00FFAA", colorname: "seafoam" },
    { color: "#0055FF", colorname: "blue" },
    { color: "#AA00FF", colorname: "purple" },
    { color: "#FF00AA", colorname: "pink" },
    { color: "#7e7e7e", colorname: "gray" },
    { color: "#000000", colorname: "black" }
];


// Create canvas tiles colors
function randColor(colorList) {
    var randomColor = colorList[Math.floor(Math.random() * colorList.length)];






    return randomColor;
}


// Create canvas tiles
var canvasTiles = [
    { x: 0, y: 0, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 1, y: 0, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 0, y: 1, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 1, y: 1, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 2, y: 0, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 2, y: 1, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 2, y: 2, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 1, y: 2, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 0, y: 2, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 0, y: 3, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 1, y: 3, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 2, y: 3, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 3, y: 0, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 3, y: 1, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 3, y: 2, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) },
    { x: 3, y: 3, width: gameCanvas.width / 4, height: gameCanvas.height / 4, color: randColor(colors) }

];



// Export variables
var variables = { player, canvasTiles, colors, randColor, startButton, nextBoardButton };
export default variables;