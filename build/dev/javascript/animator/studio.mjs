//# sourceMappingURL=studio.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideInt,
} from "./gleam.mjs";

export class ToolLine extends $CustomType {}
export const Tool$ToolLine$const = new ToolLine();
export const Tool$ToolLine = () => Tool$ToolLine$const;
export const Tool$isToolLine = (value) => value instanceof ToolLine;

export class ToolCircle extends $CustomType {}
export const Tool$ToolCircle$const = new ToolCircle();
export const Tool$ToolCircle = () => Tool$ToolCircle$const;
export const Tool$isToolCircle = (value) => value instanceof ToolCircle;

export class ToolTriangle extends $CustomType {}
export const Tool$ToolTriangle$const = new ToolTriangle();
export const Tool$ToolTriangle = () => Tool$ToolTriangle$const;
export const Tool$isToolTriangle = (value) => value instanceof ToolTriangle;

export class ToolSquare extends $CustomType {}
export const Tool$ToolSquare$const = new ToolSquare();
export const Tool$ToolSquare = () => Tool$ToolSquare$const;
export const Tool$isToolSquare = (value) => value instanceof ToolSquare;

export class ToolRegular extends $CustomType {}
export const Tool$ToolRegular$const = new ToolRegular();
export const Tool$ToolRegular = () => Tool$ToolRegular$const;
export const Tool$isToolRegular = (value) => value instanceof ToolRegular;

export class ToolArc extends $CustomType {}
export const Tool$ToolArc$const = new ToolArc();
export const Tool$ToolArc = () => Tool$ToolArc$const;
export const Tool$isToolArc = (value) => value instanceof ToolArc;

export class ToolFree extends $CustomType {}
export const Tool$ToolFree$const = new ToolFree();
export const Tool$ToolFree = () => Tool$ToolFree$const;
export const Tool$isToolFree = (value) => value instanceof ToolFree;

/**
 * Click existing pieces to select and edit them.
 */
export class ToolSelect extends $CustomType {}
export const Tool$ToolSelect$const = new ToolSelect();
export const Tool$ToolSelect = () => Tool$ToolSelect$const;
export const Tool$isToolSelect = (value) => value instanceof ToolSelect;

export class Piece extends $CustomType {
  constructor(tool, x, y, color, filled, size, sides, stroke) {
    super();
    this.tool = tool;
    this.x = x;
    this.y = y;
    this.color = color;
    this.filled = filled;
    this.size = size;
    this.sides = sides;
    this.stroke = stroke;
  }
}
export const Piece$Piece = (tool, x, y, color, filled, size, sides, stroke) =>
  new Piece(tool, x, y, color, filled, size, sides, stroke);
export const Piece$isPiece = (value) => value instanceof Piece;
export const Piece$Piece$tool = (value) => value.tool;
export const Piece$Piece$0 = (value) => value.tool;
export const Piece$Piece$x = (value) => value.x;
export const Piece$Piece$1 = (value) => value.x;
export const Piece$Piece$y = (value) => value.y;
export const Piece$Piece$2 = (value) => value.y;
export const Piece$Piece$color = (value) => value.color;
export const Piece$Piece$3 = (value) => value.color;
export const Piece$Piece$filled = (value) => value.filled;
export const Piece$Piece$4 = (value) => value.filled;
export const Piece$Piece$size = (value) => value.size;
export const Piece$Piece$5 = (value) => value.size;
export const Piece$Piece$sides = (value) => value.sides;
export const Piece$Piece$6 = (value) => value.sides;
export const Piece$Piece$stroke = (value) => value.stroke;
export const Piece$Piece$7 = (value) => value.stroke;

export const color_names = /* @__PURE__ */ listPrepend(
  "red",
  listPrepend(
    "orange",
    listPrepend(
      "yellow",
      listPrepend(
        "green",
        listPrepend(
          "blue",
          listPrepend(
            "purple",
            listPrepend(
              "pink",
              listPrepend(
                "cyan",
                listPrepend("white", listPrepend("black", $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
    ),
  ),
);

export function tool_label(tool) {
  if (tool instanceof ToolLine) {
    return "line";
  } else if (tool instanceof ToolCircle) {
    return "circle";
  } else if (tool instanceof ToolTriangle) {
    return "triangle";
  } else if (tool instanceof ToolSquare) {
    return "square";
  } else if (tool instanceof ToolRegular) {
    return "ngon";
  } else if (tool instanceof ToolArc) {
    return "arc";
  } else if (tool instanceof ToolFree) {
    return "free";
  } else {
    return "select";
  }
}

export function parse_tool(raw) {
  if (raw === "line") {
    return Tool$ToolLine$const;
  } else if (raw === "circle") {
    return Tool$ToolCircle$const;
  } else if (raw === "triangle") {
    return Tool$ToolTriangle$const;
  } else if (raw === "square") {
    return Tool$ToolSquare$const;
  } else if (raw === "ngon") {
    return Tool$ToolRegular$const;
  } else if (raw === "arc") {
    return Tool$ToolArc$const;
  } else if (raw === "free") {
    return Tool$ToolFree$const;
  } else if (raw === "select") {
    return Tool$ToolSelect$const;
  } else {
    return Tool$ToolCircle$const;
  }
}

export function is_free(tool) {
  if (tool instanceof ToolFree) {
    return true;
  } else {
    return false;
  }
}

export function is_select(tool) {
  if (tool instanceof ToolSelect) {
    return true;
  } else {
    return false;
  }
}

/**
 * JSON object for one studio piece (persisted with the drawing).
 */
export function encode_piece(piece) {
  return $json.object(
    listPrepend(
      ["tool", $json.string(tool_label(piece.tool))],
      listPrepend(
        ["x", $json.int(piece.x)],
        listPrepend(
          ["y", $json.int(piece.y)],
          listPrepend(
            ["color", $json.string(piece.color)],
            listPrepend(
              ["filled", $json.bool(piece.filled)],
              listPrepend(
                ["size", $json.int(piece.size)],
                listPrepend(
                  ["sides", $json.int(piece.sides)],
                  listPrepend(
                    [
                      "stroke",
                      $json.array(
                        piece.stroke,
                        (point) => {
                          let x = point[0];
                          let y = point[1];
                          return $json.object(
                            listPrepend(
                              ["x", $json.int(x)],
                              listPrepend(
                                ["y", $json.int(y)],
                                $List$Empty$const,
                              ),
                            ),
                          );
                        },
                      ),
                    ],
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

/**
 * Decoder for a persisted studio piece. Unknown tools fall back to circle.
 */
export function piece_decoder() {
  return $decode.field(
    "tool",
    $decode.string,
    (tool) => {
      return $decode.field(
        "x",
        $decode.int,
        (x) => {
          return $decode.field(
            "y",
            $decode.int,
            (y) => {
              return $decode.field(
                "color",
                $decode.string,
                (color) => {
                  return $decode.field(
                    "filled",
                    $decode.bool,
                    (filled) => {
                      return $decode.field(
                        "size",
                        $decode.int,
                        (size) => {
                          return $decode.optional_field(
                            "sides",
                            6,
                            $decode.int,
                            (sides) => {
                              return $decode.optional_field(
                                "stroke",
                                $List$Empty$const,
                                $decode.list(
                                  $decode.field(
                                    "x",
                                    $decode.int,
                                    (sx) => {
                                      return $decode.field(
                                        "y",
                                        $decode.int,
                                        (sy) => {
                                          return $decode.success([sx, sy]);
                                        },
                                      );
                                    },
                                  ),
                                ),
                                (stroke) => {
                                  let _block;
                                  let $ = parse_tool(tool);
                                  if ($ instanceof ToolSelect) {
                                    _block = Tool$ToolCircle$const;
                                  } else {
                                    _block = $;
                                  }
                                  let tool$1 = _block;
                                  return $decode.success(
                                    new Piece(
                                      tool$1,
                                      x,
                                      y,
                                      color,
                                      filled,
                                      size,
                                      sides,
                                      stroke,
                                    ),
                                  );
                                },
                              );
                            },
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

function within_radius(cx, cy, x, y, radius) {
  let dx = x - cx;
  let dy = y - cy;
  return (dx * dx + dy * dy) <= radius * radius;
}

function segment_hits(ax, ay, bx, by, x, y, pad) {
  let abx = bx - ax;
  let aby = by - ay;
  let len_sq = abx * abx + aby * aby;
  let $ = len_sq === 0;
  if ($) {
    return within_radius(ax, ay, x, y, pad);
  } else {
    let t = divideInt(((x - ax) * abx + (y - ay) * aby) * 1000, len_sq);
    let t$1 = $int.clamp(t, 0, 1000);
    let px = ax + (globalThis.Math.trunc((abx * t$1) / 1000));
    let py = ay + (globalThis.Math.trunc((aby * t$1) / 1000));
    return within_radius(px, py, x, y, pad);
  }
}

function line_hits(piece, x, y) {
  let ax = piece.x - piece.size;
  let ay = piece.y;
  let bx = piece.x + piece.size;
  let by = piece.y;
  return segment_hits(ax, ay, bx, by, x, y, 22);
}

function stroke_hits(loop$stroke, loop$x, loop$y, loop$pad) {
  while (true) {
    let stroke = loop$stroke;
    let x = loop$x;
    let y = loop$y;
    let pad = loop$pad;
    if (stroke instanceof $Empty) {
      return false;
    } else {
      let $ = stroke.tail;
      if ($ instanceof $Empty) {
        let only = stroke.head;
        let px = only[0];
        let py = only[1];
        return within_radius(px, py, x, y, pad);
      } else {
        let a = stroke.head;
        let b = $.head;
        let rest = $.tail;
        let ax = a[0];
        let ay = a[1];
        let bx = b[0];
        let by = b[1];
        let $1 = segment_hits(ax, ay, bx, by, x, y, pad);
        if ($1) {
          return $1;
        } else {
          loop$stroke = listPrepend(b, rest);
          loop$x = x;
          loop$y = y;
          loop$pad = pad;
        }
      }
    }
  }
}

function piece_hits(piece, x, y) {
  let $ = piece.tool;
  if ($ instanceof ToolLine) {
    return line_hits(piece, x, y);
  } else if ($ instanceof ToolFree) {
    return stroke_hits(piece.stroke, x, y, 24);
  } else if ($ instanceof ToolSelect) {
    return false;
  } else {
    return within_radius(piece.x, piece.y, x, y, piece.size + 16);
  }
}

/**
 * Index of the topmost piece under `(x, y)`, if any.
 * Later list entries paint on top, so they win when shapes overlap.
 */
export function hit_test(pieces, x, y) {
  let _pipe = pieces;
  let _pipe$1 = $list.index_map(_pipe, (piece, i) => { return [i, piece]; });
  let _pipe$2 = $list.reverse(_pipe$1);
  let _pipe$3 = $list.find_map(
    _pipe$2,
    (entry) => {
      let i = entry[0];
      let piece = entry[1];
      let $ = piece_hits(piece, x, y);
      if ($) {
        return new Ok(i);
      } else {
        return new Error(undefined);
      }
    },
  );
  return $option.from_result(_pipe$3);
}

/**
 * Piece at `index`, if in range.
 */
export function piece_at(pieces, index) {
  let $ = index < 0;
  if ($) {
    return Option$None$const;
  } else {
    let $1 = $list.drop(pieces, index);
    if ($1 instanceof $Empty) {
      return Option$None$const;
    } else {
      let piece = $1.head;
      return new Some(piece);
    }
  }
}

/**
 * Replace the piece at `index` (no-op if out of range).
 */
export function replace_at(pieces, index, piece) {
  return $list.index_map(
    pieces,
    (p, i) => {
      let $ = i === index;
      if ($) {
        return piece;
      } else {
        return p;
      }
    },
  );
}

/**
 * Drop the piece at `index` (no-op if out of range).
 */
export function remove_at(pieces, index) {
  let _pipe = pieces;
  let _pipe$1 = $list.index_map(_pipe, (p, i) => { return [i, p]; });
  return $list.filter_map(
    _pipe$1,
    (entry) => {
      let i = entry[0];
      let p = entry[1];
      let $ = i === index;
      if ($) {
        return new Error(undefined);
      } else {
        return new Ok(p);
      }
    },
  );
}

function insert_at(pieces, index, piece) {
  let before = $list.take(pieces, index);
  let after = $list.drop(pieces, index);
  return $list.append(before, listPrepend(piece, after));
}

/**
 * Move the piece at `index` by `delta` slots (−1 back / +1 forward).
 * Returns the new list and the piece's new index.
 */
export function move_piece(pieces, index, delta) {
  let len = $list.length(pieces);
  let target = $int.clamp(index + delta, 0, $int.max(0, len - 1));
  let $ = ((index === target) || (index < 0)) || (index >= len);
  if ($) {
    return [pieces, index];
  } else {
    let $1 = piece_at(pieces, index);
    if ($1 instanceof Some) {
      let piece = $1[0];
      let without = remove_at(pieces, index);
      return [insert_at(without, target, piece), target];
    } else {
      return [pieces, index];
    }
  }
}

/**
 * Starter source for a blank studio canvas.
 */
export function blank_source() {
  return "fn draw(shape_slider: Int) -> List(Path) {\n  // Creative Studio: pick a tool & color, then click / drag on the canvas.\n  // Drag morph to resize/spin; use loop to replay the reveal.\n  []\n}\n";
}

function helper_source(pieces) {
  let _block;
  let $ = $list.any(pieces, (p) => { return p.tool instanceof ToolLine; });
  if ($) {
    _block = "\nfn line_piece(center: Point, half: Int, spin: Int, color: Int, t0: Int, t1: Int, thick: Int) -> List(Path) {\n  let a = rotate(Point(center.x - half, center.y), center, spin)\n  let b = rotate(Point(center.x + half, center.y), center, spin)\n  [Path(ColorLine(a, b, color), t0, t1, thick)]\n}\n";
  } else {
    _block = "";
  }
  let line_helper = _block;
  let _block$1;
  let $1 = $list.any(pieces, (p) => { return p.tool instanceof ToolFree; });
  if ($1) {
    _block$1 = "\nfn free_piece(pts: List(Point), center: Point, spin: Int, grow: Int, color: Int, filled: Bool, t0: Int, t1: Int, thick: Int) -> List(Path) {\n  let morph = list.map(pts, fn(p) {\n    let scaled = Point(\n      center.x + { p.x - center.x } * { 100 + grow } / 100,\n      center.y + { p.y - center.y } * { 100 + grow } / 100,\n    )\n    rotate(scaled, center, spin)\n  })\n  case filled {\n    True ->\n      case list.length(morph) >= 3 {\n        True -> [Path(FillPolygon(morph, color), t0, t1, thick)]\n        False -> [Path(ColorStroke(morph, color), t0, t1, thick)]\n      }\n    False -> [Path(ColorStroke(morph, color), t0, t1, thick)]\n  }\n}\n";
  } else {
    _block$1 = "";
  }
  let free_helper = _block$1;
  return line_helper + free_helper;
}

/**
 * Rename the entry-point `draw` so studio can call it as a backdrop layer.
 * 
 * @ignore
 */
function rename_draw_to_backdrop(source) {
  let $ = $string.split_once(source, "fn draw(");
  if ($ instanceof Ok) {
    let before = $[0][0];
    let after = $[0][1];
    return (before + "fn backdrop(") + after;
  } else {
    return source;
  }
}

function free_piece(piece, t0, t1, thick) {
  let $ = piece.stroke;
  if ($ instanceof $Empty) {
    return "[]";
  } else if ($.tail instanceof $Empty) {
    return "[]";
  } else {
    let stroke = $;
    let _block;
    let _pipe = stroke;
    let _pipe$1 = $list.map(
      _pipe,
      (p) => {
        let x = p[0];
        let y = p[1];
        return ((("Point(" + $int.to_string(x)) + ", ") + $int.to_string(y)) + ")";
      },
    );
    _block = $string.join(_pipe$1, ", ");
    let pts = _block;
    let center = ((("Point(" + $int.to_string(piece.x)) + ", ") + $int.to_string(
      piece.y,
    )) + ")";
    let _block$1;
    let $1 = piece.filled;
    if ($1) {
      _block$1 = "True";
    } else {
      _block$1 = "False";
    }
    let filled = _block$1;
    return ((((((((((((("free_piece([" + pts) + "], ") + center) + ", spin, grow, ") + piece.color) + ", ") + filled) + ", ") + t0) + ", ") + t1) + ", ") + thick) + ")";
  }
}

function polygon_piece(piece, sides, t0, t1, thick) {
  let _block;
  let $ = piece.filled;
  if ($) {
    _block = "FillRegularPolygon";
  } else {
    _block = "RegularPolygon";
  }
  let ctor = _block;
  return ((((((((((((((((("[Path(" + ctor) + "(Point(") + $int.to_string(
    piece.x,
  )) + ", ") + $int.to_string(piece.y)) + "), ") + $int.to_string(sides)) + ", ") + $int.to_string(
    piece.size,
  )) + " + pulse / 2, spin, ") + piece.color) + "), ") + t0) + ", ") + t1) + ", ") + thick) + ")]";
}

function piece_paths(piece, index) {
  let t0 = $int.to_string(index * 3);
  let t1 = $int.to_string(index * 3 + 18);
  let _block;
  let $ = piece.filled;
  if ($) {
    _block = "1";
  } else {
    _block = "3";
  }
  let thick = _block;
  let x = $int.to_string(piece.x);
  let y = $int.to_string(piece.y);
  let size = $int.to_string(piece.size);
  let color = piece.color;
  let center = ((("Point(" + x) + ", ") + y) + ")";
  let $1 = piece.tool;
  if ($1 instanceof ToolLine) {
    return ((((((((((("line_piece(" + center) + ", ") + size) + " + grow, spin, ") + color) + ", ") + t0) + ", ") + t1) + ", ") + thick) + ")";
  } else if ($1 instanceof ToolCircle) {
    let _block$1;
    let $2 = piece.filled;
    if ($2) {
      _block$1 = "FillCircle";
    } else {
      _block$1 = "ColorCircle";
    }
    let ctor = _block$1;
    return ((((((((((((("[Path(" + ctor) + "(") + center) + ", ") + size) + " + pulse, ") + color) + "), ") + t0) + ", ") + t1) + ", ") + thick) + ")]";
  } else if ($1 instanceof ToolTriangle) {
    return polygon_piece(piece, 3, t0, t1, thick);
  } else if ($1 instanceof ToolSquare) {
    return polygon_piece(piece, 4, t0, t1, thick);
  } else if ($1 instanceof ToolRegular) {
    return polygon_piece(piece, $int.clamp(piece.sides, 3, 16), t0, t1, thick);
  } else if ($1 instanceof ToolArc) {
    return ((((((((((("[Path(ColorArc(" + center) + ", ") + size) + " + pulse / 2, spin, spin + 80 + grow, ") + color) + "), ") + t0) + ", ") + t1) + ", ") + thick) + ")]";
  } else if ($1 instanceof ToolFree) {
    return free_piece(piece, t0, t1, thick);
  } else {
    return "[]";
  }
}

/**
 * Build a complete draw() program from placed studio pieces.
 * When `backdrop` is non-empty (copied starter artwork), it stays underneath
 * and new pieces are layered on top.
 */
export function generate_source(pieces, backdrop) {
  if (pieces instanceof $Empty) {
    if (backdrop === "") {
      return blank_source();
    } else {
      return backdrop;
    }
  } else {
    let pieces$1 = pieces;
    let base = backdrop;
    let _block;
    let _pipe = pieces$1;
    let _pipe$1 = $list.index_map(
      _pipe,
      (piece, i) => { return piece_paths(piece, i); },
    );
    _block = $string.join(_pipe$1, ",\n    ");
    let body = _block;
    let _block$1;
    if (base === "") {
      _block$1 = base;
    } else {
      _block$1 = "backdrop(shape_slider),\n    ";
    }
    let under = _block$1;
    return (((("fn draw(shape_slider: Int) -> List(Path) {\n  // shape_slider morphs size and rotation live (0..100).\n  let pulse = shape_slider * 2\n  let spin = shape_slider * 4\n  let grow = shape_slider\n  list.flatten([\n    " + under) + body) + ",\n  ])\n}\n") + (() => {
      if (base === "") {
        return base;
      } else {
        return rename_draw_to_backdrop(base) + "\n";
      }
    })()) + helper_source(pieces$1);
  }
}
