//# sourceMappingURL=shape.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import { sin, cos } from "./math_ffi.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class ColorLine extends $CustomType {
  constructor(start, end, color) {
    super();
    this.start = start;
    this.end = end;
    this.color = color;
  }
}
export const Shape$ColorLine = (start, end, color) =>
  new ColorLine(start, end, color);
export const Shape$isColorLine = (value) => value instanceof ColorLine;
export const Shape$ColorLine$start = (value) => value.start;
export const Shape$ColorLine$0 = (value) => value.start;
export const Shape$ColorLine$end = (value) => value.end;
export const Shape$ColorLine$1 = (value) => value.end;
export const Shape$ColorLine$color = (value) => value.color;
export const Shape$ColorLine$2 = (value) => value.color;

/**
 * Outline circle using the app's default stroke color.
 */
export class Circle extends $CustomType {
  constructor(center, radius) {
    super();
    this.center = center;
    this.radius = radius;
  }
}
export const Shape$Circle = (center, radius) => new Circle(center, radius);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;

/**
 * Outline circle with an explicit CSS color.
 */
export class ColorCircle extends $CustomType {
  constructor(center, radius, color) {
    super();
    this.center = center;
    this.radius = radius;
    this.color = color;
  }
}
export const Shape$ColorCircle = (center, radius, color) =>
  new ColorCircle(center, radius, color);
export const Shape$isColorCircle = (value) => value instanceof ColorCircle;
export const Shape$ColorCircle$center = (value) => value.center;
export const Shape$ColorCircle$0 = (value) => value.center;
export const Shape$ColorCircle$radius = (value) => value.radius;
export const Shape$ColorCircle$1 = (value) => value.radius;
export const Shape$ColorCircle$color = (value) => value.color;
export const Shape$ColorCircle$2 = (value) => value.color;

/**
 * Filled circle with an explicit CSS color.
 */
export class FillCircle extends $CustomType {
  constructor(center, radius, color) {
    super();
    this.center = center;
    this.radius = radius;
    this.color = color;
  }
}
export const Shape$FillCircle = (center, radius, color) =>
  new FillCircle(center, radius, color);
export const Shape$isFillCircle = (value) => value instanceof FillCircle;
export const Shape$FillCircle$center = (value) => value.center;
export const Shape$FillCircle$0 = (value) => value.center;
export const Shape$FillCircle$radius = (value) => value.radius;
export const Shape$FillCircle$1 = (value) => value.radius;
export const Shape$FillCircle$color = (value) => value.color;
export const Shape$FillCircle$2 = (value) => value.color;

/**
 * Outline polygon from a vertex list (closed automatically).
 */
export class Polygon extends $CustomType {
  constructor(points) {
    super();
    this.points = points;
  }
}
export const Shape$Polygon = (points) => new Polygon(points);
export const Shape$isPolygon = (value) => value instanceof Polygon;
export const Shape$Polygon$points = (value) => value.points;
export const Shape$Polygon$0 = (value) => value.points;

export class ColorPolygon extends $CustomType {
  constructor(points, color) {
    super();
    this.points = points;
    this.color = color;
  }
}
export const Shape$ColorPolygon = (points, color) =>
  new ColorPolygon(points, color);
export const Shape$isColorPolygon = (value) => value instanceof ColorPolygon;
export const Shape$ColorPolygon$points = (value) => value.points;
export const Shape$ColorPolygon$0 = (value) => value.points;
export const Shape$ColorPolygon$color = (value) => value.color;
export const Shape$ColorPolygon$1 = (value) => value.color;

export class FillPolygon extends $CustomType {
  constructor(points, color) {
    super();
    this.points = points;
    this.color = color;
  }
}
export const Shape$FillPolygon = (points, color) =>
  new FillPolygon(points, color);
export const Shape$isFillPolygon = (value) => value instanceof FillPolygon;
export const Shape$FillPolygon$points = (value) => value.points;
export const Shape$FillPolygon$0 = (value) => value.points;
export const Shape$FillPolygon$color = (value) => value.color;
export const Shape$FillPolygon$1 = (value) => value.color;

/**
 * Regular n-gon (kept alongside freeform Polygon).
 */
export class RegularPolygon extends $CustomType {
  constructor(center, sides, radius, rotation_deg, color) {
    super();
    this.center = center;
    this.sides = sides;
    this.radius = radius;
    this.rotation_deg = rotation_deg;
    this.color = color;
  }
}
export const Shape$RegularPolygon = (center, sides, radius, rotation_deg, color) =>
  new RegularPolygon(center, sides, radius, rotation_deg, color);
export const Shape$isRegularPolygon = (value) =>
  value instanceof RegularPolygon;
export const Shape$RegularPolygon$center = (value) => value.center;
export const Shape$RegularPolygon$0 = (value) => value.center;
export const Shape$RegularPolygon$sides = (value) => value.sides;
export const Shape$RegularPolygon$1 = (value) => value.sides;
export const Shape$RegularPolygon$radius = (value) => value.radius;
export const Shape$RegularPolygon$2 = (value) => value.radius;
export const Shape$RegularPolygon$rotation_deg = (value) => value.rotation_deg;
export const Shape$RegularPolygon$3 = (value) => value.rotation_deg;
export const Shape$RegularPolygon$color = (value) => value.color;
export const Shape$RegularPolygon$4 = (value) => value.color;

export class FillRegularPolygon extends $CustomType {
  constructor(center, sides, radius, rotation_deg, color) {
    super();
    this.center = center;
    this.sides = sides;
    this.radius = radius;
    this.rotation_deg = rotation_deg;
    this.color = color;
  }
}
export const Shape$FillRegularPolygon = (center, sides, radius, rotation_deg, color) =>
  new FillRegularPolygon(center, sides, radius, rotation_deg, color);
export const Shape$isFillRegularPolygon = (value) =>
  value instanceof FillRegularPolygon;
export const Shape$FillRegularPolygon$center = (value) => value.center;
export const Shape$FillRegularPolygon$0 = (value) => value.center;
export const Shape$FillRegularPolygon$sides = (value) => value.sides;
export const Shape$FillRegularPolygon$1 = (value) => value.sides;
export const Shape$FillRegularPolygon$radius = (value) => value.radius;
export const Shape$FillRegularPolygon$2 = (value) => value.radius;
export const Shape$FillRegularPolygon$rotation_deg = (value) =>
  value.rotation_deg;
export const Shape$FillRegularPolygon$3 = (value) => value.rotation_deg;
export const Shape$FillRegularPolygon$color = (value) => value.color;
export const Shape$FillRegularPolygon$4 = (value) => value.color;

/**
 * Outline arc using the default stroke color.
 */
export class Arc extends $CustomType {
  constructor(center, radius, start_deg, end_deg) {
    super();
    this.center = center;
    this.radius = radius;
    this.start_deg = start_deg;
    this.end_deg = end_deg;
  }
}
export const Shape$Arc = (center, radius, start_deg, end_deg) =>
  new Arc(center, radius, start_deg, end_deg);
export const Shape$isArc = (value) => value instanceof Arc;
export const Shape$Arc$center = (value) => value.center;
export const Shape$Arc$0 = (value) => value.center;
export const Shape$Arc$radius = (value) => value.radius;
export const Shape$Arc$1 = (value) => value.radius;
export const Shape$Arc$start_deg = (value) => value.start_deg;
export const Shape$Arc$2 = (value) => value.start_deg;
export const Shape$Arc$end_deg = (value) => value.end_deg;
export const Shape$Arc$3 = (value) => value.end_deg;

export class ColorArc extends $CustomType {
  constructor(center, radius, start_deg, end_deg, color) {
    super();
    this.center = center;
    this.radius = radius;
    this.start_deg = start_deg;
    this.end_deg = end_deg;
    this.color = color;
  }
}
export const Shape$ColorArc = (center, radius, start_deg, end_deg, color) =>
  new ColorArc(center, radius, start_deg, end_deg, color);
export const Shape$isColorArc = (value) => value instanceof ColorArc;
export const Shape$ColorArc$center = (value) => value.center;
export const Shape$ColorArc$0 = (value) => value.center;
export const Shape$ColorArc$radius = (value) => value.radius;
export const Shape$ColorArc$1 = (value) => value.radius;
export const Shape$ColorArc$start_deg = (value) => value.start_deg;
export const Shape$ColorArc$2 = (value) => value.start_deg;
export const Shape$ColorArc$end_deg = (value) => value.end_deg;
export const Shape$ColorArc$3 = (value) => value.end_deg;
export const Shape$ColorArc$color = (value) => value.color;
export const Shape$ColorArc$4 = (value) => value.color;

/**
 * Open polyline (freehand stroke) — revealed along its length, not closed.
 */
export class ColorStroke extends $CustomType {
  constructor(points, color) {
    super();
    this.points = points;
    this.color = color;
  }
}
export const Shape$ColorStroke = (points, color) =>
  new ColorStroke(points, color);
export const Shape$isColorStroke = (value) => value instanceof ColorStroke;
export const Shape$ColorStroke$points = (value) => value.points;
export const Shape$ColorStroke$0 = (value) => value.points;
export const Shape$ColorStroke$color = (value) => value.color;
export const Shape$ColorStroke$1 = (value) => value.color;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;

const deg_to_rad = 0.017453292519943295;

/**
 * CSS color for a shape, or `default` when the shape has none of its own.
 */
export function color_of(shape, default$) {
  if (shape instanceof Line) {
    return default$;
  } else if (shape instanceof ColorLine) {
    let color = shape.color;
    return color;
  } else if (shape instanceof Circle) {
    return default$;
  } else if (shape instanceof ColorCircle) {
    let color = shape.color;
    return color;
  } else if (shape instanceof FillCircle) {
    let color = shape.color;
    return color;
  } else if (shape instanceof Polygon) {
    return default$;
  } else if (shape instanceof ColorPolygon) {
    let color = shape.color;
    return color;
  } else if (shape instanceof FillPolygon) {
    let color = shape.color;
    return color;
  } else if (shape instanceof RegularPolygon) {
    let color = shape.color;
    return color;
  } else if (shape instanceof FillRegularPolygon) {
    let color = shape.color;
    return color;
  } else if (shape instanceof Arc) {
    return default$;
  } else if (shape instanceof ColorArc) {
    let color = shape.color;
    return color;
  } else {
    let color = shape.color;
    return color;
  }
}

/**
 * True when the shape should be filled rather than stroked.
 */
export function is_filled(shape) {
  if (shape instanceof FillCircle) {
    return true;
  } else if (shape instanceof FillPolygon) {
    return true;
  } else if (shape instanceof FillRegularPolygon) {
    return true;
  } else {
    return false;
  }
}

function range_to_acc(loop$i, loop$acc) {
  while (true) {
    let i = loop$i;
    let acc = loop$acc;
    let $ = i < 0;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$acc = listPrepend(i, acc);
    }
  }
}

/**
 * Inclusive range 0..=n as a list.
 * 
 * @ignore
 */
function range_to(n) {
  let $ = n < 0;
  if ($) {
    return $List$Empty$const;
  } else {
    return range_to_acc(n, $List$Empty$const);
  }
}

function arc_points(center, radius, start_deg, end_deg) {
  let abs_span = $float.absolute_value(end_deg - start_deg);
  let segments = $int.max(8, $float.round(abs_span / 6.0));
  return $list.map(
    range_to(segments),
    (i) => {
      let t = divideFloat($int.to_float(i), $int.to_float(segments));
      let deg = start_deg + ((end_deg - start_deg) * t);
      let rad = deg * deg_to_rad;
      return new Point(
        center.x + (radius * cos(rad)),
        center.y + (radius * sin(rad)),
      );
    },
  );
}

function close_ring(pts) {
  if (pts instanceof $Empty) {
    return pts;
  } else {
    let first = pts.head;
    let $ = $list.last(pts);
    if ($ instanceof Ok) {
      let last = $[0];
      if ((last.x === first.x) && (last.y === first.y)) {
        return pts;
      } else {
        return $list.append(pts, listPrepend(first, $List$Empty$const));
      }
    } else {
      return $list.append(pts, listPrepend(first, $List$Empty$const));
    }
  }
}

function polygon_points(center, sides, radius, rotation_deg) {
  let n = $int.clamp(sides, 3, 48);
  let step = divideFloat(360.0, $int.to_float(n));
  let pts = $list.map(
    range_to(n - 1),
    (i) => {
      let deg = rotation_deg + (step * $int.to_float(i));
      let rad = deg * deg_to_rad;
      return new Point(
        center.x + (radius * cos(rad)),
        center.y + (radius * sin(rad)),
      );
    },
  );
  return close_ring(pts);
}

function circle_ring(center, radius) {
  let _pipe = arc_points(center, radius, 0.0, 360.0);
  return close_ring(_pipe);
}

/**
 * Polyline approximation of a shape for the canvas reveal animator.
 */
export function points_of(shape) {
  if (shape instanceof Line) {
    let a = shape.start;
    let b = shape.end;
    return listPrepend(a, listPrepend(b, $List$Empty$const));
  } else if (shape instanceof ColorLine) {
    let a = shape.start;
    let b = shape.end;
    return listPrepend(a, listPrepend(b, $List$Empty$const));
  } else if (shape instanceof Circle) {
    let center = shape.center;
    let radius = shape.radius;
    return circle_ring(center, radius);
  } else if (shape instanceof ColorCircle) {
    let center = shape.center;
    let radius = shape.radius;
    return circle_ring(center, radius);
  } else if (shape instanceof FillCircle) {
    let center = shape.center;
    let radius = shape.radius;
    return circle_ring(center, radius);
  } else if (shape instanceof Polygon) {
    let points = shape.points;
    return close_ring(points);
  } else if (shape instanceof ColorPolygon) {
    let points = shape.points;
    return close_ring(points);
  } else if (shape instanceof FillPolygon) {
    let points = shape.points;
    return close_ring(points);
  } else if (shape instanceof RegularPolygon) {
    let center = shape.center;
    let sides = shape.sides;
    let radius = shape.radius;
    let rotation_deg = shape.rotation_deg;
    return polygon_points(center, sides, radius, rotation_deg);
  } else if (shape instanceof FillRegularPolygon) {
    let center = shape.center;
    let sides = shape.sides;
    let radius = shape.radius;
    let rotation_deg = shape.rotation_deg;
    return polygon_points(center, sides, radius, rotation_deg);
  } else if (shape instanceof Arc) {
    let center = shape.center;
    let radius = shape.radius;
    let start_deg = shape.start_deg;
    let end_deg = shape.end_deg;
    return arc_points(center, radius, start_deg, end_deg);
  } else if (shape instanceof ColorArc) {
    let center = shape.center;
    let radius = shape.radius;
    let start_deg = shape.start_deg;
    let end_deg = shape.end_deg;
    return arc_points(center, radius, start_deg, end_deg);
  } else {
    let points = shape.points;
    return points;
  }
}

/**
 * Rotate `point` around `around` by `degrees` (counterclockwise).
 */
export function rotate_point(point, around, degrees) {
  let rad = degrees * deg_to_rad;
  let dx = point.x - around.x;
  let dy = point.y - around.y;
  return new Point(
    (around.x + (dx * cos(rad))) - (dy * sin(rad)),
    (around.y + (dx * sin(rad))) + (dy * cos(rad)),
  );
}
