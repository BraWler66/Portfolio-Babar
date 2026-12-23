"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Driver, MAX_CONES, ROAD_HALF, TRACK, WORLD } from "@/lib/driver";

type Readout = { attempt: number; laps: number; best: number; cones: number };

const TICKS_LEARNING = 130; // physics ticks per second before the first lap
const TICKS_DRIVING = 75;
const FAST = 8;

function drawRoad(scale: number) {
  const layer = document.createElement("canvas");
  layer.width = Math.round(WORLD.width * scale);
  layer.height = Math.round(WORLD.height * scale);
  const g = layer.getContext("2d")!;
  g.scale(scale, scale);
  const path = new Path2D();
  TRACK.forEach((p, i) => (i ? path.lineTo(p.x, p.y) : path.moveTo(p.x, p.y)));
  path.closePath();
  g.lineJoin = "round";
  const stroke = (width: number, color: string, dash: number[] = []) => {
    g.setLineDash(dash);
    g.lineWidth = width;
    g.strokeStyle = color;
    g.stroke(path);
  };
  stroke(ROAD_HALF * 2 + 6, "#083a2b");
  stroke(ROAD_HALF * 2, "#262b2d");
  stroke(ROAD_HALF * 2 - 8, "#e9ede8");
  stroke(ROAD_HALF * 2 - 11, "#262b2d");
  stroke(3.2, "#f7c600", [20, 16]);

  // Start line
  const a = TRACK[0], b = TRACK[2];
  g.save();
  g.translate(a.x, a.y);
  g.rotate(Math.atan2(b.y - a.y, b.x - a.x));
  const size = (ROAD_HALF * 2 - 12) / 8;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 2; c++) {
    g.fillStyle = (r + c) % 2 ? "#262b2d" : "#ffffff";
    g.fillRect(-26 + c * size, -ROAD_HALF + 6 + r * size, size, size);
  }
  g.restore();
  return layer;
}

function draw(g: CanvasRenderingContext2D, road: HTMLCanvasElement, d: Driver, scale: number) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, g.canvas.width, g.canvas.height);
  g.drawImage(road, 0, 0);
  g.scale(scale, scale);

  // Where it has crashed so far
  g.strokeStyle = "rgba(255,122,89,.75)";
  g.lineWidth = 2.4;
  for (const c of d.crashes) {
    g.beginPath();
    g.moveTo(c.x - 4, c.y - 4); g.lineTo(c.x + 4, c.y + 4);
    g.moveTo(c.x + 4, c.y - 4); g.lineTo(c.x - 4, c.y + 4);
    g.stroke();
  }

  g.lineWidth = 4;
  g.lineCap = "round";
  for (let i = 1; i < d.trail.length; i++) {
    g.strokeStyle = `rgba(247,198,0,${(i / d.trail.length) * 0.55})`;
    g.beginPath();
    g.moveTo(d.trail[i - 1].x, d.trail[i - 1].y);
    g.lineTo(d.trail[i].x, d.trail[i].y);
    g.stroke();
  }

  const disc = (x: number, y: number, r: number, color: string) => {
    g.fillStyle = color;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  };
  for (const c of d.cones) {
    g.fillStyle = "#b8400f";
    g.fillRect(c.x - 10, c.y - 10, 20, 20);
    disc(c.x, c.y, 8, "#ff6b1f");
    disc(c.x, c.y, 4.6, "#fff");
    disc(c.x, c.y, 2.4, "#ff6b1f");
  }

  const { x, y, heading } = d.car;
  // The five distances it can sense: everything it knows about the world
  g.lineWidth = 1.4;
  g.strokeStyle = "rgba(255,255,255,.5)";
  Driver.rayAngles.forEach((angle, i) => {
    const ex = x + Math.cos(heading + angle) * d.rays[i], ey = y + Math.sin(heading + angle) * d.rays[i];
    g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
    disc(ex, ey, 2.6, "#fff");
  });

  g.save();
  g.translate(x, y);
  g.rotate(heading);
  const box = (bx: number, by: number, w: number, h: number, r: number, color: string) => {
    g.fillStyle = color;
    g.beginPath(); g.roundRect(bx, by, w, h, r); g.fill();
  };
  for (const wx of [-13, 6]) for (const wy of [-11, 8]) box(wx, wy, 8, 3, 1, "#0c0f10");
  box(-19, -9.5, 38, 19, 5, "#f7c600");
  box(3, -7, 7, 14, 2, "#1b2123");
  box(-14, -6.5, 5, 13, 2, "#1b2123");
  box(16, -8, 3, 4, 1, "#fff");
  box(16, 4, 3, 4, 1, "#fff");
  g.restore();
}

export default function TestTrack() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const driver = useRef<Driver | null>(null);
  const paint = useRef<() => void>(() => {});
  const fastRef = useRef(false);
  const [fast, setFast] = useState(false);
  const [running, setRunning] = useState(false);
  const [read, setRead] = useState<Readout>({ attempt: 1, laps: 0, best: 0, cones: 0 });

  const sync = useCallback(() => {
    const d = driver.current;
    if (!d) return;
    const next = { attempt: d.attempt, laps: d.laps, best: Math.min(100, Math.floor(d.best * 100)), cones: d.cones.length };
    setRead((old) => (old.attempt === next.attempt && old.laps === next.laps && old.best === next.best && old.cones === next.cones ? old : next));
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    const g = el.getContext("2d")!;
    const d = (driver.current ??= new Driver());
    let road: HTMLCanvasElement, scale = 1;
    paint.current = () => draw(g, road, d, scale);
    const fit = () => {
      scale = Math.max(0.2, (el.clientWidth * Math.min(devicePixelRatio, 2)) / WORLD.width);
      el.width = Math.round(WORLD.width * scale);
      el.height = Math.round(WORLD.height * scale);
      road = drawRoad(scale);
      paint.current();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setRunning(true);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const d = driver.current!;
    let frame = 0, last = 0, owed = 0, visible = true;
    const loop = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      owed += dt * (d.laps ? TICKS_DRIVING : TICKS_LEARNING) * (fastRef.current ? FAST : 1);
      while (owed >= 1) { d.step(); owed--; }
      paint.current();
      sync();
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) { last = 0; frame = requestAnimationFrame(loop); }
    });
    io.observe(canvas.current!);
    frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); io.disconnect(); };
  }, [running, sync]);

  const place = (x: number, y: number) => {
    const ok = driver.current!.addCone(x, y);
    if (ok) { paint.current(); sync(); }
    return ok;
  };

  const onTrack = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    place(((e.clientX - box.left) / box.width) * WORLD.width, ((e.clientY - box.top) / box.height) * WORLD.height);
  };

  const dropAnywhere = () => {
    for (let i = 0; i < 80; i++) {
      const p = TRACK[Math.floor(Math.random() * TRACK.length)];
      if (place(p.x + (Math.random() - 0.5) * 50, p.y + (Math.random() - 0.5) * 50)) return;
    }
  };

  const status = !running
    ? "Press play to let it drive."
    : read.laps === 0
      ? "It has never seen this road. Every crash teaches it something."
      : read.cones
        ? "Nobody told it about cones. It steers by what it senses, and learns from the ones it hits."
        : "It worked the road out. Tap the road to put a cone in its way.";

  return (
    <div className="track">
      <canvas
        ref={canvas}
        width={WORLD.width}
        height={WORLD.height}
        onClick={onTrack}
        role="img"
        aria-label="A small yellow car on a looping road, learning to drive by trial and error"
      />
      <div className="track-panel">
        <dl className="track-read">
          <div><dt>Attempt</dt><dd>{read.attempt}</dd></div>
          <div><dt>Laps</dt><dd>{read.laps}</dd></div>
          <div><dt>Best run</dt><dd>{read.laps ? "Full lap" : `${read.best}%`}</dd></div>
        </dl>
        <p className="track-status">{status}</p>
        <div className="track-controls">
          <button type="button" onClick={() => setRunning(!running)}>{running ? "Pause" : "Play"}</button>
          <button type="button" onClick={() => { fastRef.current = !fast; setFast(!fast); }}>{fast ? "Normal speed" : "Speed up"}</button>
          <button type="button" onClick={dropAnywhere} disabled={read.cones >= MAX_CONES}>Drop a cone</button>
          <button type="button" onClick={() => { driver.current!.forget(); paint.current(); sync(); }}>Wipe its memory</button>
        </div>
      </div>
    </div>
  );
}
