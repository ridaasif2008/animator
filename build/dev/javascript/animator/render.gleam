//// Convert each shape into a list of points called a RenderPath.

import shape.{type Path}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, fill flag, and the start and end times
/// (in tenths of a second) between which the reveal runs — so the renderer's
/// clock needs no shape knowledge.
pub type RenderPath {
  RenderPath(
    points: List(shape.Point),
    thickness: Float,
    color: String,
    filled: Bool,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start and begin playing the reveal.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

/// Jump to the finished frame and freeze playback (static editing).
@external(javascript, "./canvas.mjs", "seekToEnd")
pub fn seek_to_end() -> Nil

/// Register a click handler that receives world-coordinate integers (x, y)
/// when the user clicks the animation canvas (Creative Studio placement).
@external(javascript, "./canvas.mjs", "setWorldClickHandler")
pub fn set_world_click_handler(handler: fn(Int, Int) -> Nil) -> Nil

/// "place" for click tools, "draw" for freehand strokes.
@external(javascript, "./canvas.mjs", "setInteractionMode")
pub fn set_interaction_mode(mode: String) -> Nil

/// Called with parallel x/y int lists when a freehand stroke finishes.
@external(javascript, "./canvas.mjs", "setStrokeHandler")
pub fn set_stroke_handler(handler: fn(List(Int), List(Int)) -> Nil) -> Nil

/// When true, playback restarts at the end instead of freezing.
@external(javascript, "./canvas.mjs", "setLoopPlayback")
pub fn set_loop_playback(enabled: Bool) -> Nil

/// When true, draw a graph-paper grid behind the artwork.
@external(javascript, "./canvas.mjs", "setGridOverlay")
pub fn set_grid_overlay(enabled: Bool) -> Nil

pub fn render_path(path: Path, default_color: String) -> RenderPath {
  RenderPath(
    shape.points_of(path.shape),
    path.thickness,
    shape.color_of(path.shape, default_color),
    shape.is_filled(path.shape),
    path.start,
    path.end,
  )
}
