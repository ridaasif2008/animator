//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
  #(
    "art_studio",
    "fn draw(shape_slider: Int) -> List(Path) {
  let pulse = 80 + shape_slider * 2
  let spin = shape_slider * 3
  list.flatten([
    layered_rings(spin),
    pulsing_circles(pulse),
    freeform_polygon(spin),
    spinning_tip(spin, pulse),
    accent_arcs(spin),
  ])
}

fn layered_rings(spin: Int) -> List(Path) {
  [
    Path(RegularPolygon(Point(0, 0), 8, 320, spin, blue), 0, 18, 2),
    Path(FillRegularPolygon(Point(0, 0), 6, 200, 0 - spin, purple), 4, 22, 1),
    Path(RegularPolygon(Point(0, 0), 5, 140, spin * 2, orange), 8, 26, 3),
  ]
}

fn pulsing_circles(pulse: Int) -> List(Path) {
  [
    Path(ColorCircle(Point(0, 0), pulse, cyan), 10, 34, 4),
    Path(FillCircle(Point(0, 0), pulse / 3, yellow), 14, 38, 1),
    Path(Circle(Point(0, 0), pulse + 40), 18, 42, 2),
  ]
}

fn freeform_polygon(spin: Int) -> List(Path) {
  let a = rotate(Point(0, -110), Point(0, 0), spin)
  let b = rotate(Point(100, 60), Point(0, 0), spin)
  let c = rotate(Point(-100, 60), Point(0, 0), spin)
  [
    Path(FillPolygon([a, b, c], pink), 20, 44, 1),
    Path(ColorPolygon([a, b, c], white), 22, 46, 2),
  ]
}

fn spinning_tip(spin: Int, pulse: Int) -> List(Path) {
  let tip = rotate(Point(0, 0 - pulse), Point(0, 0), spin)
  [
    Path(ColorLine(Point(0, 0), tip, red), 24, 48, 3),
    Path(FillCircle(tip, 18, green), 28, 52, 1),
  ]
}

fn accent_arcs(spin: Int) -> List(Path) {
  [
    Path(ColorArc(Point(0, 0), 360, spin, spin + 120, red), 30, 54, 4),
    Path(ColorArc(Point(0, 0), 380, spin + 180, spin + 300, cyan), 34, 58, 4),
    Path(Arc(Point(0, 0), 300, spin + 40, spin + 100), 36, 60, 2),
  ]
}
",
  ),
]
