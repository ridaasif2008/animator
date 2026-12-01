//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "art_studio",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let pulse = 80 + shape_slider * 2\n  let spin = shape_slider * 3\n  list.flatten([\n    layered_rings(spin),\n    pulsing_circles(pulse),\n    freeform_polygon(spin),\n    spinning_tip(spin, pulse),\n    accent_arcs(spin),\n  ])\n}\n\nfn layered_rings(spin: Int) -> List(Path) {\n  [\n    Path(RegularPolygon(Point(0, 0), 8, 320, spin, blue), 0, 18, 2),\n    Path(FillRegularPolygon(Point(0, 0), 6, 200, 0 - spin, purple), 4, 22, 1),\n    Path(RegularPolygon(Point(0, 0), 5, 140, spin * 2, orange), 8, 26, 3),\n  ]\n}\n\nfn pulsing_circles(pulse: Int) -> List(Path) {\n  [\n    Path(ColorCircle(Point(0, 0), pulse, cyan), 10, 34, 4),\n    Path(FillCircle(Point(0, 0), pulse / 3, yellow), 14, 38, 1),\n    Path(Circle(Point(0, 0), pulse + 40), 18, 42, 2),\n  ]\n}\n\nfn freeform_polygon(spin: Int) -> List(Path) {\n  let a = rotate(Point(0, -110), Point(0, 0), spin)\n  let b = rotate(Point(100, 60), Point(0, 0), spin)\n  let c = rotate(Point(-100, 60), Point(0, 0), spin)\n  [\n    Path(FillPolygon([a, b, c], pink), 20, 44, 1),\n    Path(ColorPolygon([a, b, c], white), 22, 46, 2),\n  ]\n}\n\nfn spinning_tip(spin: Int, pulse: Int) -> List(Path) {\n  let tip = rotate(Point(0, 0 - pulse), Point(0, 0), spin)\n  [\n    Path(ColorLine(Point(0, 0), tip, red), 24, 48, 3),\n    Path(FillCircle(tip, 18, green), 28, 52, 1),\n  ]\n}\n\nfn accent_arcs(spin: Int) -> List(Path) {\n  [\n    Path(ColorArc(Point(0, 0), 360, spin, spin + 120, red), 30, 54, 4),\n    Path(ColorArc(Point(0, 0), 380, spin + 180, spin + 300, cyan), 34, 58, 4),\n    Path(Arc(Point(0, 0), 300, spin + 40, spin + 100), 36, 60, 2),\n  ]\n}\n",
          ],
          $List$Empty$const,
        ),
      ),
    ),
  ),
);
