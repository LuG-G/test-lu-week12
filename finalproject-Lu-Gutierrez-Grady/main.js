//TO DO:
//2+ images (pixel character) representing "clicked" and "not clicked" state; noOpe default enabled, yesOpe default disabled
//constants for score output, game state buttons START and PAUSE, parts of pixel character
//event active state for "game running"
//event pause state for game
//event listener for clicks to pixel character

let total = 0;

const startButt = document.getElementById("startButton");
const pauseButt = document.getElementById("pauseButton");
const noOpe = document.getElementById("noOpe");
const yesOpe = document.getElementById("yesOpe");
const totalOutput = document.getElementById("scoreNumber");

//display starting total
totalOutput.innerHTML = `${total}`;

//when character is clicked:
//give noOpe hidden attribute
//give yesOpe visibility
//after delay, reverse visibility again