//// Drawing a program: call its draw function on the shape slider's value and
//// convert the list it returns into the Paths the animator renders.
////
//// The user's integers become the Float fields the geometry needs.

import errors.{type EvalError, BadDrawing, PathLimit}
import evaluator.{type GlobalFrame, type Value, VData, VInt, VList}
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import limits
import shape.{
  type Path, type Point, type Shape, Arc, Circle, ColorArc, ColorCircle,
  ColorLine, ColorPolygon, ColorStroke, FillCircle, FillPolygon,
  FillRegularPolygon, Line, Path, Point, Polygon, RegularPolygon,
}

/// Call the program's draw function on shape_slider, returning its list of
/// paths or the evaluation error, so the app can show failures.
pub fn try_draw(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(List(Path), EvalError) {
  case evaluator.run("draw", [VInt(shape_slider)], global) {
    Ok(VList(items)) ->
      // The step allowance bounds what evaluation can build, but the
      // renderer redraws every path each frame, so a finished drawing is
      // also capped.
      case list.length(items) > limits.path_limit {
        True -> Error(PathLimit)
        False -> list.try_map(items, to_path)
      }
    Ok(_) -> Error(BadDrawing("return value of draw is not a list"))
    Error(err) -> Error(err)
  }
}

fn to_path(v: Value) -> Result(Path, EvalError) {
  case v {
    VData("Path", [shape, VInt(start), VInt(end), VInt(thickness)]) -> {
      use s <- result.try(to_shape(shape))
      Ok(Path(
        s,
        int.to_float(start),
        int.to_float(end),
        int.to_float(thickness),
      ))
    }
    _ -> Error(BadDrawing("some element is not a well-formed path"))
  }
}

fn to_shape(v: Value) -> Result(Shape, EvalError) {
  case v {
    VData("Line", [start, end]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      Ok(Line(a, b))
    }
    VData("ColorLine", [start, end, VInt(color)]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      Ok(ColorLine(a, b, css_color(color)))
    }

    VData("Circle", [center, VInt(radius)]) -> {
      use c <- result.try(to_point(center))
      Ok(Circle(c, abs_float(radius)))
    }
    VData("ColorCircle", [center, VInt(radius), VInt(color)]) -> {
      use c <- result.try(to_point(center))
      Ok(ColorCircle(c, abs_float(radius), css_color(color)))
    }
    VData("FillCircle", [center, VInt(radius), VInt(color)]) -> {
      use c <- result.try(to_point(center))
      Ok(FillCircle(c, abs_float(radius), css_color(color)))
    }

    VData("Polygon", [points]) -> {
      use pts <- result.try(to_polygon_points(points))
      Ok(Polygon(pts))
    }
    VData("ColorPolygon", [points, VInt(color)]) -> {
      use pts <- result.try(to_polygon_points(points))
      Ok(ColorPolygon(pts, css_color(color)))
    }
    VData("FillPolygon", [points, VInt(color)]) -> {
      use pts <- result.try(to_polygon_points(points))
      Ok(FillPolygon(pts, css_color(color)))
    }
    VData("ColorStroke", [points, VInt(color)]) -> {
      use pts <- result.try(to_stroke_points(points))
      Ok(ColorStroke(pts, css_color(color)))
    }

    VData(
      "RegularPolygon",
      [center, VInt(sides), VInt(radius), VInt(rotation_deg), VInt(color)],
    ) -> {
      use c <- result.try(to_point(center))
      Ok(RegularPolygon(
        c,
        sides,
        abs_float(radius),
        int.to_float(rotation_deg),
        css_color(color),
      ))
    }
    VData(
      "FillRegularPolygon",
      [center, VInt(sides), VInt(radius), VInt(rotation_deg), VInt(color)],
    ) -> {
      use c <- result.try(to_point(center))
      Ok(FillRegularPolygon(
        c,
        sides,
        abs_float(radius),
        int.to_float(rotation_deg),
        css_color(color),
      ))
    }

    VData("Arc", [center, VInt(radius), VInt(start_deg), VInt(end_deg)]) -> {
      use c <- result.try(to_point(center))
      Ok(Arc(
        c,
        abs_float(radius),
        int.to_float(start_deg),
        int.to_float(end_deg),
      ))
    }
    VData(
      "ColorArc",
      [center, VInt(radius), VInt(start_deg), VInt(end_deg), VInt(color)],
    ) -> {
      use c <- result.try(to_point(center))
      Ok(ColorArc(
        c,
        abs_float(radius),
        int.to_float(start_deg),
        int.to_float(end_deg),
        css_color(color),
      ))
    }

    _ -> Error(BadDrawing("a Path's shape must be a recognized shape"))
  }
}

fn to_polygon_points(v: Value) -> Result(List(Point), EvalError) {
  case v {
    VList(items) -> {
      use pts <- result.try(list.try_map(items, to_point))
      case list.length(pts) < 3 {
        True -> Error(BadDrawing("a polygon needs at least 3 points"))
        False -> Ok(pts)
      }
    }
    _ -> Error(BadDrawing("polygon points must be a list of Points"))
  }
}

fn to_stroke_points(v: Value) -> Result(List(Point), EvalError) {
  case v {
    VList(items) -> {
      use pts <- result.try(list.try_map(items, to_point))
      case list.length(pts) < 2 {
        True -> Error(BadDrawing("a stroke needs at least 2 points"))
        False -> Ok(pts)
      }
    }
    _ -> Error(BadDrawing("stroke points must be a list of Points"))
  }
}

fn to_point(v: Value) -> Result(Point, EvalError) {
  case v {
    VData("Point", [VInt(x), VInt(y)]) ->
      Ok(Point(int.to_float(x), int.to_float(y)))
    _ -> Error(BadDrawing("expected a Point"))
  }
}

fn abs_float(n: Int) -> Float {
  int.to_float(int.absolute_value(n))
}

/// Pack a 0xRRGGBB int into a CSS hex color. Negative values wrap via bit mask.
fn css_color(packed: Int) -> String {
  let rgb = int.bitwise_and(packed, 0xFFFFFF)
  "#" <> pad6(int.to_base16(rgb) |> string.lowercase)
}

fn pad6(hex: String) -> String {
  let n = string.length(hex)
  case n >= 6 {
    True -> hex
    False -> pad6("0" <> hex)
  }
}
