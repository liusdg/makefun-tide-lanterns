// Painting and HUD updates live here; game.js owns the rules.
import { SCENES, drawScene } from './scenes.js';

export function makeRenderer(root) {
  const left = root.querySelector('#leftCanvas');
  const right = root.querySelector('#rightCanvas');
  const els = {
    scene: root.querySelector('#sceneLabel'),
    remaining: root.querySelector('#remaining'),
    timer: root.querySelector('#timer'),
    hints: root.querySelector('#hints'),
    tip: root.querySelector('#tip'),
    progress: root.querySelector('#progressFill'),
    next: root.querySelector('#nextBtn'),
    hint: root.querySelector('#hintBtn'),
  };
  const ctxLeft = left.getContext('2d');
  const ctxRight = right.getContext('2d');

  function clock(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function paint(state) {
    drawScene(ctxLeft, state.sceneIndex, 0, state.found, null);
    drawScene(ctxRight, state.sceneIndex, 1, state.found, state.hintId);
    const total = SCENES[state.sceneIndex].differences.length;
    const leftCount = total - state.found.size;
    els.scene.textContent = (state.sceneIndex + 1) + ' / ' + SCENES.length + ' · ' + SCENES[state.sceneIndex].name;
    els.remaining.textContent = String(leftCount);
    els.timer.textContent = clock(state.elapsed);
    els.hints.textContent = String(state.hintsLeft);
    els.progress.style.width = Math.round((state.found.size / total) * 100) + '%';
    els.next.hidden = leftCount !== 0;
    els.hint.disabled = state.hintsLeft === 0 || leftCount === 0;
  }

  function pointOf(event, canvas) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  return { right, els, paint, pointOf };
}
