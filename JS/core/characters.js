import { randMand } from '../data/linux_gacha.js';
import { update_meaning } from '../data/linux_meaning.js';
import { updateCaretPosition } from '../misc/caret.js';

import { logCharacter, logCMDS, unLogCharacter } from './tick.js';
import { get_current_data, update_data } from "../misc/distro_selector.js";
import { renderNextLine } from "../misc/newline.js";

import * as std from '../libs/iostream.js'; //should auto import every function like "std.isValidIndex"

let keyContainer;

const char_state = {
    Incorrect: 'incorrect',
    Correct: 'correct',
    Pending: 'pending'
}


const current_char_array = {
    charray:
    [
        {char:'p', real: null, state: char_state.Pending},
        {char:'l', real: null, state: char_state.Pending},
        {char:'a', real: null, state: char_state.Pending},
        {char:'c', real: null, state: char_state.Pending},
        {char:'e', real: null, state: char_state.Pending},
        {char:'h', real: null, state: char_state.Pending},
        {char:'o', real: null, state: char_state.Pending},
        {char:'l', real: null, state: char_state.Pending},
        {char:'d', real: null, state: char_state.Pending},
        {char:'e', real: null, state: char_state.Pending},
        {char:'r', real: null, state: char_state.Pending}
    ],
    press_down: null,
    let_up: null
}

export const characters = current_char_array.charray;

// random helpers
function updateCharacterArray(c) {
    const newCharacterObject = { char: c, real: null, state: char_state.Pending };
    characters.push(newCharacterObject);
}

// ALSO updates the charArray bc the enum was never actually being updated from .Pending!
function updateSpanClass(span, classString)
{
    // spanStuff
    span.className = "";
    span.classList.add(classString);
}

function updateCharacterState(index, enumString)
{
    if (!std.isValidIndex(characters, index)) return;

    switch (enumString.toLowerCase()) {
        case "pending":
            characters[index].state = char_state.Pending;
            break;
        case "correct":
            characters[index].state = char_state.Correct;
            break;
        case "incorrect":
            characters[index].state = char_state.Incorrect;
            break;
        default:
            break;
    }
}


function correctCharacterCount()
{
    let n = 0;
    characters.forEach(c => {
        if (c.state == char_state.Correct) n += 1;
    });
    return n;
}

// permanent function that randomly fills the character array on page reload.
function generateText()
{
    const nextPromptP = document.getElementById("nextPrompt");
    nextPromptP.style.opacity = 0; //resets`
    let promptText;

    if (nextPromptP.innerHTML == "") promptText = randMand(get_current_data());
    else promptText = nextPromptP.innerHTML;

    nextPromptP.innerHTML = randMand(get_current_data()); // returns string
    characters.length = 0;
    for (const letter of promptText) {
        updateCharacterArray(letter);
    }
    // adds a space per word
    update_meaning(promptText)
    updateCharacterArray(" ");
    renderContainer();
}


function renderContainer()
{
    keyContainer = document.getElementById("letterContainer");
    keyContainer.innerHTML = ""; // thomas you naughty dog why did you not do this | whoops
    characters.forEach(character => {
        let newLetter = document.createElement('span');
        newLetter.innerHTML = character.char;
        updateSpanClass(newLetter, "pending")
        keyContainer.appendChild(newLetter);
    });
}

let currentCharacterIndex = 0;
let currentCharacter;
function updateCharacterIndex(modifier) { currentCharacterIndex = Math.max((currentCharacterIndex + modifier), 0); }

//just  if (keyname == "ArrowLeft" || keyname == "Backspace") | called in input.js
export function NegativeInput()
{
    updateCharacterIndex(-1);
    if (characters[currentCharacterIndex].state === 'correct') {
        unLogCharacter();
    }
    currentCharacter = keyContainer.children[currentCharacterIndex];
    updateSpanClass(currentCharacter, "pending");
    updateCharacterState(currentCharacterIndex, "pending");
    updateCaretPosition(currentCharacterIndex);
    renderNextLine(characters, currentCharacterIndex);
}

export function PositiveInput(currentKey)
{
    //terry davis move
    if (currentKey.length !== 1 || !std.isValidIndex(characters, currentCharacterIndex)) return;

    currentCharacter = keyContainer.children[currentCharacterIndex];
    let correctCharacter = characters[currentCharacterIndex].char;

    if (correctCharacter == currentKey)
    {
        updateSpanClass(currentCharacter, "correct");
        updateCharacterState(currentCharacterIndex, "correct");
        logCharacter()
    }
    else
    {
        updateSpanClass(currentCharacter, "incorrect");
        updateCharacterState(currentCharacterIndex, "incorrect");
    }

    renderNextLine(characters, currentCharacterIndex);
    updateCharacterIndex(1);
    updateCaretPosition(currentCharacterIndex);
}

export function new_line(){
    generateText();
    updateCharacterIndex(-Number.MAX_SAFE_INTEGER);
    updateCaretPosition(currentCharacterIndex);
    logCMDS();
}

export function load()
{
    generateText();
    updateCaretPosition(currentCharacterIndex); // place caret on the first character
    update_data();
}

load();

// updates caret position on window resize
window.addEventListener('resize', updateCaretPosition);