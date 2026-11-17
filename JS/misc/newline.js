//line properties
const nextLineP = document.getElementById("nextPrompt");
const maxOpacity = 0.6;
const N = 3; //a high degree like x^3 makes it appear more rapidly as the user progresses instead of constant (linearly), but feel free to tune this.
const startingDistance = 10; //must match initial css
const roundingDistance = 100; //used to calculate "ratio" (so to the nearest hundredths place)
const initialBlur = 6; //in px

export function renderNextLine(characters, currentCharacterIndex)
{
    //not sure if we want ratio to be based on current position (currentCharacterIndex + 1) or correctCharacterCount() (inside character.js);
    let currentPos = currentCharacterIndex + 1;

    let ratio = Math.ceil(roundingDistance * currentPos / characters.length) / roundingDistance; //ceiling it *should* make it always end up snapping to target distance regardless of prompt length
    let styleOpacity = Math.pow(maxOpacity * ratio, N);
    let Y = (1 - ratio) * startingDistance;

    nextLineP.style.opacity = styleOpacity;
    nextLineP.style.transform = `translate(0px, ${Y}ch)`;
    nextLineP.style.filter = `blur(${(1 - ratio) * initialBlur}px)`;
}