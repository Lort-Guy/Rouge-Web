// Javascript File Start
"use strict";
// import { playerDmg, playerLives, playerSpeed, enemyHealth, enemyDmg, bossHealth, bossDmg } from 'variables.js';

window.addEventListener("load", function(){
    createMainMenu();
});

function createMainMenu() {
    const mainMenu = document.createElement("canvas");
    mainMenu.width = window.innerWidth / 3;
    mainMenu.height = window.innerHeight / 3;
    document.body.appendChild(mainMenu);
    mainMenu.style.position = "absolute";
    mainMenu.style.left = "20%";
    mainMenu.style.top = " 20%";
    mainMenu.style.border= "2px ridge black";
    const ctx = mainMenu.getContext("2d");
    ctx.fillStyle = "black";
    ctx.fillRect(mainMenu.width / 12, mainMenu.height / 1.5, mainMenu.width / 4, mainMenu.height / 4);
};