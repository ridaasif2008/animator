//# sourceMappingURL=render.mjs.map
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  seekToEnd as seek_to_end,
  setWorldClickHandler as set_world_click_handler,
  setInteractionMode as set_interaction_mode,
  setStrokeHandler as set_stroke_handler,
  setLoopPlayback as set_loop_playback,
  setGridOverlay as set_grid_overlay,
} from "./canvas.mjs";
import { CustomType as $CustomType } from "./gleam.mjs";
import * as $shape from "./shape.mjs";

export {
  reset_clock,
  seek_to_end,
  set_drawing,
  set_grid_overlay,
  set_interaction_mode,
  set_loop_playback,
  set_speed,
  set_stroke_handler,
  set_world_click_handler,
};

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, filled, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.filled = filled;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, filled, start, end) =>
  new RenderPath(points, thickness, color, filled, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$filled = (value) => value.filled;
export const RenderPath$RenderPath$3 = (value) => value.filled;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$4 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$5 = (value) => value.end;

export function render_path(path, default_color) {
  return new RenderPath(
    $shape.points_of(path.shape),
    path.thickness,
    $shape.color_of(path.shape, default_color),
    $shape.is_filled(path.shape),
    path.start,
    path.end,
  );
}
