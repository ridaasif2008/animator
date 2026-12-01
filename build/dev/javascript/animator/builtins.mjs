//# sourceMappingURL=builtins.mjs.map
import * as $dict from "../gleam_stdlib/gleam/dict.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $errors from "./errors.mjs";
import { TypeError } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { Builtin, VBool, VData, VFunc, VInt, VList, apply } from "./evaluator.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  remainderInt,
  divideInt,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
import * as $mutable_dict from "./mutable_dict.mjs";
import * as $shape from "./shape.mjs";

function expects(name, what) {
  return new Error(new TypeError((name + " expects ") + what));
}

function builtin(name, num_args, run) {
  return [name, new VFunc(new Builtin(name, num_args, run))];
}

function list_builtins() {
  return listPrepend(
    builtin(
      "list.map",
      2,
      (args) => {
        if (args instanceof $Empty) {
          return expects("list.map", "a list and a function");
        } else {
          let $ = args.tail;
          if ($ instanceof $Empty) {
            return expects("list.map", "a list and a function");
          } else if ($.tail instanceof $Empty) {
            let $1 = args.head;
            if ($1 instanceof VList) {
              let f = $.head;
              let xs = $1[0];
              return $result.map(
                $list.try_map(
                  xs,
                  (x) => { return apply(f, listPrepend(x, $List$Empty$const)); },
                ),
                (var0) => { return new VList(var0); },
              );
            } else {
              return expects("list.map", "a list and a function");
            }
          } else {
            return expects("list.map", "a list and a function");
          }
        }
      },
    ),
    listPrepend(
      builtin(
        "list.filter",
        2,
        (args) => {
          if (args instanceof $Empty) {
            return expects("list.filter", "a list and a function");
          } else {
            let $ = args.tail;
            if ($ instanceof $Empty) {
              return expects("list.filter", "a list and a function");
            } else if ($.tail instanceof $Empty) {
              let $1 = args.head;
              if ($1 instanceof VList) {
                let keep = $.head;
                let xs = $1[0];
                return $result.map(
                  $list.try_fold(
                    xs,
                    $List$Empty$const,
                    (acc, x) => {
                      let $2 = apply(keep, listPrepend(x, $List$Empty$const));
                      if ($2 instanceof Ok) {
                        let $3 = $2[0];
                        if ($3 instanceof VBool) {
                          if ($3[0]) {
                            return new Ok(listPrepend(x, acc));
                          } else {
                            return new Ok(acc);
                          }
                        } else {
                          return new Error(
                            new TypeError(
                              "list.filter's function must return True or False",
                            ),
                          );
                        }
                      } else {
                        return $2;
                      }
                    },
                  ),
                  (kept) => { return new VList($list.reverse(kept)); },
                );
              } else {
                return expects("list.filter", "a list and a function");
              }
            } else {
              return expects("list.filter", "a list and a function");
            }
          }
        },
      ),
      listPrepend(
        builtin(
          "list.append",
          2,
          (args) => {
            if (args instanceof $Empty) {
              return expects("list.append", "two lists");
            } else {
              let $ = args.tail;
              if ($ instanceof $Empty) {
                return expects("list.append", "two lists");
              } else if ($.tail instanceof $Empty) {
                let $1 = args.head;
                if ($1 instanceof VList) {
                  let $2 = $.head;
                  if ($2 instanceof VList) {
                    let xs = $1[0];
                    let ys = $2[0];
                    $limits.charge($list.length(xs));
                    return new Ok(new VList($list.append(xs, ys)));
                  } else {
                    return expects("list.append", "two lists");
                  }
                } else {
                  return expects("list.append", "two lists");
                }
              } else {
                return expects("list.append", "two lists");
              }
            }
          },
        ),
        listPrepend(
          builtin(
            "list.length",
            1,
            (args) => {
              if (args instanceof $Empty) {
                return expects("list.length", "a list");
              } else if (args.tail instanceof $Empty) {
                let $ = args.head;
                if ($ instanceof VList) {
                  let xs = $[0];
                  let length = $list.length(xs);
                  $limits.charge(length);
                  return new Ok(new VInt(length));
                } else {
                  return expects("list.length", "a list");
                }
              } else {
                return expects("list.length", "a list");
              }
            },
          ),
          listPrepend(
            builtin(
              "list.flatten",
              1,
              (args) => {
                if (args instanceof $Empty) {
                  return expects("list.flatten", "a list of lists");
                } else if (args.tail instanceof $Empty) {
                  let $ = args.head;
                  if ($ instanceof VList) {
                    let xss = $[0];
                    return $result.try$(
                      $list.try_map(
                        xss,
                        (xs) => {
                          if (xs instanceof VList) {
                            let elements = xs[0];
                            return new Ok(elements);
                          } else {
                            return expects("list.flatten", "a list");
                          }
                        },
                      ),
                      (lists) => {
                        let total = $list.fold(
                          lists,
                          0,
                          (n, l) => { return n + $list.length(l); },
                        );
                        $limits.charge($list.length(lists) + total);
                        return new Ok(new VList($list.flatten(lists)));
                      },
                    );
                  } else {
                    return expects("list.flatten", "a list of lists");
                  }
                } else {
                  return expects("list.flatten", "a list of lists");
                }
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function constructors() {
  return $list.map(
    $evaluator.constructors,
    (entry) => {
      let tag = entry[0];
      let fields = entry[1];
      return builtin(
        tag,
        $list.length(fields),
        (args) => { return new Ok(new VData(tag, args)); },
      );
    },
  );
}

function named_colors() {
  return listPrepend(
    ["red", new VInt(0xE74C3C)],
    listPrepend(
      ["orange", new VInt(0xE67E22)],
      listPrepend(
        ["yellow", new VInt(0xF1C40F)],
        listPrepend(
          ["green", new VInt(0x2ECC71)],
          listPrepend(
            ["blue", new VInt(0x3498DB)],
            listPrepend(
              ["purple", new VInt(0x9B59B6)],
              listPrepend(
                ["pink", new VInt(0xFF69B4)],
                listPrepend(
                  ["black", new VInt(0x111111)],
                  listPrepend(
                    ["white", new VInt(0xFFFFFF)],
                    listPrepend(["cyan", new VInt(0x1ABC9C)], $List$Empty$const),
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

function int_cmp(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two ints");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two ints");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VInt) {
            let $2 = $.head;
            if ($2 instanceof VInt) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VBool(op(x, y)));
            } else {
              return expects(name, "two ints");
            }
          } else {
            return expects(name, "two ints");
          }
        } else {
          return expects(name, "two ints");
        }
      }
    },
  );
}

function int_op(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two ints");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two ints");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VInt) {
            let $2 = $.head;
            if ($2 instanceof VInt) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VInt(op(x, y)));
            } else {
              return expects(name, "two ints");
            }
          } else {
            return expects(name, "two ints");
          }
        } else {
          return expects(name, "two ints");
        }
      }
    },
  );
}

function bool_op(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two Bools");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two Bools");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VBool) {
            let $2 = $.head;
            if ($2 instanceof VBool) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VBool(op(x, y)));
            } else {
              return expects(name, "two Bools");
            }
          } else {
            return expects(name, "two Bools");
          }
        } else {
          return expects(name, "two Bools");
        }
      }
    },
  );
}

function value_equal_lists(loop$xs, loop$ys) {
  while (true) {
    let xs = loop$xs;
    let ys = loop$ys;
    if (xs instanceof $Empty) {
      if (ys instanceof $Empty) {
        return new Ok(true);
      } else {
        return new Ok(false);
      }
    } else if (ys instanceof $Empty) {
      return new Ok(false);
    } else {
      let x = xs.head;
      let rx = xs.tail;
      let y = ys.head;
      let ry = ys.tail;
      let $ = value_equal(x, y);
      if ($ instanceof Ok && $[0]) {
        loop$xs = rx;
        loop$ys = ry;
      } else {
        return $;
      }
    }
  }
}

function value_equal(a, b) {
  $limits.charge(1);
  if (a instanceof VBool && b instanceof VBool) {
    let x = a[0];
    let y = b[0];
    return new Ok(x === y);
  } else if (a instanceof VInt && b instanceof VInt) {
    let x = a[0];
    let y = b[0];
    return new Ok(x === y);
  } else if (a instanceof VList && b instanceof VList) {
    let xs = a[0];
    let ys = b[0];
    return value_equal_lists(xs, ys);
  } else if (a instanceof VData && b instanceof VData) {
    let t1 = a.tag;
    let xs = a.fields;
    let t2 = b.tag;
    let ys = b.fields;
    let $ = t1 === t2;
    if ($) {
      return value_equal_lists(xs, ys);
    } else {
      return new Ok(false);
    }
  } else {
    return new Ok(false);
  }
}

function builtin_not_eq(args) {
  if (args instanceof $Empty) {
    return expects("!=", "two values");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("!=", "two values");
    } else if ($.tail instanceof $Empty) {
      let a = args.head;
      let b = $.head;
      return $result.map(
        value_equal(a, b),
        (equal) => { return new VBool(!equal); },
      );
    } else {
      return expects("!=", "two values");
    }
  }
}

function builtin_eq(args) {
  if (args instanceof $Empty) {
    return expects("==", "two values");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("==", "two values");
    } else if ($.tail instanceof $Empty) {
      let a = args.head;
      let b = $.head;
      return $result.map(
        value_equal(a, b),
        (var0) => { return new VBool(var0); },
      );
    } else {
      return expects("==", "two values");
    }
  }
}

function builtin_rotate(args) {
  if (args instanceof $Empty) {
    return expects("rotate", "a Point, a center Point, and degrees");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("rotate", "a Point, a center Point, and degrees");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("rotate", "a Point, a center Point, and degrees");
      } else if ($1.tail instanceof $Empty) {
        let $2 = args.head;
        if ($2 instanceof VData) {
          let $3 = $2.fields;
          if ($3 instanceof $Empty) {
            return expects("rotate", "a Point, a center Point, and degrees");
          } else {
            let $4 = $3.tail;
            if ($4 instanceof $Empty) {
              return expects("rotate", "a Point, a center Point, and degrees");
            } else if ($4.tail instanceof $Empty) {
              let $5 = $.head;
              if ($5 instanceof VData) {
                let $6 = $5.fields;
                if ($6 instanceof $Empty) {
                  return expects(
                    "rotate",
                    "a Point, a center Point, and degrees",
                  );
                } else {
                  let $7 = $6.tail;
                  if ($7 instanceof $Empty) {
                    return expects(
                      "rotate",
                      "a Point, a center Point, and degrees",
                    );
                  } else if ($7.tail instanceof $Empty) {
                    let $8 = $1.head;
                    if ($8 instanceof VInt) {
                      let $9 = $3.head;
                      if ($9 instanceof VInt) {
                        let $10 = $4.head;
                        if ($10 instanceof VInt) {
                          let $11 = $6.head;
                          if ($11 instanceof VInt) {
                            let $12 = $7.head;
                            if (
                              $12 instanceof VInt &&
                              $2.tag === "Point" &&
                              $5.tag === "Point"
                            ) {
                              let degrees = $8[0];
                              let x = $9[0];
                              let y = $10[0];
                              let cx = $11[0];
                              let cy = $12[0];
                              let rotated = $shape.rotate_point(
                                new $shape.Point(
                                  $int.to_float(x),
                                  $int.to_float(y),
                                ),
                                new $shape.Point(
                                  $int.to_float(cx),
                                  $int.to_float(cy),
                                ),
                                $int.to_float(degrees),
                              );
                              return new Ok(
                                new VData(
                                  "Point",
                                  listPrepend(
                                    new VInt($float.round(rotated.x)),
                                    listPrepend(
                                      new VInt($float.round(rotated.y)),
                                      $List$Empty$const,
                                    ),
                                  ),
                                ),
                              );
                            } else {
                              return expects(
                                "rotate",
                                "a Point, a center Point, and degrees",
                              );
                            }
                          } else {
                            return expects(
                              "rotate",
                              "a Point, a center Point, and degrees",
                            );
                          }
                        } else {
                          return expects(
                            "rotate",
                            "a Point, a center Point, and degrees",
                          );
                        }
                      } else {
                        return expects(
                          "rotate",
                          "a Point, a center Point, and degrees",
                        );
                      }
                    } else {
                      return expects(
                        "rotate",
                        "a Point, a center Point, and degrees",
                      );
                    }
                  } else {
                    return expects(
                      "rotate",
                      "a Point, a center Point, and degrees",
                    );
                  }
                }
              } else {
                return expects("rotate", "a Point, a center Point, and degrees");
              }
            } else {
              return expects("rotate", "a Point, a center Point, and degrees");
            }
          }
        } else {
          return expects("rotate", "a Point, a center Point, and degrees");
        }
      } else {
        return expects("rotate", "a Point, a center Point, and degrees");
      }
    }
  }
}

function hue_channel(p, q, t) {
  let _block;
  let $ = t < 0.0;
  if ($) {
    _block = t + 1.0;
  } else {
    let $1 = t > 1.0;
    if ($1) {
      _block = t - 1.0;
    } else {
      _block = t;
    }
  }
  let t$1 = _block;
  let $1 = t$1 < (1.0 / 6.0);
  if ($1) {
    return p + (((q - p) * 6.0) * t$1);
  } else {
    let $2 = t$1 < 0.5;
    if ($2) {
      return q;
    } else {
      let $3 = t$1 < (2.0 / 3.0);
      if ($3) {
        return p + (((q - p) * ((2.0 / 3.0) - t$1)) * 6.0);
      } else {
        return p;
      }
    }
  }
}

function hsl_to_rgb(h, s, l) {
  let hf = $int.to_float(h) / 360.0;
  let sf = $int.to_float(s) / 100.0;
  let lf = $int.to_float(l) / 100.0;
  let $ = sf === 0.0;
  if ($) {
    let v = $float.round(lf * 255.0);
    return (v * 65536 + v * 256) + v;
  } else {
    let _block;
    let $1 = lf < 0.5;
    if ($1) {
      _block = lf * (1.0 + sf);
    } else {
      _block = (lf + sf) - (lf * sf);
    }
    let q = _block;
    let p = (2.0 * lf) - q;
    let r = $float.round(hue_channel(p, q, hf + (1.0 / 3.0)) * 255.0);
    let g = $float.round(hue_channel(p, q, hf) * 255.0);
    let b = $float.round(hue_channel(p, q, hf - (1.0 / 3.0)) * 255.0);
    return (r * 65536 + g * 256) + b;
  }
}

function positive_mod(n, m) {
  let r = remainderInt(n, m);
  let $ = r < 0;
  if ($) {
    return r + m;
  } else {
    return r;
  }
}

function builtin_hsl(args) {
  if (args instanceof $Empty) {
    return expects("hsl", "three ints");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("hsl", "three ints");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("hsl", "three ints");
      } else if ($1.tail instanceof $Empty) {
        let $2 = args.head;
        if ($2 instanceof VInt) {
          let $3 = $.head;
          if ($3 instanceof VInt) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let h = $2[0];
              let s = $3[0];
              let l = $4[0];
              let h$1 = positive_mod(h, 360);
              let s$1 = $int.clamp(s, 0, 100);
              let l$1 = $int.clamp(l, 0, 100);
              return new Ok(new VInt(hsl_to_rgb(h$1, s$1, l$1)));
            } else {
              return expects("hsl", "three ints");
            }
          } else {
            return expects("hsl", "three ints");
          }
        } else {
          return expects("hsl", "three ints");
        }
      } else {
        return expects("hsl", "three ints");
      }
    }
  }
}

function builtin_rgb(args) {
  if (args instanceof $Empty) {
    return expects("rgb", "three ints");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("rgb", "three ints");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("rgb", "three ints");
      } else if ($1.tail instanceof $Empty) {
        let $2 = args.head;
        if ($2 instanceof VInt) {
          let $3 = $.head;
          if ($3 instanceof VInt) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let r = $2[0];
              let g = $3[0];
              let b = $4[0];
              let r$1 = $int.clamp(r, 0, 255);
              let g$1 = $int.clamp(g, 0, 255);
              let b$1 = $int.clamp(b, 0, 255);
              return new Ok(new VInt((r$1 * 65536 + g$1 * 256) + b$1));
            } else {
              return expects("rgb", "three ints");
            }
          } else {
            return expects("rgb", "three ints");
          }
        } else {
          return expects("rgb", "three ints");
        }
      } else {
        return expects("rgb", "three ints");
      }
    }
  }
}

function builtin_abs(args) {
  if (args instanceof $Empty) {
    return expects("abs", "one int");
  } else if (args.tail instanceof $Empty) {
    let $ = args.head;
    if ($ instanceof VInt) {
      let n = $[0];
      return new Ok(new VInt($int.absolute_value(n)));
    } else {
      return expects("abs", "one int");
    }
  } else {
    return expects("abs", "one int");
  }
}

function builtin_random(args) {
  if (args instanceof $Empty) {
    return expects("random", "two ints");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("random", "two ints");
    } else if ($.tail instanceof $Empty) {
      let $1 = args.head;
      if ($1 instanceof VInt) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let min = $1[0];
          let max = $2[0];
          let $3 = max <= min;
          if ($3) {
            return new Ok(new VInt(min));
          } else {
            return new Ok(
              new VInt(
                min + $float.truncate(
                  $float.random() * $int.to_float(max - min),
                ),
              ),
            );
          }
        } else {
          return expects("random", "two ints");
        }
      } else {
        return expects("random", "two ints");
      }
    } else {
      return expects("random", "two ints");
    }
  }
}

function builtins() {
  return $dict.from_list(
    listPrepend(
      builtin("random", 2, builtin_random),
      listPrepend(
        builtin("abs", 1, builtin_abs),
        listPrepend(
          builtin("rgb", 3, builtin_rgb),
          listPrepend(
            builtin("hsl", 3, builtin_hsl),
            listPrepend(
              builtin("rotate", 3, builtin_rotate),
              listPrepend(
                builtin("==", 2, builtin_eq),
                listPrepend(
                  builtin("!=", 2, builtin_not_eq),
                  listPrepend(
                    bool_op("&&", (x, y) => { return x && y; }),
                    listPrepend(
                      bool_op("||", (x, y) => { return x || y; }),
                      listPrepend(
                        int_op("+", (x, y) => { return x + y; }),
                        listPrepend(
                          int_op("-", (x, y) => { return x - y; }),
                          listPrepend(
                            int_op("*", (x, y) => { return x * y; }),
                            listPrepend(
                              int_op("/", (x, y) => { return divideInt(x, y); }),
                              listPrepend(
                                int_op(
                                  "%",
                                  (x, y) => { return remainderInt(x, y); },
                                ),
                                listPrepend(
                                  int_cmp("<", (x, y) => { return x < y; }),
                                  listPrepend(
                                    int_cmp(">", (x, y) => { return x > y; }),
                                    listPrepend(
                                      int_cmp(
                                        "<=",
                                        (x, y) => { return x <= y; },
                                      ),
                                      listPrepend(
                                        int_cmp(
                                          ">=",
                                          (x, y) => { return x >= y; },
                                        ),
                                        $list.append(
                                          named_colors(),
                                          $list.append(
                                            constructors(),
                                            list_builtins(),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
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
 * A new global frame that binds the built-ins, ready for
 * parser.parse_program to add a program's functions.
 */
export function global_frame() {
  let frame = $mutable_dict.new$();
  let bind = (name, value) => {
    return $mutable_dict.insert(frame, name, value);
  };
  $dict.each(builtins(), bind);
  return frame;
}
