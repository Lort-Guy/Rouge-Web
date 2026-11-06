// Javascript File Start
"use strict";
// import { playerDmg, playerLives, playerSpeed, enemyHealth, enemyDmg, bossHealth, bossDmg } from 'variables.js';

window.addEventListener("load", function(){
    const goal = document.getElementById("goal");
    const enjoy = document.getElementById('enjoy');

    
    
    goal.textContent = "Run around a dungeon and defeat all your enemies and their boss to become stronger!";
    enjoy.textContent = enjoy.textContent.replace("enjoy", "SUFFER");
});