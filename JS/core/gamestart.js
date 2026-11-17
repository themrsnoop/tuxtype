import { BeginTimer } from './timer.js';
import { initializeCaret } from '../misc/caret.js';
import { tickStart, updateWPMLog} from './tick.js';

//called on the first input press (right now js on browser refresh.)
export function StartGame() {
    BeginTimer();
    initializeCaret();
    tickStart();
    updateWPMLog();
}