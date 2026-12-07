// Javascript File Start
"use strict";

// importing variables/objects that I didn't want to put all in one file.
import variables from "./variables.js";

// creates an array for key stroke storage.
var keys = {};

// creates important in-file variables for easy access/ editing.
const tileCanvas = document.getElementById("tileCanvas");
const tileCtx = tileCanvas.getContext("2d");
const gameCanvas = document.getElementById("gameCanvas");
const gameCtx = gameCanvas.getContext("2d");
const tileMargin = 50;
const startButton = variables.startButton;
const nextBoardButton = variables.nextBoardButton;
var gameStart = false;
var gameComplete = false;
var timer = 10;
const timerText = document.getElementById("timer");
var score = 0;
const scoreText = document.getElementById("scoreText");


// declares the player object from the variables.js file for easy access to the player properties.
var player = variables.player;
// declares the canvas tiles from the variables.js file for easy access to the tile properties.
var canvasTiles = variables.canvasTiles;

// Scoring function
function upScore(amount) {
    score += amount;
    scoreText.textContent = score;
};




// Timer Function
function timerStart() {
    const tauntURL = "https://genr8rs.com/api/Content/Fun/GameTauntGenerator?genr8rsUserId=1791925707.95756ace9dcbe9c46&_sInsultLevel=polite";

    const intervalTimer = setInterval(() => { // creates an interval variable to be referenced later.
        timer -= 1; // decrements the timer variable
        timerText.textContent = timer; // changes the text on the timer for visible context.

        if (timer === 0 && !gameComplete) { // checks to see if the timer hit 0 and the game is not complete yet.
            clearInterval(intervalTimer);
            gameComplete = true; // sets game to complete

            const won = canvasTiles // checks to see if the game is won.
                .slice(0, level + 1) // creates an array of the tiles
                .some(tile => plyrOvrColr(tile)); // stops when it reaches a tile that has the same color as the player and is the player is over it.


            if (won) { // checks to see if the variable above returns true to make sure the player won.
                clearInterval(intervalTimer); // clears the timer.
                gameComplete = true; // sets the game state to complete.
                upScore(1); // increases the total score.
                nextBoardButton.disabled = false; // sets the next board button to enabled to be pressed.

                alert("You Won!");

            }
            else {
                // USE OF PROMISES TO FETCH A TAUNT FROM THE API AND DISPLAY IT IN AN ALERT BOX.
                function fetchTaunt() { // creates a function to fetch a taunt from the API.
                    return fetch(tauntURL)
                        .then(response => { // checks to see if the response is ok, if not it throws an error.
                            if (!response.ok) {
                                throw new Error("Network response was not ok");
                            }
                            return response.json(); // parses the response as JSON and returns it.
                        });
                };

                clearInterval(intervalTimer); // clears the timer once it hits zero.
                gameComplete = true; // sets the game complete variable to true to stop the player from moving.
                startButton.disabled = false; // re-enables the start button to be pressed again.
                fetchTaunt() // fetches a taunt from the API and displays it in an alert box.
                    .then(taunt => {
                        let tauntArray = taunt._sResult; // stores the taunt in a variable for later use.
                        console.log(tauntArray); // logs the taunt to the console for debugging purposes.
                        alert(tauntArray + "\nYou Lost! TRY AGAIN!!"); // displays the taunt in an alert box along with a message to try again.
                    })
                    .catch(error => { // catches any errors that may occur during the fetch and logs them to the console.
                        console.error("Error fetching taunt:", error); // logs the error to the console for debugging purposes.
                        alert("You Lost! TRY AGAIN!!");
                    });

            }
        };




    }, 1000); // set to a 1 sec interval, 1000 ms.
};

// next board button
nextBoardButton.addEventListener("click", function () {
    randomizeTileColors(); // re-randomizes the tiles to be a different color.
    player.playerColorSet = false;
    timer = 10; // resets the timer before restarting the timer function.
    timerStart();
    gameComplete = false; // sets the game completion state to false so the player can move again.
    nextBoardButton.disabled = true;
    if (!player.playerColorSet && tilesVisible.length > 0) { // sets the player color to one of the tiles colors after cycling to a new board.
        player.playerColor = tilesVisible[Math.floor(Math.random() * tilesVisible.length)];
        player.playerColorSet = true;
    };
});


// Start button 
startButton.addEventListener("click", function () {
    score = 0; // resets the score to 0 for a new game.
    scoreText.textContent = score; // updates the score text to reflect the new score.
    timer = 10; // resets the timer before restarting the timer function.
    gameComplete = false; // sets the game completion state to false so the player can move again.
    nextBoardButton.disabled = true;
    timerText.textContent = timer;
    gameStart = true; // sets a start variable true to later set the movement locked or unlocked based on this.
    startButton.setAttribute("disabled", "true") // disabled the start button after pressing it, so it can't get glitched out.
    timerStart(); // starts the timer function above.
    randomizeTileColors();
    player.playerColorSet = false;
    if (!player.playerColorSet && tilesVisible.length > 0) {
        player.playerColor = tilesVisible[Math.floor(Math.random() * tilesVisible.length)];
        player.playerColorSet = true;
    };// sets the player color to one of the tiles colors after pressing the start button to get the correct color array.
});

// creating a local function for the randcolors from Variables.js
function randColor(colors) {
    return variables.randColor(colors);
}

// checks if player is over the color necessary
function plyrOvrColr(tile) {
    const cols = 4;
    const rows = 4;
    const tileWidth = (tileCanvas.width - tileMargin * 2) / cols;
    const tileHeight = (tileCanvas.height - tileMargin * 2) / rows;

    const tileLeft = tileMargin + tile.x * tileWidth; // left side of the tile
    const tileTop = tileMargin + tile.y * tileHeight; // top side of the tile
    const tileRight = tileLeft + tileWidth - 50; // finds the other 2 borders of the tile
    const tileBottom = tileTop + tileHeight - 30;// ^^

    const playerLeft = player.playerPos.x; // left and top sides of player
    const playerTop = player.playerPos.y;
    const playerRight = playerLeft + player.playerWidth; // right and bottom sides
    const playerBottom = playerTop + player.playerHeight;

    const overlaps = // checks to see if the player sides overlap with the tiles.
        playerLeft < tileRight &&
        playerRight > tileLeft &&
        playerTop < tileBottom &&
        playerBottom > tileTop;

    return player.playerColor === tile.color.color && overlaps; // returns true or false depending on whether player is in a tile's space or not.
}


function drawGameCanvas(gameCtx) { // draws the game/ player canvas on screen for less memory usage.
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

    gameCanvas.style.backgroundColor = "transparent"; // transparent background since the webpage is white.
    gameCanvas.style.position = "absolute";
    gameCanvas.style.top = "75%"; // moves canvas to a lower part of the page.
    gameCanvas.style.left = "50%"; // centers the canvas on the x axis.
    gameCanvas.style.transform = "translate(-50%, -50%)";
    gameCanvas.width = window.innerWidth / 1.5;
    gameCanvas.height = window.innerHeight / 1.5;

}

function drawTileCanvas(tileCtx) { // draws the tile canvas on screen.
    tileCtx.clearRect(0, 0, tileCanvas.width, tileCanvas.height);
    tileCanvas.style.backgroundColor = "white"; // transparent background since the webpage is white.
    tileCanvas.style.border = "5px solid rgb(34, 34, 99)";
    tileCanvas.style.position = "absolute";
    tileCanvas.style.top = "75%"; // ^^
    tileCanvas.style.left = "50%"; // ^^
    tileCanvas.style.transform = "translate(-50%, -50%)";
    tileCanvas.width = window.innerWidth / 1.5;
    tileCanvas.height = window.innerHeight / 1.5;
    tileCtx.save();
}

var level = 15; // for later use maybe after this project is fully functional.
var tilesVisible = []; // array for the colors of visible tiles.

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
    for (let i = 0; i < level + 1; i++) { // cycles through all the tiles and draws them once so that they stay the same color and height/ width.
        const tile = canvasTiles[i];
        tileCtx.fillStyle = tile.color.color;
        tileCtx.fillRect(tile.x * tileWidth, tile.y * tileHeight, tileWidth - 50, tileHeight - 30);
        tileCtx.fillStyle = "white"; // creates text to identify each color for accessibility purposes.
        tileCtx.strokeStyle = "black";
        tileCtx.font = "16px Simply-Rounded";
        tileCtx.textAlign = "center";
        tileCtx.lineWidth = 1;
        tileCtx.strokeText(tile.color.colorname.toUpperCase(), tile.x * tileWidth + tileWidth / 2, tile.y * tileHeight + 20);
        tileCtx.fillText(tile.color.colorname.toUpperCase(), tile.x * tileWidth + tileWidth / 2, tile.y * tileHeight + 20);
        tilesVisible[i] = tile.color.color; // loads the tile colors into an external array to cycle through for the players color.
    }

    return tilesVisible;
};

function randomizeTileColors() {
    canvasTiles.forEach(tile => {
        tile.color = randColor(variables.colors);
    });

    drawTiles(); // redraws the tiles to another color, also redraws the player to another color as well.
}


function drawGame() {
    const gameCanvas = document.getElementById("gameCanvas");
    const gameCtx = gameCanvas.getContext("2d");


    drawGameCanvas(gameCtx);





    drawPlayer(gameCtx, player.playerPos, player.playerWidth, player.playerHeight);
    updatePlayerPosition(gameCanvas, player.playerWidth, player.playerHeight, player);
    requestAnimationFrame(drawGame);
}

drawTiles();
if (!player.playerColorSet && tilesVisible.length > 0) {
    player.playerColor =
        tilesVisible[Math.floor(Math.random() * tilesVisible.length)];
    player.playerColorSet = true;
}; // sets the player color to one of the tiles colors.
requestAnimationFrame(drawGame); // constantly redraws the canvas every frame to ensure smooth movement across the screen.


// function to draw the player and reference them in another function.
function drawPlayer(gameCtx, playerPos, playerWidth, playerHeight) {
    gameCtx.fillStyle = player.playerColor;
    gameCtx.font = "16px Simply-Rounded";
    gameCtx.fillRect(playerPos.x, playerPos.y, playerWidth, playerHeight);
   
    gameCtx.fillText("Player", playerPos.x, playerPos.y - 10); // adds text above the player to identify them for accessibility purposes.
}

// draws the game on the first load of the page.
window.addEventListener("load", function () {

    drawGameCanvas(gameCtx);
    drawTileCanvas(tileCtx);


    // draw player

    drawPlayer(gameCtx, player.playerPos, player.playerWidth, player.playerHeight);
});



// important event listeners for registering key strokes properly.

document.addEventListener("keydown", function (event) {
    keys[event.key] = true; // adds this key to the map and sets it to true if not added, if already there it will simply set it's value to true.

});

document.addEventListener("keyup", function (event) {
    keys[event.key] = false; // sets the key's value to false when it is let go.
});

function isKeyPressed(key) {
    return !!keys[key]; // checks to see if the a key is pressed, and makes sure that it is giving an absolute true/false answer by using !!
};

// functions for multiple keys ---- I know you wanted to use arrow keys as well so I'll be nice ----
function goingUp() {
    if (keys["w"]) { // checks to see if the w key is pressed.
        return true;
    }
    else if (keys["ArrowUp"]) { // checks to see if the up arrow is pressed.
        return true;
    }
    else {
        return false; // if neither are pressed, it will return false.
    }
};
function goingDown() { // uses same logic from above to determine key presses for the other directions.
    if (keys["s"]) {
        return true;
    }
    else if (keys["ArrowDown"]) {
        return true;
    }
    else {
        return false;
    }
};
function goingLeft() {// ^^^^
    if (keys["a"]) {
        return true;
    }
    else if (keys["ArrowLeft"]) {
        return true;
    }
    else {
        return false;
    }
};
function goingRight() {// ^^^^
    if (keys["d"]) {
        return true;
    }
    else if (keys["ArrowRight"]) {
        return true;
    }
    else {
        return false;
    }
};


function updatePlayerPosition(gameCanvas, playerWidth, playerHeight, player) { // function to update where the player is going.
    if (gameStart && !gameComplete) { // checks to see if the game has started and whether the game has a completion state whether good or bad.
        if (goingUp()) { // uses the functions above and the results they return to allow the player to move based on the X and Y axis.
            player.playerPos.y -= player.playerVelY;
        }
        if (goingDown()) { // ^^
            player.playerPos.y += player.playerVelY;
        }
        if (goingLeft()) { // ^^
            player.playerPos.x -= player.playerVelX;
        }
        if (goingRight()) { // ^^
            player.playerPos.x += player.playerVelX;
        }
        player.playerPos.x = Math.max(0, Math.min(gameCanvas.width - playerWidth, player.playerPos.x)); // sets the player position to make sure that the player does not go out of bounds.
        player.playerPos.y = Math.max(0, Math.min(gameCanvas.height - playerHeight, player.playerPos.y)); // ^^
    }
};





