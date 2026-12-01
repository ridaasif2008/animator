//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $studio from "./studio.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const FILEPATH = "src/data.gleam";

export class Drawing extends $CustomType {
  constructor(name, source, pieces, backdrop) {
    super();
    this.name = name;
    this.source = source;
    this.pieces = pieces;
    this.backdrop = backdrop;
  }
}
export const Drawing$Drawing = (name, source, pieces, backdrop) =>
  new Drawing(name, source, pieces, backdrop);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;
export const Drawing$Drawing$pieces = (value) => value.pieces;
export const Drawing$Drawing$2 = (value) => value.pieces;
export const Drawing$Drawing$backdrop = (value) => value.backdrop;
export const Drawing$Drawing$3 = (value) => value.backdrop;

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const storage_key = "animator-library";

/**
 * Starter source used when the user creates a new drawing.
 */
export const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  // Creative Studio: pick a tool & color, then click the canvas to place shapes.\n  []\n}\n";

/**
 * True when `name` is one of the starter example drawings (read-only in the UI).
 */
export function is_builtin(name) {
  return $list.any(
    $examples.all,
    (entry) => {
      let n = entry[0];
      return n === name;
    },
  );
}

/**
 * Canonical source for a built-in drawing, if `name` is one.
 */
export function builtin_source(name) {
  return $list.find_map(
    $examples.all,
    (entry) => {
      let n = entry[0];
      let source = entry[1];
      let $ = n === name;
      if ($) {
        return new Ok(source);
      } else {
        return new Error(undefined);
      }
    },
  );
}

function from_examples() {
  let drawings = $list.map(
    $examples.all,
    (entry) => {
      let name = entry[0];
      let source = entry[1];
      return new Drawing(name, source, $List$Empty$const, "");
    },
  );
  let _block;
  let $ = $list.first(drawings);
  if ($ instanceof Ok) {
    let drawing = $[0];
    _block = drawing.name;
  } else {
    _block = "drawing";
  }
  let current = _block;
  return new Library(drawings, current);
}

/**
 * Re-apply canonical sources for every built-in name and ensure all starters exist.
 * 
 * @ignore
 */
function protect_builtins(library) {
  let with_canonical = $list.map(
    library.drawings,
    (drawing) => {
      let $ = builtin_source(drawing.name);
      if ($ instanceof Ok) {
        let source = $[0];
        return new Drawing(drawing.name, source, $List$Empty$const, "");
      } else {
        return drawing;
      }
    },
  );
  let existing_names = $list.map(with_canonical, (d) => { return d.name; });
  let missing = $list.filter_map(
    $examples.all,
    (entry) => {
      let name = entry[0];
      let source = entry[1];
      let $ = $list.contains(existing_names, name);
      if ($) {
        return new Error(undefined);
      } else {
        return new Ok(new Drawing(name, source, $List$Empty$const, ""));
      }
    },
  );
  return new Library($list.append(with_canonical, missing), library.current);
}

function find_drawing(library, name) {
  return $list.find(
    library.drawings,
    (drawing) => { return drawing.name === name; },
  );
}

function ensure_usable(library) {
  let $ = library.drawings;
  if ($ instanceof $Empty) {
    return from_examples();
  } else {
    let $1 = find_drawing(library, library.current);
    if ($1 instanceof Ok) {
      return library;
    } else {
      let $2 = $list.first(library.drawings);
      let first;
      if ($2 instanceof Ok) {
        first = $2[0];
      } else {
        throw makeError(
          "let_assert",
          FILEPATH,
          "data",
          281,
          "ensure_usable",
          "Pattern match failed, no pattern matched the value.",
          {
            value: $2,
            start: 8725,
            end: 8776,
            pattern_start: 8736,
            pattern_end: 8745
          }
        )
      }
      return new Library(library.drawings, first.name);
    }
  }
}

function decode_library(raw) {
  let drawing_decoder = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => {
          return $decode.optional_field(
            "pieces",
            $List$Empty$const,
            $decode.list($studio.piece_decoder()),
            (pieces) => {
              return $decode.optional_field(
                "backdrop",
                "",
                $decode.string,
                (backdrop) => {
                  return $decode.success(
                    new Drawing(name, source, pieces, backdrop),
                  );
                },
              );
            },
          );
        },
      );
    },
  );
  let library_decoder = $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
  let _pipe = $json.parse(raw, library_decoder);
  return $result.replace_error(_pipe, undefined);
}

/**
 * Load the library from localStorage, or the starter examples if nothing is
 * saved / the saved data can't be read. Built-in drawings always get their
 * canonical starter source back (they are not user-editable).
 */
export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = decode_library(raw);
    if ($1 instanceof Ok) {
      let lib = $1[0];
      return ensure_usable(protect_builtins(lib));
    } else {
      return from_examples();
    }
  } else {
    return from_examples();
  }
}

function encode_library(library) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (drawing) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(drawing.name)],
                  listPrepend(
                    ["source", $json.string(drawing.source)],
                    listPrepend(
                      [
                        "pieces",
                        $json.array(drawing.pieces, $studio.encode_piece),
                      ],
                      listPrepend(
                        ["backdrop", $json.string(drawing.backdrop)],
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  return $json.to_string(_pipe);
}

/**
 * Persist the whole library under one localStorage key.
 */
export function save(library) {
  return storage_set(storage_key, encode_library(library));
}

/**
 * Source of the currently selected drawing.
 */
export function current_source(library) {
  let $ = find_drawing(library, library.current);
  if ($ instanceof Ok) {
    let drawing = $[0];
    return drawing.source;
  } else {
    let $1 = $list.first(library.drawings);
    if ($1 instanceof Ok) {
      let drawing = $1[0];
      return drawing.source;
    } else {
      return new_drawing_source;
    }
  }
}

/**
 * Studio pieces saved with the current drawing (empty for starters / hand-edited).
 */
export function current_pieces(library) {
  let $ = find_drawing(library, library.current);
  if ($ instanceof Ok) {
    let drawing = $[0];
    return drawing.pieces;
  } else {
    return $List$Empty$const;
  }
}

/**
 * Copied starter artwork kept under studio edits ("" if none).
 */
export function current_backdrop(library) {
  let $ = find_drawing(library, library.current);
  if ($ instanceof Ok) {
    let drawing = $[0];
    return drawing.backdrop;
  } else {
    return "";
  }
}

/**
 * Replace the current drawing's source, studio pieces, and backdrop.
 * Built-in starters are immutable — returns the library unchanged.
 */
export function update_current(library, source, pieces, backdrop) {
  let $ = is_builtin(library.current);
  if ($) {
    return library;
  } else {
    let drawings = $list.map(
      library.drawings,
      (drawing) => {
        let $1 = drawing.name === library.current;
        if ($1) {
          return new Drawing(drawing.name, source, pieces, backdrop);
        } else {
          return drawing;
        }
      },
    );
    return new Library(drawings, library.current);
  }
}

/**
 * Replace the current drawing's source (keeps the same selection).
 * Built-in starters are immutable — returns the library unchanged.
 * Clears studio pieces/backdrop when rewritten from outside the studio.
 */
export function update_current_source(library, source) {
  return update_current(library, source, $List$Empty$const, "");
}

/**
 * Select an existing drawing by name. No-op if the name is unknown.
 */
export function select(library, name) {
  let $ = find_drawing(library, name);
  if ($ instanceof Ok) {
    return new Library(library.drawings, name);
  } else {
    return library;
  }
}

export function add_drawing_full(library, name, source, pieces, backdrop) {
  let $ = find_drawing(library, name);
  if ($ instanceof Ok) {
    return new Library(library.drawings, name);
  } else {
    return new Library(
      $list.append(
        library.drawings,
        listPrepend(
          new Drawing(name, source, pieces, backdrop),
          $List$Empty$const,
        ),
      ),
      name,
    );
  }
}

/**
 * Add a new named drawing (or select it if the name already exists) and make
 * it current.
 */
export function add_drawing(library, name, source) {
  return add_drawing_full(library, name, source, $List$Empty$const, "");
}

/**
 * Like `add_drawing`, but keeps Creative Studio pieces and optional backdrop.
 */
export function add_drawing_with_pieces(library, name, source, pieces) {
  return add_drawing_full(library, name, source, pieces, "");
}

function next_after(loop$drawings, loop$name) {
  while (true) {
    let drawings = loop$drawings;
    let name = loop$name;
    if (drawings instanceof $Empty) {
      return new Error(undefined);
    } else {
      let $ = drawings.tail;
      if ($ instanceof $Empty) {
        let rest = $;
        loop$drawings = rest;
        loop$name = name;
      } else {
        let n = drawings.head.name;
        if (n === name) {
          let following = $.head.name;
          return new Ok(following);
        } else {
          let rest = $;
          loop$drawings = rest;
          loop$name = name;
        }
      }
    }
  }
}

/**
 * Remove the currently selected drawing. Built-ins cannot be deleted. If none
 * remain, restore the starter examples. Otherwise select the next drawing.
 */
export function delete_current(library) {
  let $ = is_builtin(library.current);
  if ($) {
    return library;
  } else {
    let remaining = $list.filter(
      library.drawings,
      (drawing) => { return drawing.name !== library.current; },
    );
    if (remaining instanceof $Empty) {
      return from_examples();
    } else {
      let first = remaining.head;
      let _block;
      let $1 = next_after(library.drawings, library.current);
      if ($1 instanceof Ok) {
        let name = $1[0];
        _block = name;
      } else {
        _block = first.name;
      }
      let current = _block;
      return ensure_usable(protect_builtins(new Library(remaining, current)));
    }
  }
}

/**
 * Fresh library with only the starter example drawings (fan, spiral, …).
 */
export function defaults() {
  return from_examples();
}
