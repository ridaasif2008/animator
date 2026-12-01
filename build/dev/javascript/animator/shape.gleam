//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

import gleam/float
import gleam/int
import gleam/list

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  ColorLine(start: Point, end: Point, color: String)

  /// Outline circle using the app's default stroke color.
  Circle(center: Point, radius: Float)
  /// Outline circle with an explicit CSS color.
  ColorCircle(center: Point, radius: Float, color: String)
  /// Filled circle with an explicit CSS color.
  FillCircle(center: Point, radius: Float, color: String)

  /// Outline polygon from a vertex list (closed automatically).
  Polygon(points: List(Point))
  ColorPolygon(points: List(Point), color: String)
  FillPolygon(points: List(Point), color: String)

  /// Regular n-gon (kept alongside freeform Polygon).
  RegularPolygon(
    center: Point,
    sides: Int,
    radius: Float,
    rotation_deg: Float,
    color: String,
  )
  FillRegularPolygon(
    center: Point,
    sides: Int,
    radius: Float,
    rotation_deg: Float,
    color: String,
  )

  /// Outline arc using the default stroke color.
  Arc(center: Point, radius: Float, start_deg: Float, end_deg: Float)
  ColorArc(
    center: Point,
    radius: Float,
    start_deg: Float,
    end_deg: Float,
    color: String,
  )

  /// Open polyline (freehand stroke) — revealed along its length, not closed.
  ColorStroke(points: List(Point), color: String)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}

@external(javascript, "./math_ffi.mjs", "sin")
fn sin(radians: Float) -> Float

@external(javascript, "./math_ffi.mjs", "cos")
fn cos(radians: Float) -> Float

const deg_to_rad = 0.017453292519943295

/// CSS color for a shape, or `default` when the shape has none of its own.
pub fn color_of(shape: Shape, default: String) -> String {
  case shape {
    Line(_, _) -> default
    ColorLine(_, _, color) -> color
    Circle(_, _) -> default
    ColorCircle(_, _, color) -> color
    FillCircle(_, _, color) -> color
    Polygon(_) -> default
    ColorPolygon(_, color) -> color
    FillPolygon(_, color) -> color
    RegularPolygon(_, _, _, _, color) -> color
    FillRegularPolygon(_, _, _, _, color) -> color
    Arc(_, _, _, _) -> default
    ColorArc(_, _, _, _, color) -> color
    ColorStroke(_, color) -> color
  }
}

/// True when the shape should be filled rather than stroked.
pub fn is_filled(shape: Shape) -> Bool {
  case shape {
    FillCircle(_, _, _) -> True
    FillPolygon(_, _) -> True
    FillRegularPolygon(_, _, _, _, _) -> True
    _ -> False
  }
}

/// Polyline approximation of a shape for the canvas reveal animator.
pub fn points_of(shape: Shape) -> List(Point) {
  case shape {
    Line(a, b) -> [a, b]
    ColorLine(a, b, _) -> [a, b]
    Circle(center, radius) -> circle_ring(center, radius)
    ColorCircle(center, radius, _) -> circle_ring(center, radius)
    FillCircle(center, radius, _) -> circle_ring(center, radius)
    Polygon(points) -> close_ring(points)
    ColorPolygon(points, _) -> close_ring(points)
    FillPolygon(points, _) -> close_ring(points)
    RegularPolygon(center, sides, radius, rotation_deg, _) ->
      polygon_points(center, sides, radius, rotation_deg)
    FillRegularPolygon(center, sides, radius, rotation_deg, _) ->
      polygon_points(center, sides, radius, rotation_deg)
    Arc(center, radius, start_deg, end_deg) ->
      arc_points(center, radius, start_deg, end_deg)
    ColorArc(center, radius, start_deg, end_deg, _) ->
      arc_points(center, radius, start_deg, end_deg)
    ColorStroke(points, _) -> points
  }
}

/// Rotate `point` around `around` by `degrees` (counterclockwise).
pub fn rotate_point(point: Point, around: Point, degrees: Float) -> Point {
  let rad = degrees *. deg_to_rad
  let dx = point.x -. around.x
  let dy = point.y -. around.y
  Point(
    around.x +. dx *. cos(rad) -. dy *. sin(rad),
    around.y +. dx *. sin(rad) +. dy *. cos(rad),
  )
}

fn circle_ring(center: Point, radius: Float) -> List(Point) {
  arc_points(center, radius, 0.0, 360.0) |> close_ring
}

fn close_ring(pts: List(Point)) -> List(Point) {
  case pts {
    [] -> []
    [first, ..] ->
      case list.last(pts) {
        Ok(last) if last.x == first.x && last.y == first.y -> pts
        _ -> list.append(pts, [first])
      }
  }
}

fn arc_points(
  center: Point,
  radius: Float,
  start_deg: Float,
  end_deg: Float,
) -> List(Point) {
  let abs_span = float.absolute_value(end_deg -. start_deg)
  let segments = int.max(8, float.round(abs_span /. 6.0))
  list.map(range_to(segments), fn(i) {
    let t = int.to_float(i) /. int.to_float(segments)
    let deg = start_deg +. { end_deg -. start_deg } *. t
    let rad = deg *. deg_to_rad
    Point(center.x +. radius *. cos(rad), center.y +. radius *. sin(rad))
  })
}

fn polygon_points(
  center: Point,
  sides: Int,
  radius: Float,
  rotation_deg: Float,
) -> List(Point) {
  let n = int.clamp(sides, min: 3, max: 48)
  let step = 360.0 /. int.to_float(n)
  let pts =
    list.map(range_to(n - 1), fn(i) {
      let deg = rotation_deg +. step *. int.to_float(i)
      let rad = deg *. deg_to_rad
      Point(center.x +. radius *. cos(rad), center.y +. radius *. sin(rad))
    })
  close_ring(pts)
}

/// Inclusive range 0..=n as a list.
fn range_to(n: Int) -> List(Int) {
  case n < 0 {
    True -> []
    False -> range_to_acc(n, [])
  }
}

fn range_to_acc(i: Int, acc: List(Int)) -> List(Int) {
  case i < 0 {
    True -> acc
    False -> range_to_acc(i - 1, [i, ..acc])
  }
}
