import { NegativeInput, PositiveInput, new_line } from "./characters.js";
import { StartGame } from "./gamestart.js";

//rotation strength
const strength = 50;
//shadows
const shadowColor = "rgb(12, 12, 12)" //background is 16, 16 16
const shadowStrength = 48;
const shadowBlur = 6;

function UpdateContainer3D()
{
    //"3d" transformation
    let relX = event.clientX / window.innerWidth;
    relX -= 0.5;
    let relY = event.clientY / window.innerHeight;
    relY -= 0.5;

    const panel = document.getElementById("TypeContainer");
    panel.style.transform = `translate(-50%, -50%) rotateY(${(relX) * strength}deg) rotateX(${(-relY) * strength}deg)`;
    panel.style.boxShadow = `${shadowColor} ${-relX * shadowStrength}px ${-relY * shadowStrength}px ${shadowBlur}px`;
}

let gameStarted = false;
function KeyInput(event)
{
    if (!gameStarted) StartGame();

    let keyname = event.key;
    //sets keyname in character.js

    if (keyname == "ArrowLeft" || keyname == "Backspace") {
        NegativeInput();
        return;
    }
    else if (keyname == "Enter") {
        new_line();
        return;
    }

    PositiveInput(keyname);
}

window.addEventListener("keydown", KeyInput);
window.addEventListener("mousemove", UpdateContainer3D);