// Entry point: attach the lantern hunt to the page.
import { LanternGame } from './game.js';

const game = new LanternGame(document.getElementById('app'));
window.lanternGame = game;
