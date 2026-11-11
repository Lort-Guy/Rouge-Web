// Javascript File Start
"use strict";
// import { playerDmg, playerLives, playerSpeed, enemyHealth, enemyDmg, bossHealth, bossDmg } from 'variables.js';


window.addEventListener("load", function(){
    const mainMenu = new fabric.Canvas("canvas");
    createMainMenu();
});

function resizeCanvas(canvName, heightPerc, widthPerc) {
    canvName.setdimensions{
        width = window.innerWidth * (widthPerc / 100);
        height = window.innerHeight * (heightPerc / 100);
    }
};


function createMainMenu() {
    mainMenu.add (new fabricRect({
        top = 50;
        left = 50;
        
    }));
    
};
