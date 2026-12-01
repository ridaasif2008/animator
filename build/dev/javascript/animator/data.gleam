//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/result
import studio.{type Piece}

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── Library ───────────────────────────────────────────────────────────────────

pub type Drawing {
  Drawing(
    name: String,
    source: String,
    pieces: List(Piece),
    /// Original copied artwork kept under studio pieces ("" = none).
    backdrop: String,
  )
}

pub type Library {
  Library(drawings: List(Drawing), current: String)
}

const storage_key = "animator-library"

/// Starter source used when the user creates a new drawing.
pub const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  // Creative Studio: pick a tool & color, then click the canvas to place shapes.\n  []\n}\n"

/// True when `name` is one of the starter example drawings (read-only in the UI).
pub fn is_builtin(name: String) -> Bool {
  list.any(examples.all, fn(entry) {
    let #(n, _) = entry
    n == name
  })
}

/// Canonical source for a built-in drawing, if `name` is one.
pub fn builtin_source(name: String) -> Result(String, Nil) {
  list.find_map(examples.all, fn(entry) {
    let #(n, source) = entry
    case n == name {
      True -> Ok(source)
      False -> Error(Nil)
    }
  })
}

/// Load the library from localStorage, or the starter examples if nothing is
/// saved / the saved data can't be read. Built-in drawings always get their
/// canonical starter source back (they are not user-editable).
pub fn load() -> Library {
  case storage_get(storage_key) {
    Error(Nil) -> from_examples()
    Ok(raw) ->
      case decode_library(raw) {
        Ok(lib) -> ensure_usable(protect_builtins(lib))
        Error(Nil) -> from_examples()
      }
  }
}

/// Re-apply canonical sources for every built-in name and ensure all starters exist.
fn protect_builtins(library: Library) -> Library {
  let with_canonical =
    list.map(library.drawings, fn(drawing) {
      case builtin_source(drawing.name) {
        Ok(source) -> Drawing(drawing.name, source, [], "")
        Error(Nil) -> drawing
      }
    })
  let existing_names = list.map(with_canonical, fn(d) { d.name })
  let missing =
    list.filter_map(examples.all, fn(entry) {
      let #(name, source) = entry
      case list.contains(existing_names, name) {
        True -> Error(Nil)
        False -> Ok(Drawing(name, source, [], ""))
      }
    })
  Library(..library, drawings: list.append(with_canonical, missing))
}

/// Persist the whole library under one localStorage key.
pub fn save(library: Library) -> Nil {
  storage_set(storage_key, encode_library(library))
}

/// Source of the currently selected drawing.
pub fn current_source(library: Library) -> String {
  case find_drawing(library, library.current) {
    Ok(drawing) -> drawing.source
    Error(Nil) ->
      case list.first(library.drawings) {
        Ok(drawing) -> drawing.source
        Error(Nil) -> new_drawing_source
      }
  }
}

/// Studio pieces saved with the current drawing (empty for starters / hand-edited).
pub fn current_pieces(library: Library) -> List(Piece) {
  case find_drawing(library, library.current) {
    Ok(drawing) -> drawing.pieces
    Error(Nil) -> []
  }
}

/// Copied starter artwork kept under studio edits ("" if none).
pub fn current_backdrop(library: Library) -> String {
  case find_drawing(library, library.current) {
    Ok(drawing) -> drawing.backdrop
    Error(Nil) -> ""
  }
}

/// Replace the current drawing's source, studio pieces, and backdrop.
/// Built-in starters are immutable — returns the library unchanged.
pub fn update_current(
  library: Library,
  source: String,
  pieces: List(Piece),
  backdrop: String,
) -> Library {
  case is_builtin(library.current) {
    True -> library
    False -> {
      let drawings =
        list.map(library.drawings, fn(drawing) {
          case drawing.name == library.current {
            True ->
              Drawing(
                ..drawing,
                source: source,
                pieces: pieces,
                backdrop: backdrop,
              )
            False -> drawing
          }
        })
      Library(..library, drawings: drawings)
    }
  }
}

/// Replace the current drawing's source (keeps the same selection).
/// Built-in starters are immutable — returns the library unchanged.
/// Clears studio pieces/backdrop when rewritten from outside the studio.
pub fn update_current_source(library: Library, source: String) -> Library {
  update_current(library, source, [], "")
}

/// Select an existing drawing by name. No-op if the name is unknown.
pub fn select(library: Library, name: String) -> Library {
  case find_drawing(library, name) {
    Ok(_) -> Library(..library, current: name)
    Error(Nil) -> library
  }
}

/// Add a new named drawing (or select it if the name already exists) and make
/// it current.
pub fn add_drawing(library: Library, name: String, source: String) -> Library {
  add_drawing_full(library, name, source, [], "")
}

/// Like `add_drawing`, but keeps Creative Studio pieces and optional backdrop.
pub fn add_drawing_with_pieces(
  library: Library,
  name: String,
  source: String,
  pieces: List(Piece),
) -> Library {
  add_drawing_full(library, name, source, pieces, "")
}

pub fn add_drawing_full(
  library: Library,
  name: String,
  source: String,
  pieces: List(Piece),
  backdrop: String,
) -> Library {
  case find_drawing(library, name) {
    Ok(_) -> Library(..library, current: name)
    Error(Nil) ->
      Library(
        drawings: list.append(library.drawings, [
          Drawing(name, source, pieces, backdrop),
        ]),
        current: name,
      )
  }
}

/// Remove the currently selected drawing. Built-ins cannot be deleted. If none
/// remain, restore the starter examples. Otherwise select the next drawing.
pub fn delete_current(library: Library) -> Library {
  case is_builtin(library.current) {
    True -> library
    False -> {
      let remaining =
        list.filter(library.drawings, fn(drawing) {
          drawing.name != library.current
        })
      case remaining {
        [] -> from_examples()
        [first, ..] -> {
          let current = case next_after(library.drawings, library.current) {
            Ok(name) -> name
            Error(Nil) -> first.name
          }
          ensure_usable(protect_builtins(Library(
            drawings: remaining,
            current: current,
          )))
        }
      }
    }
  }
}

fn next_after(drawings: List(Drawing), name: String) -> Result(String, Nil) {
  case drawings {
    [Drawing(n, _, _, _), Drawing(following, _, _, _), ..] if n == name ->
      Ok(following)
    [_, ..rest] -> next_after(rest, name)
    [] -> Error(Nil)
  }
}

fn find_drawing(library: Library, name: String) -> Result(Drawing, Nil) {
  list.find(library.drawings, fn(drawing) { drawing.name == name })
}

/// Fresh library with only the starter example drawings (fan, spiral, …).
pub fn defaults() -> Library {
  from_examples()
}

fn from_examples() -> Library {
  let drawings =
    list.map(examples.all, fn(entry) {
      let #(name, source) = entry
      Drawing(name, source, [], "")
    })
  let current = case list.first(drawings) {
    Ok(drawing) -> drawing.name
    Error(Nil) -> "drawing"
  }
  Library(drawings:, current:)
}

fn ensure_usable(library: Library) -> Library {
  case library.drawings {
    [] -> from_examples()
    _ ->
      case find_drawing(library, library.current) {
        Ok(_) -> library
        Error(Nil) -> {
          let assert Ok(first) = list.first(library.drawings)
          Library(..library, current: first.name)
        }
      }
  }
}

fn encode_library(library: Library) -> String {
  json.object([
    #("current", json.string(library.current)),
    #(
      "drawings",
      json.array(library.drawings, fn(drawing) {
        json.object([
          #("name", json.string(drawing.name)),
          #("source", json.string(drawing.source)),
          #("pieces", json.array(drawing.pieces, studio.encode_piece)),
          #("backdrop", json.string(drawing.backdrop)),
        ])
      }),
    ),
  ])
  |> json.to_string
}

fn decode_library(raw: String) -> Result(Library, Nil) {
  let drawing_decoder = {
    use name <- decode.field("name", decode.string)
    use source <- decode.field("source", decode.string)
    use pieces <- decode.optional_field(
      "pieces",
      [],
      decode.list(studio.piece_decoder()),
    )
    use backdrop <- decode.optional_field("backdrop", "", decode.string)
    decode.success(Drawing(name, source, pieces, backdrop))
  }
  let library_decoder = {
    use current <- decode.field("current", decode.string)
    use drawings <- decode.field("drawings", decode.list(drawing_decoder))
    decode.success(Library(drawings:, current:))
  }
  json.parse(from: raw, using: library_decoder)
  |> result.replace_error(Nil)
}
