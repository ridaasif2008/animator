import { toList } from "../prelude.mjs";

// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.


let canvas = null;
let ctx = null;
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;

const TENTHS_PER_SECOND = 10;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      filled: !!p.filled,
      start: p.start,
      end: p.end,
    });
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// When false, the clock is frozen (editing / finished frame). Animate turns it on.
let playbackActive = false;

// Jump the animation back to the start and start playing the reveal.
export function resetClock() {
  clock = 0;
  playbackActive = true;
}

// Jump to the finished frame and freeze — edits should not keep animating.
export function seekToEnd() {
  if (!drawing) return;
  const end = drawing.endClock;
  clock = end === Infinity ? clock : end;
  playbackActive = false;
}

// When true, finished drawings restart instead of freezing (Creative Studio).
let loopPlayback = false;

export function setLoopPlayback(enabled) {
  loopPlayback = !!enabled;
}

// Graph-paper overlay in world coordinates (Creative Studio).
let gridOverlay = false;

export function setGridOverlay(enabled) {
  gridOverlay = !!enabled;
}

// Creative Studio interaction: click-to-place, or free-draw drag strokes.
// mode: "place" | "draw"
let interactionMode = "place";
let worldClickHandler = null;
let strokeHandler = null; // (xs: number[], ys: number[]) => void
let clickBindTries = 0;
let draftStroke = null; // number[] flat [x0,y0,x1,y1,...] while drawing
let drawingStroke = false;

export function setInteractionMode(mode) {
  interactionMode = mode === "draw" ? "draw" : "place";
}

export function setWorldClickHandler(handler) {
  worldClickHandler = handler;
  bindCanvasInteraction();
}

export function setStrokeHandler(handler) {
  strokeHandler = handler;
  bindCanvasInteraction();
}

function eventToWorld(el, event) {
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  const x = Math.round(((event.clientX - rect.left) / rect.width - 0.5) * 1000);
  const y = Math.round(((event.clientY - rect.top) / rect.height - 0.5) * 1000);
  return [x, y];
}

function bindCanvasInteraction() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    if (clickBindTries++ < 120) requestAnimationFrame(bindCanvasInteraction);
    return;
  }
  clickBindTries = 0;
  if (el._studioBound) return;
  el._studioBound = true;
  el.style.cursor = "crosshair";

  el.addEventListener("click", (event) => {
    if (interactionMode !== "place" || !worldClickHandler) return;
    const pt = eventToWorld(el, event);
    if (!pt) return;
    worldClickHandler(pt[0], pt[1]);
  });

  el.addEventListener("mousedown", (event) => {
    if (interactionMode !== "draw" || event.button !== 0) return;
    const pt = eventToWorld(el, event);
    if (!pt) return;
    drawingStroke = true;
    draftStroke = [pt[0], pt[1]];
    event.preventDefault();
  });

  el.addEventListener("mousemove", (event) => {
    if (!drawingStroke || !draftStroke) return;
    const pt = eventToWorld(el, event);
    if (!pt) return;
    const n = draftStroke.length;
    const lx = draftStroke[n - 2];
    const ly = draftStroke[n - 1];
    // Skip tiny jitter so strokes stay manageable.
    if (Math.hypot(pt[0] - lx, pt[1] - ly) < 8) return;
    draftStroke.push(pt[0], pt[1]);
  });

  const endStroke = () => {
    if (!drawingStroke) return;
    drawingStroke = false;
    const pts = draftStroke;
    draftStroke = null;
    if (!pts || pts.length < 4 || !strokeHandler) return;
    const xs = [];
    const ys = [];
    for (let i = 0; i < pts.length; i += 2) {
      xs.push(pts[i]);
      ys.push(pts[i + 1]);
    }
    strokeHandler(toList(xs), toList(ys));
  };

  el.addEventListener("mouseup", endStroke);
  el.addEventListener("mouseleave", endStroke);
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // Advance the reveal clock only while Animate playback is active. Edits call
  // seekToEnd, which freezes on the finished frame until Animate is pressed again.
  if (!drawing) {
    requestAnimationFrame(frame);
    return;
  }
  if (playbackActive) {
    clock += dt * rate * TENTHS_PER_SECOND;
    const end = drawing.endClock;
    if (loopPlayback && end !== Infinity && end > 0 && rate !== 0) {
      // Hold the finished frame (u === 1) for one tick before wrapping so fills
      // and completed strokes are actually visible.
      if (rate > 0 && clock > end) {
        clock = 0;
      } else if (rate < 0 && clock < 0) {
        clock = end;
      } else {
        clock = clamp(clock, 0, end);
      }
    } else {
      clock = clamp(clock, 0, end);
      // Freeze when the reveal finishes so further edits stay static.
      if (end !== Infinity && rate > 0 && clock >= end) {
        playbackActive = false;
      } else if (end !== Infinity && rate < 0 && clock <= 0) {
        playbackActive = false;
      }
    }
  }
  render();
  requestAnimationFrame(frame);
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
  }
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  if (gridOverlay) drawGrid();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      drawUpToU(p, u);
    }
  }
  // Live free-draw preview (world coordinates, same transform as paths).
  if (draftStroke && draftStroke.length >= 4) {
    ctx.beginPath();
    ctx.moveTo(draftStroke[0], draftStroke[1]);
    for (let i = 2; i < draftStroke.length; i += 2) {
      ctx.lineTo(draftStroke[i], draftStroke[i + 1]);
    }
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#cfe3ff";
    ctx.stroke();
  }
}

// Graph paper in the ±500 world box: minor every 50, major every 100, axes darker.
function drawGrid() {
  const lo = -500;
  const hi = 500;
  const minor = 50;
  const major = 100;
  ctx.save();
  ctx.lineCap = "butt";
  ctx.lineJoin = "miter";
  for (let v = lo; v <= hi; v += minor) {
    const isAxis = v === 0;
    const isMajor = v % major === 0;
    ctx.beginPath();
    ctx.moveTo(v, lo);
    ctx.lineTo(v, hi);
    ctx.moveTo(lo, v);
    ctx.lineTo(hi, v);
    if (isAxis) {
      ctx.strokeStyle = "rgba(180, 190, 220, 0.55)";
      ctx.lineWidth = 2.5;
    } else if (isMajor) {
      ctx.strokeStyle = "rgba(120, 130, 170, 0.35)";
      ctx.lineWidth = 1.5;
    } else {
      ctx.strokeStyle = "rgba(90, 100, 140, 0.2)";
      ctx.lineWidth = 1;
    }
    ctx.stroke();
  }
  ctx.restore();
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }
  ctx.lineWidth = Math.max(1, p.thickness);
  if (p.filled) {
    // Fill the revealed region as it grows (not only at u === 1). Waiting for
    // u >= 1 fails with auto-loop, which resets the clock the instant a path
    // finishes and often skips the filled frame entirely.
    ctx.closePath();
    ctx.fillStyle = p.color;
    ctx.fill();
    ctx.strokeStyle = p.color;
    ctx.stroke();
  } else {
    ctx.strokeStyle = p.color;
    ctx.stroke();
  }
}

