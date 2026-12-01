//// Interactive Creative Studio helpers: tool choices, named colors, and
//// generating a draw() program from shapes the user places on the canvas.

import gleam/dynamic/decode
import gleam/int
import gleam/json
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/string

pub type Tool {
  ToolLine
  ToolCircle
  ToolTriangle
  ToolSquare
  ToolRegular
  ToolArc
  ToolFree
  /// Click existing pieces to select and edit them.
  ToolSelect
}

pub type Piece {
  Piece(
    tool: Tool,
    x: Int,
    y: Int,
    /// Named color binding, e.g. "purple".
    color: String,
    filled: Bool,
    /// Base size at placement; shape_slider morphs this live in generated code.
    size: Int,
    /// Side count for ngon (ignored by other tools).
    sides: Int,
    /// World-coordinate polyline for free-draw strokes.
    stroke: List(#(Int, Int)),
  )
}

pub const color_names = [
  "red", "orange", "yellow", "green", "blue", "purple", "pink", "cyan", "white",
  "black",
]

pub fn tool_label(tool: Tool) -> String {
  case tool {
    ToolLine -> "line"
    ToolCircle -> "circle"
    ToolTriangle -> "triangle"
    ToolSquare -> "square"
    ToolRegular -> "ngon"
    ToolArc -> "arc"
    ToolFree -> "free"
    ToolSelect -> "select"
  }
}

pub fn parse_tool(raw: String) -> Tool {
  case raw {
    "line" -> ToolLine
    "circle" -> ToolCircle
    "triangle" -> ToolTriangle
    "square" -> ToolSquare
    "ngon" -> ToolRegular
    "arc" -> ToolArc
    "free" -> ToolFree
    "select" -> ToolSelect
    _ -> ToolCircle
  }
}

pub fn is_free(tool: Tool) -> Bool {
  case tool {
    ToolFree -> True
    _ -> False
  }
}

pub fn is_select(tool: Tool) -> Bool {
  case tool {
    ToolSelect -> True
    _ -> False
  }
}

/// JSON object for one studio piece (persisted with the drawing).
pub fn encode_piece(piece: Piece) -> json.Json {
  json.object([
    #("tool", json.string(tool_label(piece.tool))),
    #("x", json.int(piece.x)),
    #("y", json.int(piece.y)),
    #("color", json.string(piece.color)),
    #("filled", json.bool(piece.filled)),
    #("size", json.int(piece.size)),
    #("sides", json.int(piece.sides)),
    #(
      "stroke",
      json.array(piece.stroke, fn(point) {
        let #(x, y) = point
        json.object([#("x", json.int(x)), #("y", json.int(y))])
      }),
    ),
  ])
}

/// Decoder for a persisted studio piece. Unknown tools fall back to circle.
pub fn piece_decoder() -> decode.Decoder(Piece) {
  use tool <- decode.field("tool", decode.string)
  use x <- decode.field("x", decode.int)
  use y <- decode.field("y", decode.int)
  use color <- decode.field("color", decode.string)
  use filled <- decode.field("filled", decode.bool)
  use size <- decode.field("size", decode.int)
  use sides <- decode.optional_field("sides", 6, decode.int)
  use stroke <- decode.optional_field(
    "stroke",
    [],
    decode.list({
      use sx <- decode.field("x", decode.int)
      use sy <- decode.field("y", decode.int)
      decode.success(#(sx, sy))
    }),
  )
  let tool = case parse_tool(tool) {
    ToolSelect -> ToolCircle
    other -> other
  }
  decode.success(Piece(
    tool: tool,
    x: x,
    y: y,
    color: color,
    filled: filled,
    size: size,
    sides: sides,
    stroke: stroke,
  ))
}

/// Index of the topmost piece under `(x, y)`, if any.
/// Later list entries paint on top, so they win when shapes overlap.
pub fn hit_test(pieces: List(Piece), x: Int, y: Int) -> Option(Int) {
  pieces
  |> list.index_map(fn(piece, i) { #(i, piece) })
  |> list.reverse
  |> list.find_map(fn(entry) {
    let #(i, piece) = entry
    case piece_hits(piece, x, y) {
      True -> Ok(i)
      False -> Error(Nil)
    }
  })
  |> option.from_result
}

fn piece_hits(piece: Piece, x: Int, y: Int) -> Bool {
  case piece.tool {
    ToolFree -> stroke_hits(piece.stroke, x, y, 24)
    ToolLine -> line_hits(piece, x, y)
    ToolSelect -> False
    _ -> within_radius(piece.x, piece.y, x, y, piece.size + 16)
  }
}

fn within_radius(cx: Int, cy: Int, x: Int, y: Int, radius: Int) -> Bool {
  let dx = x - cx
  let dy = y - cy
  dx * dx + dy * dy <= radius * radius
}

fn line_hits(piece: Piece, x: Int, y: Int) -> Bool {
  // Placement stores the midpoint; the drawn segment is horizontal before spin.
  let ax = piece.x - piece.size
  let ay = piece.y
  let bx = piece.x + piece.size
  let by = piece.y
  segment_hits(ax, ay, bx, by, x, y, 22)
}

fn stroke_hits(stroke: List(#(Int, Int)), x: Int, y: Int, pad: Int) -> Bool {
  case stroke {
    [] -> False
    [only] -> {
      let #(px, py) = only
      within_radius(px, py, x, y, pad)
    }
    [a, b, ..rest] -> {
      let #(ax, ay) = a
      let #(bx, by) = b
      case segment_hits(ax, ay, bx, by, x, y, pad) {
        True -> True
        False -> stroke_hits([b, ..rest], x, y, pad)
      }
    }
  }
}

fn segment_hits(
  ax: Int,
  ay: Int,
  bx: Int,
  by: Int,
  x: Int,
  y: Int,
  pad: Int,
) -> Bool {
  let abx = bx - ax
  let aby = by - ay
  let len_sq = abx * abx + aby * aby
  case len_sq == 0 {
    True -> within_radius(ax, ay, x, y, pad)
    False -> {
      // Project onto the segment, clamped to [0, 1].
      let t = { { x - ax } * abx + { y - ay } * aby } * 1000 / len_sq
      let t = int.clamp(t, min: 0, max: 1000)
      let px = ax + abx * t / 1000
      let py = ay + aby * t / 1000
      within_radius(px, py, x, y, pad)
    }
  }
}

/// Piece at `index`, if in range.
pub fn piece_at(pieces: List(Piece), index: Int) -> Option(Piece) {
  case index < 0 {
    True -> None
    False ->
      case list.drop(pieces, index) {
        [piece, ..] -> Some(piece)
        [] -> None
      }
  }
}

/// Replace the piece at `index` (no-op if out of range).
pub fn replace_at(pieces: List(Piece), index: Int, piece: Piece) -> List(Piece) {
  list.index_map(pieces, fn(p, i) {
    case i == index {
      True -> piece
      False -> p
    }
  })
}

/// Drop the piece at `index` (no-op if out of range).
pub fn remove_at(pieces: List(Piece), index: Int) -> List(Piece) {
  pieces
  |> list.index_map(fn(p, i) { #(i, p) })
  |> list.filter_map(fn(entry) {
    let #(i, p) = entry
    case i == index {
      True -> Error(Nil)
      False -> Ok(p)
    }
  })
}

/// Move the piece at `index` by `delta` slots (−1 back / +1 forward).
/// Returns the new list and the piece's new index.
pub fn move_piece(
  pieces: List(Piece),
  index: Int,
  delta: Int,
) -> #(List(Piece), Int) {
  let len = list.length(pieces)
  let target = int.clamp(index + delta, min: 0, max: int.max(0, len - 1))
  case index == target || index < 0 || index >= len {
    True -> #(pieces, index)
    False ->
      case piece_at(pieces, index) {
        None -> #(pieces, index)
        Some(piece) -> {
          let without = remove_at(pieces, index)
          #(insert_at(without, target, piece), target)
        }
      }
  }
}

fn insert_at(pieces: List(Piece), index: Int, piece: Piece) -> List(Piece) {
  let before = list.take(pieces, index)
  let after = list.drop(pieces, index)
  list.append(before, [piece, ..after])
}

/// Starter source for a blank studio canvas.
pub fn blank_source() -> String {
  "fn draw(shape_slider: Int) -> List(Path) {
  // Creative Studio: pick a tool & color, then click / drag on the canvas.
  // Drag morph to resize/spin; use loop to replay the reveal.
  []
}
"
}

/// Build a complete draw() program from placed studio pieces.
/// When `backdrop` is non-empty (copied starter artwork), it stays underneath
/// and new pieces are layered on top.
pub fn generate_source(pieces: List(Piece), backdrop: String) -> String {
  case pieces, backdrop {
    [], "" -> blank_source()
    [], base -> base
    pieces, base -> {
      let body =
        pieces
        |> list.index_map(fn(piece, i) { piece_paths(piece, i) })
        |> string.join(",\n    ")
      let under = case base {
        "" -> ""
        _ -> "backdrop(shape_slider),\n    "
      }
      "fn draw(shape_slider: Int) -> List(Path) {
  // shape_slider morphs size and rotation live (0..100).
  let pulse = shape_slider * 2
  let spin = shape_slider * 4
  let grow = shape_slider
  list.flatten([
    " <> under <> body <> ",
  ])
}
"
      <> case base {
        "" -> ""
        _ -> rename_draw_to_backdrop(base) <> "\n"
      }
      <> helper_source(pieces)
    }
  }
}

/// Rename the entry-point `draw` so studio can call it as a backdrop layer.
fn rename_draw_to_backdrop(source: String) -> String {
  case string.split_once(source, "fn draw(") {
    Ok(#(before, after)) -> before <> "fn backdrop(" <> after
    Error(Nil) -> source
  }
}

fn piece_paths(piece: Piece, index: Int) -> String {
  let t0 = int.to_string(index * 3)
  let t1 = int.to_string(index * 3 + 18)
  let thick = case piece.filled {
    True -> "1"
    False -> "3"
  }
  let x = int.to_string(piece.x)
  let y = int.to_string(piece.y)
  let size = int.to_string(piece.size)
  let color = piece.color
  let center = "Point(" <> x <> ", " <> y <> ")"
  case piece.tool {
    ToolLine -> {
      "line_piece("
      <> center
      <> ", "
      <> size
      <> " + grow, spin, "
      <> color
      <> ", "
      <> t0
      <> ", "
      <> t1
      <> ", "
      <> thick
      <> ")"
    }
    ToolCircle -> {
      let ctor = case piece.filled {
        True -> "FillCircle"
        False -> "ColorCircle"
      }
      "[Path("
      <> ctor
      <> "("
      <> center
      <> ", "
      <> size
      <> " + pulse, "
      <> color
      <> "), "
      <> t0
      <> ", "
      <> t1
      <> ", "
      <> thick
      <> ")]"
    }
    ToolTriangle -> polygon_piece(piece, 3, t0, t1, thick)
    ToolSquare -> polygon_piece(piece, 4, t0, t1, thick)
    ToolRegular ->
      polygon_piece(piece, int.clamp(piece.sides, min: 3, max: 16), t0, t1, thick)
    ToolArc ->
      "[Path(ColorArc("
      <> center
      <> ", "
      <> size
      <> " + pulse / 2, spin, spin + 80 + grow, "
      <> color
      <> "), "
      <> t0
      <> ", "
      <> t1
      <> ", "
      <> thick
      <> ")]"
    ToolFree -> free_piece(piece, t0, t1, thick)
    ToolSelect -> "[]"
  }
}

fn polygon_piece(
  piece: Piece,
  sides: Int,
  t0: String,
  t1: String,
  thick: String,
) -> String {
  let ctor = case piece.filled {
    True -> "FillRegularPolygon"
    False -> "RegularPolygon"
  }
  "[Path("
  <> ctor
  <> "(Point("
  <> int.to_string(piece.x)
  <> ", "
  <> int.to_string(piece.y)
  <> "), "
  <> int.to_string(sides)
  <> ", "
  <> int.to_string(piece.size)
  <> " + pulse / 2, spin, "
  <> piece.color
  <> "), "
  <> t0
  <> ", "
  <> t1
  <> ", "
  <> thick
  <> ")]"
}

fn free_piece(piece: Piece, t0: String, t1: String, thick: String) -> String {
  case piece.stroke {
    [] | [_] -> "[]"
    stroke -> {
      // Same reveal window as other studio tools (t0..t1), so the speed slider
      // feels consistent — not stretched by point count.
      let pts =
        stroke
        |> list.map(fn(p) {
          let #(x, y) = p
          "Point(" <> int.to_string(x) <> ", " <> int.to_string(y) <> ")"
        })
        |> string.join(", ")
      // Pivot at the first stroke point (stored as piece.x/y).
      let center =
        "Point("
        <> int.to_string(piece.x)
        <> ", "
        <> int.to_string(piece.y)
        <> ")"
      let filled = case piece.filled {
        True -> "True"
        False -> "False"
      }
      "free_piece(["
      <> pts
      <> "], "
      <> center
      <> ", spin, grow, "
      <> piece.color
      <> ", "
      <> filled
      <> ", "
      <> t0
      <> ", "
      <> t1
      <> ", "
      <> thick
      <> ")"
    }
  }
}

fn helper_source(pieces: List(Piece)) -> String {
  let line_helper = case list.any(pieces, fn(p) { p.tool == ToolLine }) {
    False -> ""
    True ->
      "
fn line_piece(center: Point, half: Int, spin: Int, color: Int, t0: Int, t1: Int, thick: Int) -> List(Path) {
  let a = rotate(Point(center.x - half, center.y), center, spin)
  let b = rotate(Point(center.x + half, center.y), center, spin)
  [Path(ColorLine(a, b, color), t0, t1, thick)]
}
"
  }
  let free_helper = case list.any(pieces, fn(p) { p.tool == ToolFree }) {
    False -> ""
    True ->
      "
fn free_piece(pts: List(Point), center: Point, spin: Int, grow: Int, color: Int, filled: Bool, t0: Int, t1: Int, thick: Int) -> List(Path) {
  let morph = list.map(pts, fn(p) {
    let scaled = Point(
      center.x + { p.x - center.x } * { 100 + grow } / 100,
      center.y + { p.y - center.y } * { 100 + grow } / 100,
    )
    rotate(scaled, center, spin)
  })
  case filled {
    True ->
      case list.length(morph) >= 3 {
        True -> [Path(FillPolygon(morph, color), t0, t1, thick)]
        False -> [Path(ColorStroke(morph, color), t0, t1, thick)]
      }
    False -> [Path(ColorStroke(morph, color), t0, t1, thick)]
  }
}
"
  }
  line_helper <> free_helper
}
