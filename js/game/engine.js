// ============ game/engine.js · 主循环 / 输入 / 摄像机 ============

export class Game {
  constructor(canvas, world) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.world = world;
    this.cam = { x: 0, y: 0, w: canvas.width, h: canvas.height };
    this.keys = new Set();
    this.running = false;
    this._last = 0;
    this._interactDown = false;
    this._bindInput();
  }

  _bindInput() {
    window.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
      this.keys.add(k);
      if (["e", "enter", " "].includes(k)) {
        if (!this._interactDown) this.world.tryInteract();
        this._interactDown = true;
      }
    });
    window.addEventListener("keyup", (e) => {
      const k = e.key.toLowerCase();
      this.keys.delete(k);
      if (["e", "enter", " "].includes(k)) this._interactDown = false;
    });
  }

  start() {
    if (this.running) return;
    this.running = true;
    this._last = performance.now();
    requestAnimationFrame(this._loop);
  }

  stop() {
    this.running = false;
  }

  _loop = (now) => {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this._last) / 1000);
    this._last = now;
    this.update(dt);
    this.render();
    requestAnimationFrame(this._loop);
  };

  update(dt) {
    const input = {
      left: this.keys.has("arrowleft") || this.keys.has("a"),
      right: this.keys.has("arrowright") || this.keys.has("d"),
      up: this.keys.has("arrowup") || this.keys.has("w"),
      down: this.keys.has("arrowdown") || this.keys.has("s"),
    };
    this.world.update(dt, input);

    // 摄像机跟随角色，限制在地图边界内
    const p = this.world.player;
    const mapW = this.world.map.width * 16;
    const mapH = this.world.map.height * 16;
    let cx = p.x + p.w / 2 - this.cam.w / 2;
    let cy = p.y + p.h / 2 - this.cam.h / 2;
    cx = Math.max(0, Math.min(mapW - this.cam.w, cx));
    cy = Math.max(0, Math.min(mapH - this.cam.h, cy));
    if (mapW < this.cam.w) cx = (mapW - this.cam.w) / 2;
    if (mapH < this.cam.h) cy = (mapH - this.cam.h) / 2;
    this.cam.x = cx;
    this.cam.y = cy;
  }

  render() {
    this.world.render(this.ctx, this.cam);
  }
}
