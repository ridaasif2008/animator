//# sourceMappingURL=drawing.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $errors from "./errors.mjs";
import { BadDrawing, EvalError$PathLimit$const } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { VData, VInt, VList } from "./evaluator.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
import * as $shape from "./shape.mjs";
import {
  Arc,
  Circle,
  ColorArc,
  ColorCircle,
  ColorLine,
  ColorPolygon,
  ColorStroke,
  FillCircle,
  FillPolygon,
  FillRegularPolygon,
  Line,
  Path,
  Point,
  Polygon,
  RegularPolygon,
} from "./shape.mjs";

function pad6(loop$hex) {
  while (true) {
    let hex = loop$hex;
    let n = $string.length(hex);
    let $ = n >= 6;
    if ($) {
      return hex;
    } else {
      loop$hex = "0" + hex;
    }
  }
}

/**
 * Pack a 0xRRGGBB int into a CSS hex color. Negative values wrap via bit mask.
 * 
 * @ignore
 */
function css_color(packed) {
  let rgb = $int.bitwise_and(packed, 0xFFFFFF);
  return "#" + pad6(
    (() => {
      let _pipe = $int.to_base16(rgb);
      return $string.lowercase(_pipe);
    })(),
  );
}

function abs_float(n) {
  return $int.to_float($int.absolute_value(n));
}

function to_point(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("expected a Point"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(new BadDrawing("expected a Point"));
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt && v.tag === "Point") {
            let x = $2[0];
            let y = $3[0];
            return new Ok(new Point($int.to_float(x), $int.to_float(y)));
          } else {
            return new Error(new BadDrawing("expected a Point"));
          }
        } else {
          return new Error(new BadDrawing("expected a Point"));
        }
      } else {
        return new Error(new BadDrawing("expected a Point"));
      }
    }
  } else {
    return new Error(new BadDrawing("expected a Point"));
  }
}

function to_stroke_points(v) {
  if (v instanceof VList) {
    let items = v[0];
    return $result.try$(
      $list.try_map(items, to_point),
      (pts) => {
        let $ = $list.length(pts) < 2;
        if ($) {
          return new Error(new BadDrawing("a stroke needs at least 2 points"));
        } else {
          return new Ok(pts);
        }
      },
    );
  } else {
    return new Error(new BadDrawing("stroke points must be a list of Points"));
  }
}

function to_polygon_points(v) {
  if (v instanceof VList) {
    let items = v[0];
    return $result.try$(
      $list.try_map(items, to_point),
      (pts) => {
        let $ = $list.length(pts) < 3;
        if ($) {
          return new Error(new BadDrawing("a polygon needs at least 3 points"));
        } else {
          return new Ok(pts);
        }
      },
    );
  } else {
    return new Error(new BadDrawing("polygon points must be a list of Points"));
  }
}

function to_shape(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(
        new BadDrawing("a Path's shape must be a recognized shape"),
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        if (v.tag === "Polygon") {
          let points = $.head;
          return $result.try$(
            to_polygon_points(points),
            (pts) => { return new Ok(new Polygon(pts)); },
          );
        } else {
          return new Error(
            new BadDrawing("a Path's shape must be a recognized shape"),
          );
        }
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          let $3 = v.tag;
          if ($3 === "Line") {
            let start = $.head;
            let end = $1.head;
            return $result.try$(
              to_point(start),
              (a) => {
                return $result.try$(
                  to_point(end),
                  (b) => { return new Ok(new Line(a, b)); },
                );
              },
            );
          } else if ($3 === "Circle") {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let center = $.head;
              let radius = $4[0];
              return $result.try$(
                to_point(center),
                (c) => { return new Ok(new Circle(c, abs_float(radius))); },
              );
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else if ($3 === "ColorPolygon") {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let points = $.head;
              let color = $4[0];
              return $result.try$(
                to_polygon_points(points),
                (pts) => {
                  return new Ok(new ColorPolygon(pts, css_color(color)));
                },
              );
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else if ($3 === "FillPolygon") {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let points = $.head;
              let color = $4[0];
              return $result.try$(
                to_polygon_points(points),
                (pts) => {
                  return new Ok(new FillPolygon(pts, css_color(color)));
                },
              );
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else if ($3 === "ColorStroke") {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let points = $.head;
              let color = $4[0];
              return $result.try$(
                to_stroke_points(points),
                (pts) => {
                  return new Ok(new ColorStroke(pts, css_color(color)));
                },
              );
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("a Path's shape must be a recognized shape"),
            );
          }
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            let $4 = $2.head;
            if ($4 instanceof VInt) {
              let $5 = v.tag;
              if ($5 === "ColorLine") {
                let start = $.head;
                let end = $1.head;
                let color = $4[0];
                return $result.try$(
                  to_point(start),
                  (a) => {
                    return $result.try$(
                      to_point(end),
                      (b) => {
                        return new Ok(new ColorLine(a, b, css_color(color)));
                      },
                    );
                  },
                );
              } else if ($5 === "ColorCircle") {
                let $6 = $1.head;
                if ($6 instanceof VInt) {
                  let center = $.head;
                  let color = $4[0];
                  let radius = $6[0];
                  return $result.try$(
                    to_point(center),
                    (c) => {
                      return new Ok(
                        new ColorCircle(c, abs_float(radius), css_color(color)),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("a Path's shape must be a recognized shape"),
                  );
                }
              } else if ($5 === "FillCircle") {
                let $6 = $1.head;
                if ($6 instanceof VInt) {
                  let center = $.head;
                  let color = $4[0];
                  let radius = $6[0];
                  return $result.try$(
                    to_point(center),
                    (c) => {
                      return new Ok(
                        new FillCircle(c, abs_float(radius), css_color(color)),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("a Path's shape must be a recognized shape"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else {
            let $4 = $3.tail;
            if ($4 instanceof $Empty) {
              let $5 = $1.head;
              if ($5 instanceof VInt) {
                let $6 = $2.head;
                if ($6 instanceof VInt) {
                  let $7 = $3.head;
                  if ($7 instanceof VInt && v.tag === "Arc") {
                    let center = $.head;
                    let radius = $5[0];
                    let start_deg = $6[0];
                    let end_deg = $7[0];
                    return $result.try$(
                      to_point(center),
                      (c) => {
                        return new Ok(
                          new Arc(
                            c,
                            abs_float(radius),
                            $int.to_float(start_deg),
                            $int.to_float(end_deg),
                          ),
                        );
                      },
                    );
                  } else {
                    return new Error(
                      new BadDrawing(
                        "a Path's shape must be a recognized shape",
                      ),
                    );
                  }
                } else {
                  return new Error(
                    new BadDrawing("a Path's shape must be a recognized shape"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            } else if ($4.tail instanceof $Empty) {
              let $5 = $1.head;
              if ($5 instanceof VInt) {
                let $6 = $2.head;
                if ($6 instanceof VInt) {
                  let $7 = $3.head;
                  if ($7 instanceof VInt) {
                    let $8 = $4.head;
                    if ($8 instanceof VInt) {
                      let $9 = v.tag;
                      if ($9 === "RegularPolygon") {
                        let center = $.head;
                        let sides = $5[0];
                        let radius = $6[0];
                        let rotation_deg = $7[0];
                        let color = $8[0];
                        return $result.try$(
                          to_point(center),
                          (c) => {
                            return new Ok(
                              new RegularPolygon(
                                c,
                                sides,
                                abs_float(radius),
                                $int.to_float(rotation_deg),
                                css_color(color),
                              ),
                            );
                          },
                        );
                      } else if ($9 === "FillRegularPolygon") {
                        let center = $.head;
                        let sides = $5[0];
                        let radius = $6[0];
                        let rotation_deg = $7[0];
                        let color = $8[0];
                        return $result.try$(
                          to_point(center),
                          (c) => {
                            return new Ok(
                              new FillRegularPolygon(
                                c,
                                sides,
                                abs_float(radius),
                                $int.to_float(rotation_deg),
                                css_color(color),
                              ),
                            );
                          },
                        );
                      } else if ($9 === "ColorArc") {
                        let center = $.head;
                        let radius = $5[0];
                        let start_deg = $6[0];
                        let end_deg = $7[0];
                        let color = $8[0];
                        return $result.try$(
                          to_point(center),
                          (c) => {
                            return new Ok(
                              new ColorArc(
                                c,
                                abs_float(radius),
                                $int.to_float(start_deg),
                                $int.to_float(end_deg),
                                css_color(color),
                              ),
                            );
                          },
                        );
                      } else {
                        return new Error(
                          new BadDrawing(
                            "a Path's shape must be a recognized shape",
                          ),
                        );
                      }
                    } else {
                      return new Error(
                        new BadDrawing(
                          "a Path's shape must be a recognized shape",
                        ),
                      );
                    }
                  } else {
                    return new Error(
                      new BadDrawing(
                        "a Path's shape must be a recognized shape",
                      ),
                    );
                  }
                } else {
                  return new Error(
                    new BadDrawing("a Path's shape must be a recognized shape"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          }
        }
      }
    }
  } else {
    return new Error(
      new BadDrawing("a Path's shape must be a recognized shape"),
    );
  }
}

function to_path(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("some element is not a well-formed path"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("some element is not a well-formed path"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(
            new BadDrawing("some element is not a well-formed path"),
          );
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          } else if ($3.tail instanceof $Empty) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt) {
                let $6 = $3.head;
                if ($6 instanceof VInt && v.tag === "Path") {
                  let shape = $.head;
                  let start = $4[0];
                  let end = $5[0];
                  let thickness = $6[0];
                  return $result.try$(
                    to_shape(shape),
                    (s) => {
                      return new Ok(
                        new Path(
                          s,
                          $int.to_float(start),
                          $int.to_float(end),
                          $int.to_float(thickness),
                        ),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("some element is not a well-formed path"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("some element is not a well-formed path"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("some element is not a well-formed path"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          }
        }
      }
    }
  } else {
    return new Error(new BadDrawing("some element is not a well-formed path"));
  }
}

/**
 * Call the program's draw function on shape_slider, returning its list of
 * paths or the evaluation error, so the app can show failures.
 */
export function try_draw(shape_slider, global) {
  let $ = $evaluator.run(
    "draw",
    listPrepend(new VInt(shape_slider), $List$Empty$const),
    global,
  );
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof VList) {
      let items = $1[0];
      let $2 = $list.length(items) > $limits.path_limit;
      if ($2) {
        return new Error(EvalError$PathLimit$const);
      } else {
        return $list.try_map(items, to_path);
      }
    } else {
      return new Error(new BadDrawing("return value of draw is not a list"));
    }
  } else {
    return $;
  }
}
