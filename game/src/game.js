// Rules for the lantern hunt: find six changes in three original scenes.
import { SCENES } from './scenes.js';
import { makeRenderer } from './render.js';
import { playFind, playMiss, playHint, playWin } from './audio.js';

export class LanternGame {
  constructor(root) {
    this.view = makeRenderer(root);
    this.sceneIndex = 0;
    this.found = new Set();
    this.hintsLeft = 3;
    this.hintId = null;
    this.elapsed = 0;
    this.hintTimer = null;
    this.shotMode = false;
    this.startedAt = performance.now();
    this.applyShot();
    this.bind();
    this.view.paint(this);
    if (!this.shotMode) this.startClock();
  }

  // A screenshot query only freezes a real rendered frame; it does not add a fake game mode.
  applyShot() {
    const q = new URLSearchParams(location.search);
    if (!q.has('scene') && !q.has('found') && !q.has('time')) return;
    this.shotMode = true;
    this.sceneIndex = Math.min(SCENES.length - 1, Math.max(0, (Number(q.get('scene')) || 1) - 1));
    const count = Math.max(0, Math.min(6, Number(q.get('found')) || 0));
    const diffs = SCENES[this.sceneIndex].differences;
    for (let i = 0; i < count; i++) this.found.add(diffs[i].id);
    this.elapsed = Number(q.get('time')) || 0;
    if (q.has('hint')) this.hintId = diffs[Math.min(diffs.length - 1, Number(q.get('hint')) - 1)].id;
    this.view.els.tip.textContent = '潮汐灯塔 · 找出两幅场景之间的六处不同';
  }

  startClock() {
    this.clock = window.setInterval(() => {
      if (this.found.size < SCENES[this.sceneIndex].differences.length) {
        this.elapsed = (performance.now() - this.startedAt) / 1000;
        this.view.paint(this);
      }
    }, 1000);
  }

  bind() {
    this.view.right.addEventListener('click', (event) => {
      if (this.shotMode) return;
      const p = this.view.pointOf(event, this.view.right);
      const diffs = SCENES[this.sceneIndex].differences;
      const hit = diffs.find((d) => !this.found.has(d.id) && Math.hypot(d.x - p.x, d.y - p.y) < 26);
      if (!hit) {
        playMiss();
        this.view.els.tip.textContent = '这里看起来一样——换个细节再找找。';
        return;
      }
      this.found.add(hit.id);
      this.hintId = null;
      playFind();
      this.view.els.tip.textContent = '找到一处！' + (SCENES[this.sceneIndex].differences.length - this.found.size) + ' 处仍藏在潮影里。';
      this.view.paint(this);
      if (this.found.size === diffs.length) this.finishScene();
    });
    this.view.els.hint.addEventListener('click', () => this.useHint());
    this.view.els.next.addEventListener('click', () => this.nextScene());
    rootQuery('restartBtn').addEventListener('click', () => this.restart());
    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (key === 'h') this.useHint();
      if (key === 'n' && !this.view.els.next.hidden) this.nextScene();
      if (key === 'r') this.restart();
    });
  }

  useHint() {
    if (this.shotMode || this.hintsLeft === 0) return;
    const next = SCENES[this.sceneIndex].differences.find((d) => !this.found.has(d.id));
    if (!next) return;
    this.hintsLeft -= 1;
    this.hintId = next.id;
    playHint();
    this.view.els.tip.textContent = '灯塔扫过一处未解的 discrepant——看右侧的光圈。';
    this.view.paint(this);
    window.clearTimeout(this.hintTimer);
    this.hintTimer = window.setTimeout(() => {
      this.hintId = null;
      this.view.paint(this);
    }, 2600);
  }

  finishScene() {
    playWin();
    this.view.els.tip.textContent = this.sceneIndex === SCENES.length - 1
      ? '三幕全清！灯塔今夜为你而亮。'
      : '这一幕清完了，去下一幕看更深的夜色。';
    this.view.paint(this);
  }

  nextScene() {
    if (this.sceneIndex >= SCENES.length - 1) { this.restart(); return; }
    this.sceneIndex += 1;
    this.found.clear();
    this.hintId = null;
    this.startedAt = performance.now();
    this.elapsed = 0;
    this.view.els.tip.textContent = '新的一幕开始：仔细比较两幅场景。';
    this.view.paint(this);
  }

  restart() {
    this.sceneIndex = 0;
    this.found.clear();
    this.hintsLeft = 3;
    this.hintId = null;
    this.elapsed = 0;
    this.startedAt = performance.now();
    this.view.els.tip.textContent = '点击右图中与左图不同的地方。键盘：H 提示 · N 下一幕 · R 重开';
    this.view.paint(this);
  }
}

function rootQuery(id) { return document.getElementById(id); }
