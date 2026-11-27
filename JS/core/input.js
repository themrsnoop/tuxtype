import { NegativeInput, PositiveInput, new_line } from "./characters.js";
import { StartGame } from "./gamestart.js";

//rotation strength
const strength = 50;
//shadows
const shadowColor = "rgb(12, 12, 12)" //background is 16, 16 16
const shadowStrength = 48;
const shadowBlur = 6;

let b3DEnabled = false;
function UpdateContainer3D()
{
    let relX = event.clientX / window.innerWidth;
    relX -= 0.5;
    let relY = event.clientY / window.innerHeight;
    relY -= 0.5;

    let bNum = Number(b3DEnabled); 

    const panel = document.getElementById("TypeContainer");
    panel.style.transform = `translate(-50%, -50%) rotateY(${(relX) * strength * bNum}deg) rotateX(${(-relY) * strength * bNum}deg)`; //automatically zero if false
    panel.style.boxShadow = `${shadowColor} ${-relX * shadowStrength * bNum}px ${-relY * shadowStrength * bNum}px ${shadowBlur * bNum}px`; //why not just wrap this in a if-statement? ts makes it easier to animate both modes.
    panel.style.borderColor = `rgba(255, 255, 255, ${0.125 * bNum})`;

    //have to also manually update the caret, whether it looks half decent is a separate problem
    //it "lags" because of the transition css style. 
    const caret = document.getElementById("caret");
    caret.style.transform = `translate(0, 0.5ch) rotateY(${(relX) * strength * bNum}deg) rotateX(${(-relY) * strength * bNum}deg)`;
}

function Toggle3DInput(event)
{
    //disable keyboard input after clicking the button 
    event.currentTarget.blur();
    console.log("click")
    b3DEnabled = !b3DEnabled;
    const ButtonImg = document.getElementById("toggle3D_img");
    if (b3DEnabled) ButtonImg.src = "Recources/Icons/corner.png";
    else ButtonImg.src = "Recources/Icons/cube.png";
    
    UpdateContainer3D();
}

let gameStarted = false;
function KeyInput(event)
{
    const keyname = event.key;
    if (!gameStarted){
      StartGame();
      gameStarted = true;
  }

    if (keyname == "ArrowLeft" || keyname == "Backspace") {
        NegativeInput();
        return;
    }
    else if (keyname == "Enter") {
        new_line();
        return;
    }
    
    //adds a letter in every other case
    PositiveInput(keyname);
}

window.addEventListener("keydown", KeyInput);
window.addEventListener("mousemove", UpdateContainer3D);

const toggle3DButton = document.getElementById("toggle3D");
toggle3DButton.addEventListener("click", Toggle3DInput);

