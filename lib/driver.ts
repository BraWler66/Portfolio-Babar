/**
 * A small Q-learning driver. Same three actions and the same reward idea as the
 * CARLA project (steer left, straight, right; a crash costs 200), but it sees
 * five distance readings instead of camera frames, so it learns in seconds.
 */
export const WORLD = { width: 960, height: 540 };
export const ROAD_HALF = 40;
const CELL = 4;
const SPEED = 4.2;
const STEER = 0.105;
const HOLD = 4; // physics ticks per decision
const RAYS = [-1.15, -0.5, 0, 0.5, 1.15];
const NEAR = [26, 58];
const RANGE = 130;
const CONE_RADIUS = 8;
export const MAX_CONES = 5;

type Point = { x: number; y: number };

const CONTROL: Point[] = [
  { x: 150, y: 120 }, { x: 330, y: 78 }, { x: 480, y: 150 }, { x: 640, y: 82 }, { x: 830, y: 118 },
  { x: 880, y: 270 }, { x: 790, y: 420 }, { x: 640, y: 372 }, { x: 510, y: 300 }, { x: 390, y: 372 },
  { x: 300, y: 462 }, { x: 130, y: 430 }, { x: 80, y: 270 },
];

function spline(points: Point[], per = 28): Point[] {
  const out: Point[] = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [points[(i + n - 1) % n], points[i], points[(i + 1) % n], points[(i + 2) % n]];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      const f = (p: number, q: number, r: number, s: number) =>
        0.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t2 + (3 * q - p - 3 * r + s) * t3);
      out.push({ x: f(a.x, b.x, c.x, d.x), y: f(a.y, b.y, c.y, d.y) });
    }
  }
  return out;
}

export const TRACK = spline(CONTROL);

const COLS = Math.ceil(WORLD.width / CELL), ROWS = Math.ceil(WORLD.height / CELL);

/** For every grid cell: is it road, and how far round the lap is it? */
function buildGrid() {
  const nearest = new Int16Array(COLS * ROWS).fill(-1);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = (c + 0.5) * CELL, y = (r + 0.5) * CELL;
    let best = ROAD_HALF * ROAD_HALF, at = -1;
    for (let i = 0; i < TRACK.length; i++) {
      const d = (TRACK[i].x - x) ** 2 + (TRACK[i].y - y) ** 2;
      if (d < best) { best = d; at = i; }
    }
    nearest[r * COLS + c] = at;
  }
  return nearest;
}

export type Car = { x: number; y: number; heading: number };

export class Driver {
  car: Car = { x: 0, y: 0, heading: 0 };
  rays: number[] = RAYS.map(() => RANGE);
  trail: Point[] = [];
  crashes: Point[] = [];
  cones: Point[] = [];
  attempt = 1;
  laps = 0;
  best = 0; // furthest distance in one attempt, in laps
  progress = 0;

  private grid = buildGrid();
  private blocked = new Uint8Array(COLS * ROWS);
  private q = new Float32Array(3 ** RAYS.length * 3);
  private epsilon = 0.25;
  private state = 0;
  private action = 1;
  private tick = 0;
  private at = 0;
  private random: () => number;

  constructor(random: () => number = Math.random) {
    this.random = random;
    this.place();
  }

  static get rayAngles() { return RAYS; }

  forget() {
    this.q.fill(0);
    this.epsilon = 0.25;
    this.crashes = [];
    this.clearCones();
    this.attempt = 1;
    this.laps = 0;
    this.best = 0;
    this.place();
  }

  private cell(x: number, y: number) {
    if (x < 0 || y < 0 || x >= WORLD.width || y >= WORLD.height) return -1;
    const i = Math.floor(y / CELL) * COLS + Math.floor(x / CELL);
    return this.blocked[i] ? -1 : this.grid[i];
  }

  /** Put a cone on the road. Returns false if it can't go there. */
  addCone(x: number, y: number) {
    const start = TRACK[0];
    if (this.cones.length >= MAX_CONES || this.cell(x, y) < 0) return false;
    if (Math.hypot(x - start.x, y - start.y) < 110) return false;
    if (Math.hypot(x - this.car.x, y - this.car.y) < 50) return false;
    if (this.cones.some((c) => Math.hypot(x - c.x, y - c.y) < 90)) return false;
    this.cones.push({ x, y });
    this.paintCones();
    return true;
  }

  clearCones() {
    this.cones = [];
    this.paintCones();
  }

  private paintCones() {
    this.blocked.fill(0);
    for (const cone of this.cones) {
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (Math.hypot((c + 0.5) * CELL - cone.x, (r + 0.5) * CELL - cone.y) < CONE_RADIUS) this.blocked[r * COLS + c] = 1;
      }
    }
  }

  private place() {
    const a = TRACK[0], b = TRACK[2];
    this.car = { x: a.x, y: a.y, heading: Math.atan2(b.y - a.y, b.x - a.x) };
    this.at = 0;
    this.progress = 0;
    this.tick = 0;
    this.trail = [];
    this.state = this.look();
    this.action = this.choose();
  }

  private look() {
    let code = 0;
    RAYS.forEach((angle, i) => {
      const dx = Math.cos(this.car.heading + angle), dy = Math.sin(this.car.heading + angle);
      let d = 0;
      while (d < RANGE && this.cell(this.car.x + dx * d, this.car.y + dy * d) >= 0) d += CELL;
      this.rays[i] = d;
      code = code * 3 + (d < NEAR[0] ? 0 : d < NEAR[1] ? 1 : 2);
    });
    return code;
  }

  private choose() {
    if (this.random() < this.epsilon) return Math.floor(this.random() * 3);
    const o = this.state * 3;
    let pick = 1;
    for (const a of [0, 2]) if (this.q[o + a] > this.q[o + pick]) pick = a;
    return pick;
  }

  private learn(reward: number, next: number | null) {
    const i = this.state * 3 + this.action;
    const future = next === null ? 0 : Math.max(this.q[next * 3], this.q[next * 3 + 1], this.q[next * 3 + 2]);
    this.q[i] += 0.2 * (reward + 0.95 * future - this.q[i]);
  }

  /** One physics tick. */
  step() {
    const c = this.car;
    c.heading += (this.action - 1) * STEER;
    c.x += Math.cos(c.heading) * SPEED;
    c.y += Math.sin(c.heading) * SPEED;
    const here = this.cell(c.x, c.y);

    if (here < 0) {
      this.learn(-200, null);
      this.best = Math.max(this.best, this.progress);
      this.crashes.push({ x: c.x, y: c.y });
      if (this.crashes.length > 60) this.crashes.shift();
      this.attempt++;
      this.epsilon = Math.max(0.002, this.epsilon * 0.9);
      this.place();
      return;
    }

    let moved = here - this.at;
    if (moved > TRACK.length / 2) moved -= TRACK.length;
    if (moved < -TRACK.length / 2) moved += TRACK.length;
    this.at = here;
    const before = Math.floor(this.progress);
    this.progress += moved / TRACK.length;
    if (Math.floor(this.progress) > before && this.progress > 0) {
      this.laps++;
      this.epsilon *= 0.6;
    }
    this.best = Math.max(this.best, this.progress);

    if (++this.tick % HOLD) return;
    this.trail.push({ x: c.x, y: c.y });
    if (this.trail.length > 90) this.trail.shift();
    const next = this.look();
    this.learn(moved >= 0 ? (this.action === 1 ? 1 : 0.7) : -20, next);
    this.state = next;
    this.action = this.choose();
  }
}
