//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  isEqual,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import * as $studio from "./studio.mjs";
import { Piece } from "./studio.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, shape_slider, speed, library, tool, brush_tool, color, filled, sides, loop, grid, pieces, backdrop, selected, naming, copying, confirming_delete, confirming_reset) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.library = library;
    this.tool = tool;
    this.brush_tool = brush_tool;
    this.color = color;
    this.filled = filled;
    this.sides = sides;
    this.loop = loop;
    this.grid = grid;
    this.pieces = pieces;
    this.backdrop = backdrop;
    this.selected = selected;
    this.naming = naming;
    this.copying = copying;
    this.confirming_delete = confirming_delete;
    this.confirming_reset = confirming_reset;
  }
}
export const Model$Model = (source, code_open, error, shape_slider, speed, library, tool, brush_tool, color, filled, sides, loop, grid, pieces, backdrop, selected, naming, copying, confirming_delete, confirming_reset) =>
  new Model(source,
  code_open,
  error,
  shape_slider,
  speed,
  library,
  tool,
  brush_tool,
  color,
  filled,
  sides,
  loop,
  grid,
  pieces,
  backdrop,
  selected,
  naming,
  copying,
  confirming_delete,
  confirming_reset);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$library = (value) => value.library;
export const Model$Model$5 = (value) => value.library;
export const Model$Model$tool = (value) => value.tool;
export const Model$Model$6 = (value) => value.tool;
export const Model$Model$brush_tool = (value) => value.brush_tool;
export const Model$Model$7 = (value) => value.brush_tool;
export const Model$Model$color = (value) => value.color;
export const Model$Model$8 = (value) => value.color;
export const Model$Model$filled = (value) => value.filled;
export const Model$Model$9 = (value) => value.filled;
export const Model$Model$sides = (value) => value.sides;
export const Model$Model$10 = (value) => value.sides;
export const Model$Model$loop = (value) => value.loop;
export const Model$Model$11 = (value) => value.loop;
export const Model$Model$grid = (value) => value.grid;
export const Model$Model$12 = (value) => value.grid;
export const Model$Model$pieces = (value) => value.pieces;
export const Model$Model$13 = (value) => value.pieces;
export const Model$Model$backdrop = (value) => value.backdrop;
export const Model$Model$14 = (value) => value.backdrop;
export const Model$Model$selected = (value) => value.selected;
export const Model$Model$15 = (value) => value.selected;
export const Model$Model$naming = (value) => value.naming;
export const Model$Model$16 = (value) => value.naming;
export const Model$Model$copying = (value) => value.copying;
export const Model$Model$17 = (value) => value.copying;
export const Model$Model$confirming_delete = (value) => value.confirming_delete;
export const Model$Model$18 = (value) => value.confirming_delete;
export const Model$Model$confirming_reset = (value) => value.confirming_reset;
export const Model$Model$19 = (value) => value.confirming_reset;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

/**
 * Play the reveal animation from the start.
 */
export class Animate extends $CustomType {}
export const Msg$Animate$const = new Animate();
export const Msg$Animate = () => Msg$Animate$const;
export const Msg$isAnimate = (value) => value instanceof Animate;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class SetNewName extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetNewName = ($0) => new SetNewName($0);
export const Msg$isSetNewName = (value) => value instanceof SetNewName;
export const Msg$SetNewName$0 = (value) => value[0];

export class ConfirmNewDrawing extends $CustomType {}
export const Msg$ConfirmNewDrawing$const = new ConfirmNewDrawing();
export const Msg$ConfirmNewDrawing = () => Msg$ConfirmNewDrawing$const;
export const Msg$isConfirmNewDrawing = (value) =>
  value instanceof ConfirmNewDrawing;

export class CancelNewDrawing extends $CustomType {}
export const Msg$CancelNewDrawing$const = new CancelNewDrawing();
export const Msg$CancelNewDrawing = () => Msg$CancelNewDrawing$const;
export const Msg$isCancelNewDrawing = (value) =>
  value instanceof CancelNewDrawing;

export class AskCopyDrawing extends $CustomType {}
export const Msg$AskCopyDrawing$const = new AskCopyDrawing();
export const Msg$AskCopyDrawing = () => Msg$AskCopyDrawing$const;
export const Msg$isAskCopyDrawing = (value) => value instanceof AskCopyDrawing;

export class AskDeleteDrawing extends $CustomType {}
export const Msg$AskDeleteDrawing$const = new AskDeleteDrawing();
export const Msg$AskDeleteDrawing = () => Msg$AskDeleteDrawing$const;
export const Msg$isAskDeleteDrawing = (value) =>
  value instanceof AskDeleteDrawing;

export class ConfirmDeleteDrawing extends $CustomType {}
export const Msg$ConfirmDeleteDrawing$const = new ConfirmDeleteDrawing();
export const Msg$ConfirmDeleteDrawing = () => Msg$ConfirmDeleteDrawing$const;
export const Msg$isConfirmDeleteDrawing = (value) =>
  value instanceof ConfirmDeleteDrawing;

export class CancelDeleteDrawing extends $CustomType {}
export const Msg$CancelDeleteDrawing$const = new CancelDeleteDrawing();
export const Msg$CancelDeleteDrawing = () => Msg$CancelDeleteDrawing$const;
export const Msg$isCancelDeleteDrawing = (value) =>
  value instanceof CancelDeleteDrawing;

export class AskResetAll extends $CustomType {}
export const Msg$AskResetAll$const = new AskResetAll();
export const Msg$AskResetAll = () => Msg$AskResetAll$const;
export const Msg$isAskResetAll = (value) => value instanceof AskResetAll;

export class ConfirmResetAll extends $CustomType {}
export const Msg$ConfirmResetAll$const = new ConfirmResetAll();
export const Msg$ConfirmResetAll = () => Msg$ConfirmResetAll$const;
export const Msg$isConfirmResetAll = (value) =>
  value instanceof ConfirmResetAll;

export class CancelResetAll extends $CustomType {}
export const Msg$CancelResetAll$const = new CancelResetAll();
export const Msg$CancelResetAll = () => Msg$CancelResetAll$const;
export const Msg$isCancelResetAll = (value) => value instanceof CancelResetAll;

export class SetTool extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetTool = ($0) => new SetTool($0);
export const Msg$isSetTool = (value) => value instanceof SetTool;
export const Msg$SetTool$0 = (value) => value[0];

export class SetColor extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetColor = ($0) => new SetColor($0);
export const Msg$isSetColor = (value) => value instanceof SetColor;
export const Msg$SetColor$0 = (value) => value[0];

export class ToggleFill extends $CustomType {}
export const Msg$ToggleFill$const = new ToggleFill();
export const Msg$ToggleFill = () => Msg$ToggleFill$const;
export const Msg$isToggleFill = (value) => value instanceof ToggleFill;

export class SetSides extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSides = ($0) => new SetSides($0);
export const Msg$isSetSides = (value) => value instanceof SetSides;
export const Msg$SetSides$0 = (value) => value[0];

export class ToggleLoop extends $CustomType {}
export const Msg$ToggleLoop$const = new ToggleLoop();
export const Msg$ToggleLoop = () => Msg$ToggleLoop$const;
export const Msg$isToggleLoop = (value) => value instanceof ToggleLoop;

export class ToggleGrid extends $CustomType {}
export const Msg$ToggleGrid$const = new ToggleGrid();
export const Msg$ToggleGrid = () => Msg$ToggleGrid$const;
export const Msg$isToggleGrid = (value) => value instanceof ToggleGrid;

export class StudioPlace extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$StudioPlace = ($0, $1) => new StudioPlace($0, $1);
export const Msg$isStudioPlace = (value) => value instanceof StudioPlace;
export const Msg$StudioPlace$0 = (value) => value[0];
export const Msg$StudioPlace$1 = (value) => value[1];

export class StudioStroke extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$StudioStroke = ($0, $1) => new StudioStroke($0, $1);
export const Msg$isStudioStroke = (value) => value instanceof StudioStroke;
export const Msg$StudioStroke$0 = (value) => value[0];
export const Msg$StudioStroke$1 = (value) => value[1];

export class UndoPiece extends $CustomType {}
export const Msg$UndoPiece$const = new UndoPiece();
export const Msg$UndoPiece = () => Msg$UndoPiece$const;
export const Msg$isUndoPiece = (value) => value instanceof UndoPiece;

export class ClearStudio extends $CustomType {}
export const Msg$ClearStudio$const = new ClearStudio();
export const Msg$ClearStudio = () => Msg$ClearStudio$const;
export const Msg$isClearStudio = (value) => value instanceof ClearStudio;

export class DeselectPiece extends $CustomType {}
export const Msg$DeselectPiece$const = new DeselectPiece();
export const Msg$DeselectPiece = () => Msg$DeselectPiece$const;
export const Msg$isDeselectPiece = (value) => value instanceof DeselectPiece;

export class DeleteSelected extends $CustomType {}
export const Msg$DeleteSelected$const = new DeleteSelected();
export const Msg$DeleteSelected = () => Msg$DeleteSelected$const;
export const Msg$isDeleteSelected = (value) => value instanceof DeleteSelected;

export class LayerForward extends $CustomType {}
export const Msg$LayerForward$const = new LayerForward();
export const Msg$LayerForward = () => Msg$LayerForward$const;
export const Msg$isLayerForward = (value) => value instanceof LayerForward;

export class LayerBack extends $CustomType {}
export const Msg$LayerBack$const = new LayerBack();
export const Msg$LayerBack = () => Msg$LayerBack$const;
export const Msg$isLayerBack = (value) => value instanceof LayerBack;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

/**
 * Show the finished drawing immediately (edits / load).
 * 
 * @ignore
 */
class ShowComplete extends $CustomType {}
const DrawUpdate$ShowComplete$const = new ShowComplete();

/**
 * Leave the clock alone (morph slider while animating).
 * 
 * @ignore
 */
class KeepClock extends $CustomType {}
const DrawUpdate$KeepClock$const = new KeepClock();

const default_speed = 1.0;

const default_shape = 10;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://ridaasif2008.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = true;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/1t_7VFi5-RiADtNbqilIUrjTRezt5sa02/view?usp=sharing";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = true;

function mount_studio_input(tool) {
  let _block;
  let $ = $studio.is_free(tool);
  if ($) {
    _block = "draw";
  } else {
    _block = "place";
  }
  let mode = _block;
  return $effect.from(
    (dispatch) => {
      $render.set_interaction_mode(mode);
      $render.set_world_click_handler(
        (x, y) => { return dispatch(new StudioPlace(x, y)); },
      );
      return $render.set_stroke_handler(
        (xs, ys) => { return dispatch(new StudioStroke(xs, ys)); },
      );
    },
  );
}

function mount_editor(source, read_only) {
  return $editor.mount(
    source,
    read_only,
    (var0) => { return new SetCode(var0); },
  );
}

function persist(library) {
  return $effect.from((_) => { return $data.save(library); });
}

/**
 * When a drawing has studio pieces, rebuild draw() so morph (spin/grow) matches
 * the current generator — including free-draw strokes and any copied backdrop.
 * 
 * @ignore
 */
function sync_studio_source(library, pieces, backdrop) {
  if (pieces instanceof $Empty) {
    return [library, $data.current_source(library)];
  } else {
    let source = $studio.generate_source(pieces, backdrop);
    return [$data.update_current(library, source, pieces, backdrop), source];
  }
}

export function init(_) {
  let library = $data.load();
  let pieces = $data.current_pieces(library);
  let backdrop = $data.current_backdrop(library);
  let $ = sync_studio_source(library, pieces, backdrop);
  let library$1 = $[0];
  let source = $[1];
  return [
    new Model(
      source,
      true,
      "",
      default_shape,
      default_speed,
      library$1,
      $studio.Tool$ToolCircle$const,
      $studio.Tool$ToolCircle$const,
      "purple",
      false,
      6,
      false,
      false,
      pieces,
      backdrop,
      Option$None$const,
      Option$None$const,
      false,
      false,
      false,
    ),
    $effect.batch(
      listPrepend(
        persist(library$1),
        listPrepend(
          mount_editor(source, $data.is_builtin(library$1.current)),
          listPrepend(
            $effect.from(
              (dispatch) => { return dispatch(new SetCode(source)); },
            ),
            listPrepend(
              mount_studio_input($studio.Tool$ToolCircle$const),
              listPrepend(
                $effect.from(
                  (_) => {
                    $render.set_loop_playback(false);
                    return $render.set_grid_overlay(false);
                  },
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  ];
}

function is_readonly(model) {
  return $data.is_builtin(model.library.current);
}

function readonly_notice(model) {
  return [
    new Model(
      model.source,
      model.code_open,
      "Starter drawings are read-only — use \"copy to new\" to edit a duplicate.",
      model.shape_slider,
      model.speed,
      model.library,
      model.tool,
      model.brush_tool,
      model.color,
      model.filled,
      model.sides,
      model.loop,
      model.grid,
      model.pieces,
      model.backdrop,
      model.selected,
      model.naming,
      model.copying,
      model.confirming_delete,
      model.confirming_reset,
    ),
    $effect.none(),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function open_drawing(model, name) {
  let library = $data.select(model.library, name);
  let pieces = $data.current_pieces(library);
  let backdrop = $data.current_backdrop(library);
  let $ = sync_studio_source(library, pieces, backdrop);
  let library$1 = $[0];
  let source = $[1];
  let model$1 = new Model(
    source,
    model.code_open,
    "",
    model.shape_slider,
    model.speed,
    library$1,
    model.tool,
    model.brush_tool,
    model.color,
    model.filled,
    model.sides,
    model.loop,
    model.grid,
    pieces,
    backdrop,
    Option$None$const,
    Option$None$const,
    model.copying,
    model.confirming_delete,
    model.confirming_reset,
  );
  return [
    model$1,
    $effect.batch(
      listPrepend(
        persist(library$1),
        listPrepend(
          mount_editor(source, $data.is_builtin(library$1.current)),
          listPrepend(
            $effect.from(
              (dispatch) => { return dispatch(new SetCode(source)); },
            ),
            listPrepend(mount_studio_input(model$1.tool), $List$Empty$const),
          ),
        ),
      ),
    ),
  ];
}

function parse_speed(raw) {
  let $ = $float.parse(raw);
  if ($ instanceof Ok) {
    return $;
  } else {
    let $1 = $int.parse(raw);
    if ($1 instanceof Ok) {
      let n = $1[0];
      return new Ok($int.to_float(n));
    } else {
      return $1;
    }
  }
}

function clear_drawing() {
  return $effect.from((_) => { return $render.set_drawing($List$Empty$const); });
}

function push_drawing(paths, update) {
  return $effect.from(
    (_) => {
      let rendered = $list.map(
        paths,
        (path) => { return $render.render_path(path, "#cfe3ff"); },
      );
      $render.set_drawing(rendered);
      if (update instanceof ShowComplete) {
        return $render.seek_to_end();
      } else {
        return undefined;
      }
    },
  );
}

function select_at(model, x, y) {
  let $ = $studio.hit_test(model.pieces, x, y);
  if ($ instanceof Some) {
    let i = $[0];
    let $1 = $studio.piece_at(model.pieces, i);
    if ($1 instanceof Some) {
      let piece = $1[0];
      return [
        new Model(
          model.source,
          model.code_open,
          "",
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          piece.color,
          piece.filled,
          piece.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          new Some(i),
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        $effect.none(),
      ];
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          Option$None$const,
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        $effect.none(),
      ];
    }
  } else {
    return [
      new Model(
        model.source,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        Option$None$const,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  }
}

function shift_selection_after_undo(selected) {
  if (selected instanceof Some) {
    let $ = selected[0];
    if ($ === 0) {
      return Option$None$const;
    } else {
      let i = $;
      return new Some(i - 1);
    }
  } else {
    return selected;
  }
}

function apply_studio_pieces(model, pieces) {
  let source = $studio.generate_source(pieces, model.backdrop);
  let model$1 = new Model(
    source,
    model.code_open,
    model.error,
    model.shape_slider,
    model.speed,
    model.library,
    model.tool,
    model.brush_tool,
    model.color,
    model.filled,
    model.sides,
    model.loop,
    model.grid,
    pieces,
    model.backdrop,
    model.selected,
    model.naming,
    model.copying,
    model.confirming_delete,
    model.confirming_reset,
  );
  let $ = update(model$1, new SetCode(source));
  let model$2 = $[0];
  let run_eff = $[1];
  return [
    model$2,
    $effect.batch(
      listPrepend(
        run_eff,
        listPrepend(
          mount_editor(source, false),
          listPrepend(mount_studio_input(model$2.tool), $List$Empty$const),
        ),
      ),
    ),
  ];
}

function move_selected_layer(model, delta) {
  let $ = is_readonly(model);
  let $1 = model.selected;
  if ($) {
    return readonly_notice(model);
  } else if ($1 instanceof Some) {
    let i = $1[0];
    let $2 = $studio.move_piece(model.pieces, i, delta);
    let pieces = $2[0];
    let next = $2[1];
    let $3 = (next === i) && (isEqual(pieces, model.pieces));
    if ($3) {
      return [model, $effect.none()];
    } else {
      return apply_studio_pieces(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          new Some(next),
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        pieces,
      );
    }
  } else {
    return [model, $effect.none()];
  }
}

function update_selected_piece(model, index, update_piece) {
  let $ = $studio.piece_at(model.pieces, index);
  if ($ instanceof Some) {
    let piece = $[0];
    return apply_studio_pieces(
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        new Some(index),
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $studio.replace_at(model.pieces, index, update_piece(piece)),
    );
  } else {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        Option$None$const,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let $ = is_readonly(model);
    if ($) {
      let $1 = run_source(model.shape_slider, text);
      if ($1 instanceof Ok) {
        let paths = $1[0];
        return [
          new Model(
            text,
            model.code_open,
            "",
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          $effect.batch(
            listPrepend(
              push_drawing(paths, DrawUpdate$ShowComplete$const),
              listPrepend(
                $effect.from((_) => { return $render.set_speed(model.speed); }),
                listPrepend(mount_studio_input(model.tool), $List$Empty$const),
              ),
            ),
          ),
        ];
      } else {
        let msg$1 = $1[0];
        return [
          new Model(
            text,
            model.code_open,
            msg$1,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          clear_drawing(),
        ];
      }
    } else {
      let expected = $studio.generate_source(model.pieces, model.backdrop);
      let _block;
      let $2 = expected === text;
      if ($2) {
        _block = [model.pieces, model.backdrop];
      } else {
        _block = [$List$Empty$const, ""];
      }
      let $1 = _block;
      let pieces = $1[0];
      let backdrop = $1[1];
      let _block$1;
      if (pieces instanceof $Empty) {
        _block$1 = Option$None$const;
      } else {
        _block$1 = model.selected;
      }
      let selected = _block$1;
      let library = $data.update_current(model.library, text, pieces, backdrop);
      let model$1 = new Model(
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        pieces,
        backdrop,
        selected,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      );
      let save = persist(library);
      let $3 = run_source(model$1.shape_slider, text);
      if ($3 instanceof Ok) {
        let paths = $3[0];
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            "",
            model$1.shape_slider,
            model$1.speed,
            model$1.library,
            model$1.tool,
            model$1.brush_tool,
            model$1.color,
            model$1.filled,
            model$1.sides,
            model$1.loop,
            model$1.grid,
            model$1.pieces,
            model$1.backdrop,
            model$1.selected,
            model$1.naming,
            model$1.copying,
            model$1.confirming_delete,
            model$1.confirming_reset,
          ),
          $effect.batch(
            listPrepend(
              save,
              listPrepend(
                push_drawing(paths, DrawUpdate$ShowComplete$const),
                listPrepend(
                  $effect.from(
                    (_) => { return $render.set_speed(model$1.speed); },
                  ),
                  listPrepend(
                    mount_studio_input(model$1.tool),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ];
      } else {
        let msg$1 = $3[0];
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            msg$1,
            model$1.shape_slider,
            model$1.speed,
            model$1.library,
            model$1.tool,
            model$1.brush_tool,
            model$1.color,
            model$1.filled,
            model$1.sides,
            model$1.loop,
            model$1.grid,
            model$1.pieces,
            model$1.backdrop,
            model$1.selected,
            model$1.naming,
            model$1.copying,
            model$1.confirming_delete,
            model$1.confirming_reset,
          ),
          $effect.batch(
            listPrepend(save, listPrepend(clear_drawing(), $List$Empty$const)),
          ),
        ];
      }
    }
  } else if (msg instanceof SetShapeSlider) {
    let raw = msg[0];
    let $ = $int.parse(raw);
    if ($ instanceof Ok) {
      let value = $[0];
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.error,
        value,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      );
      let $1 = run_source(value, model$1.source);
      if ($1 instanceof Ok) {
        let paths = $1[0];
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            "",
            model$1.shape_slider,
            model$1.speed,
            model$1.library,
            model$1.tool,
            model$1.brush_tool,
            model$1.color,
            model$1.filled,
            model$1.sides,
            model$1.loop,
            model$1.grid,
            model$1.pieces,
            model$1.backdrop,
            model$1.selected,
            model$1.naming,
            model$1.copying,
            model$1.confirming_delete,
            model$1.confirming_reset,
          ),
          push_drawing(paths, DrawUpdate$KeepClock$const),
        ];
      } else {
        let msg$1 = $1[0];
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            msg$1,
            model$1.shape_slider,
            model$1.speed,
            model$1.library,
            model$1.tool,
            model$1.brush_tool,
            model$1.color,
            model$1.filled,
            model$1.sides,
            model$1.loop,
            model$1.grid,
            model$1.pieces,
            model$1.backdrop,
            model$1.selected,
            model$1.naming,
            model$1.copying,
            model$1.confirming_delete,
            model$1.confirming_reset,
          ),
          clear_drawing(),
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let raw = msg[0];
    let $ = parse_speed(raw);
    if ($ instanceof Ok) {
      let rate = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          rate,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          model.selected,
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        $effect.from((_) => { return $render.set_speed(rate); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof Animate) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SelectDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          model.selected,
          new Some(""),
          false,
          model.confirming_delete,
          model.confirming_reset,
        ),
        $effect.none(),
      ];
    } else {
      let name = $;
      let $1 = name === model.library.current;
      if ($1) {
        return [model, $effect.none()];
      } else {
        return open_drawing(
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            $List$Empty$const,
            model.backdrop,
            model.selected,
            Option$None$const,
            false,
            model.confirming_delete,
            model.confirming_reset,
          ),
          name,
        );
      }
    }
  } else if (msg instanceof CreateDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          model.selected,
          Option$None$const,
          false,
          model.confirming_delete,
          model.confirming_reset,
        ),
        $effect.none(),
      ];
    } else {
      let name = $;
      let library = $data.add_drawing(
        model.library,
        name,
        $data.new_drawing_source,
      );
      return open_drawing(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          $List$Empty$const,
          model.backdrop,
          model.selected,
          model.naming,
          false,
          model.confirming_delete,
          model.confirming_reset,
        ),
        name,
      );
    }
  } else if (msg instanceof SetNewName) {
    let name = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        new Some(name),
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ConfirmNewDrawing) {
    let $ = model.naming;
    if ($ instanceof Some) {
      let name = $[0];
      let trimmed = $string.trim(name);
      let $1 = trimmed === "";
      if ($1) {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            Option$None$const,
            false,
            model.confirming_delete,
            model.confirming_reset,
          ),
          $effect.none(),
        ];
      } else {
        let _block;
        let $3 = model.copying;
        if ($3) {
          let _block$1;
          let $4 = model.backdrop;
          {
            let existing = $4;
            if (existing !== "") {
              _block$1 = $4;
            } else {
              let $5 = model.pieces;
              if ($5 instanceof $Empty) {
                _block$1 = model.source;
              } else {
                _block$1 = "";
              }
            }
          }
          let backdrop = _block$1;
          _block = [model.source, model.pieces, backdrop];
        } else {
          _block = [$data.new_drawing_source, $List$Empty$const, ""];
        }
        let $2 = _block;
        let source = $2[0];
        let pieces = $2[1];
        let backdrop = $2[2];
        let library = $data.add_drawing_full(
          model.library,
          trimmed,
          source,
          pieces,
          backdrop,
        );
        return open_drawing(
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            pieces,
            backdrop,
            model.selected,
            Option$None$const,
            false,
            model.confirming_delete,
            model.confirming_reset,
          ),
          trimmed,
        );
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof CancelNewDrawing) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        Option$None$const,
        false,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof AskCopyDrawing) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        new Some(model.library.current + " copy"),
        true,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof AskDeleteDrawing) {
    let $ = is_readonly(model);
    if ($) {
      return readonly_notice(model);
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          model.selected,
          model.naming,
          model.copying,
          true,
          model.confirming_reset,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof ConfirmDeleteDrawing) {
    let library = $data.delete_current(model.library);
    return open_drawing(
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        $List$Empty$const,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        false,
        model.confirming_reset,
      ),
      library.current,
    );
  } else if (msg instanceof CancelDeleteDrawing) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        false,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof AskResetAll) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        model.confirming_delete,
        true,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ConfirmResetAll) {
    let library = $data.defaults();
    let model$1 = new Model(
      $data.current_source(library),
      model.code_open,
      "",
      default_shape,
      default_speed,
      library,
      $studio.Tool$ToolCircle$const,
      $studio.Tool$ToolCircle$const,
      "purple",
      false,
      6,
      false,
      false,
      $List$Empty$const,
      "",
      Option$None$const,
      Option$None$const,
      false,
      false,
      false,
    );
    let $ = open_drawing(model$1, library.current);
    let model$2 = $[0];
    let open_eff = $[1];
    return [
      model$2,
      $effect.batch(
        listPrepend(
          persist(library),
          listPrepend(
            open_eff,
            listPrepend(
              $effect.from(
                (_) => {
                  $render.set_loop_playback(false);
                  $render.set_grid_overlay(false);
                  return $render.set_speed(default_speed);
                },
              ),
              listPrepend(
                mount_studio_input($studio.Tool$ToolCircle$const),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ];
  } else if (msg instanceof CancelResetAll) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        model.confirming_delete,
        false,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetTool) {
    let raw = msg[0];
    let tool = $studio.parse_tool(raw);
    let $ = $studio.is_select(tool);
    if ($) {
      let $1 = $studio.is_select(model.tool);
      if ($1) {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.brush_tool,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            Option$None$const,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          mount_studio_input(model.brush_tool),
        ];
      } else {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            $studio.Tool$ToolSelect$const,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          mount_studio_input($studio.Tool$ToolSelect$const),
        ];
      }
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          tool,
          tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          Option$None$const,
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        mount_studio_input(tool),
      ];
    }
  } else if (msg instanceof SetColor) {
    let name = msg[0];
    let $ = is_readonly(model);
    if ($) {
      return readonly_notice(model);
    } else {
      let $1 = model.selected;
      if ($1 instanceof Some) {
        let i = $1[0];
        return update_selected_piece(
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            name,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          i,
          (piece) => {
            return new Piece(
              piece.tool,
              piece.x,
              piece.y,
              name,
              piece.filled,
              piece.size,
              piece.sides,
              piece.stroke,
            );
          },
        );
      } else {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            name,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          $effect.none(),
        ];
      }
    }
  } else if (msg instanceof ToggleFill) {
    let $ = is_readonly(model);
    if ($) {
      return readonly_notice(model);
    } else {
      let filled = !model.filled;
      let $1 = model.selected;
      if ($1 instanceof Some) {
        let i = $1[0];
        return update_selected_piece(
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          i,
          (piece) => {
            return new Piece(
              piece.tool,
              piece.x,
              piece.y,
              piece.color,
              filled,
              piece.size,
              piece.sides,
              piece.stroke,
            );
          },
        );
      } else {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          $effect.none(),
        ];
      }
    }
  } else if (msg instanceof SetSides) {
    let raw = msg[0];
    let $ = $int.parse(raw);
    if ($ instanceof Ok) {
      let n = $[0];
      let sides = $int.clamp(n, 3, 16);
      let $1 = is_readonly(model);
      let $2 = model.selected;
      if ($1) {
        return readonly_notice(model);
      } else if ($2 instanceof Some) {
        let i = $2[0];
        return update_selected_piece(
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          i,
          (piece) => {
            return new Piece(
              piece.tool,
              piece.x,
              piece.y,
              piece.color,
              piece.filled,
              piece.size,
              sides,
              piece.stroke,
            );
          },
        );
      } else {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            model.selected,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          $effect.none(),
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ToggleLoop) {
    let loop = !model.loop;
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.from((_) => { return $render.set_loop_playback(loop); }),
    ];
  } else if (msg instanceof ToggleGrid) {
    let grid = !model.grid;
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        grid,
        model.pieces,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.from((_) => { return $render.set_grid_overlay(grid); }),
    ];
  } else if (msg instanceof StudioPlace) {
    let x = msg[0];
    let y = msg[1];
    let $ = is_readonly(model);
    if ($) {
      return readonly_notice(model);
    } else {
      let $1 = $studio.is_select(model.tool);
      if ($1) {
        return select_at(model, x, y);
      } else {
        let $2 = $studio.is_free(model.tool);
        if ($2) {
          return [model, $effect.none()];
        } else {
          let piece = new Piece(
            model.tool,
            x,
            y,
            model.color,
            model.filled,
            70,
            model.sides,
            $List$Empty$const,
          );
          return apply_studio_pieces(
            new Model(
              model.source,
              model.code_open,
              model.error,
              model.shape_slider,
              model.speed,
              model.library,
              model.tool,
              model.brush_tool,
              model.color,
              model.filled,
              model.sides,
              model.loop,
              model.grid,
              model.pieces,
              model.backdrop,
              Option$None$const,
              model.naming,
              model.copying,
              model.confirming_delete,
              model.confirming_reset,
            ),
            listPrepend(piece, model.pieces),
          );
        }
      }
    }
  } else if (msg instanceof StudioStroke) {
    let xs = msg[0];
    let ys = msg[1];
    let $ = is_readonly(model);
    if ($) {
      return readonly_notice(model);
    } else {
      let stroke = $list.zip(xs, ys);
      let $1 = $list.length(stroke) < 2;
      if ($1) {
        return [model, $effect.none()];
      } else {
        let $2 = $list.first(stroke);
        let x;
        let y;
        if ($2 instanceof Ok) {
          x = $2[0][0];
          y = $2[0][1];
        } else {
          throw makeError(
            "let_assert",
            FILEPATH,
            "app",
            374,
            "update",
            "Pattern match failed, no pattern matched the value.",
            {
              value: $2,
              start: 11514,
              end: 11557,
              pattern_start: 11525,
              pattern_end: 11536
            }
          )
        }
        let piece = new Piece(
          $studio.Tool$ToolFree$const,
          x,
          y,
          model.color,
          model.filled,
          70,
          model.sides,
          stroke,
        );
        return apply_studio_pieces(
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.library,
            model.tool,
            model.brush_tool,
            model.color,
            model.filled,
            model.sides,
            model.loop,
            model.grid,
            model.pieces,
            model.backdrop,
            Option$None$const,
            model.naming,
            model.copying,
            model.confirming_delete,
            model.confirming_reset,
          ),
          listPrepend(piece, model.pieces),
        );
      }
    }
  } else if (msg instanceof UndoPiece) {
    let $ = is_readonly(model);
    let $1 = model.pieces;
    if ($) {
      return readonly_notice(model);
    } else if ($1 instanceof $Empty) {
      return [model, $effect.none()];
    } else {
      let rest = $1.tail;
      return apply_studio_pieces(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          shift_selection_after_undo(model.selected),
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        rest,
      );
    }
  } else if (msg instanceof ClearStudio) {
    let $ = is_readonly(model);
    if ($) {
      return readonly_notice(model);
    } else {
      return apply_studio_pieces(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          Option$None$const,
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        $List$Empty$const,
      );
    }
  } else if (msg instanceof DeselectPiece) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        Option$None$const,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof DeleteSelected) {
    let $ = is_readonly(model);
    let $1 = model.selected;
    if ($) {
      return readonly_notice(model);
    } else if ($1 instanceof Some) {
      let i = $1[0];
      return apply_studio_pieces(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.tool,
          model.brush_tool,
          model.color,
          model.filled,
          model.sides,
          model.loop,
          model.grid,
          model.pieces,
          model.backdrop,
          Option$None$const,
          model.naming,
          model.copying,
          model.confirming_delete,
          model.confirming_reset,
        ),
        $studio.remove_at(model.pieces, i),
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof LayerForward) {
    return move_selected_layer(model, 1);
  } else if (msg instanceof LayerBack) {
    return move_selected_layer(model, -1);
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.tool,
        model.brush_tool,
        model.color,
        model.filled,
        model.sides,
        model.loop,
        model.grid,
        model.pieces,
        model.backdrop,
        model.selected,
        model.naming,
        model.copying,
        model.confirming_delete,
        model.confirming_reset,
      ),
      $effect.none(),
    ];
  }
}

function view_reset_modal(model) {
  let $ = model.confirming_reset;
  if ($) {
    return $html.div(
      listPrepend($attr.class$("modal-backdrop"), $List$Empty$const),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("modal"), $List$Empty$const),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("modal-title"), $List$Empty$const),
              listPrepend($html.text("Reset everything?"), $List$Empty$const),
            ),
            listPrepend(
              $html.p(
                listPrepend($attr.class$("modal-copy"), $List$Empty$const),
                listPrepend(
                  $html.text(
                    "Restore the starter drawings and default studio settings. Custom canvases will be removed.",
                  ),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.div(
                  listPrepend($attr.class$("modal-actions"), $List$Empty$const),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("studio-chip"),
                        listPrepend(
                          $event.on_click(Msg$CancelResetAll$const),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text("cancel"), $List$Empty$const),
                    ),
                    listPrepend(
                      $html.button(
                        listPrepend(
                          $attr.class$("studio-chip danger active"),
                          listPrepend(
                            $event.on_click(Msg$ConfirmResetAll$const),
                            $List$Empty$const,
                          ),
                        ),
                        listPrepend($html.text("reset all"), $List$Empty$const),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return $element.none();
  }
}

function view_delete_modal(model) {
  let $ = model.confirming_delete;
  if ($) {
    return $html.div(
      listPrepend($attr.class$("modal-backdrop"), $List$Empty$const),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("modal"), $List$Empty$const),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("modal-title"), $List$Empty$const),
              listPrepend($html.text("Delete drawing?"), $List$Empty$const),
            ),
            listPrepend(
              $html.p(
                listPrepend($attr.class$("modal-copy"), $List$Empty$const),
                listPrepend(
                  $html.text(
                    ("Remove \"" + model.library.current) + "\" from your library. This cannot be undone.",
                  ),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.div(
                  listPrepend($attr.class$("modal-actions"), $List$Empty$const),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("studio-chip"),
                        listPrepend(
                          $event.on_click(Msg$CancelDeleteDrawing$const),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text("cancel"), $List$Empty$const),
                    ),
                    listPrepend(
                      $html.button(
                        listPrepend(
                          $attr.class$("studio-chip danger active"),
                          listPrepend(
                            $event.on_click(Msg$ConfirmDeleteDrawing$const),
                            $List$Empty$const,
                          ),
                        ),
                        listPrepend($html.text("delete"), $List$Empty$const),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return $element.none();
  }
}

function view_naming_modal(naming, copying) {
  if (naming instanceof Some) {
    let name = naming[0];
    let _block;
    if (copying) {
      _block = [
        "Copy drawing",
        "Duplicate this drawing onto a new editable canvas.",
        "copy",
      ];
    } else {
      _block = [
        "New drawing",
        "Name your blank canvas, then use Creative Studio to place shapes.",
        "create",
      ];
    }
    let $ = _block;
    let title = $[0];
    let copy = $[1];
    let action = $[2];
    return $html.div(
      listPrepend($attr.class$("modal-backdrop"), $List$Empty$const),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("modal"), $List$Empty$const),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("modal-title"), $List$Empty$const),
              listPrepend($html.text(title), $List$Empty$const),
            ),
            listPrepend(
              $html.p(
                listPrepend($attr.class$("modal-copy"), $List$Empty$const),
                listPrepend($html.text(copy), $List$Empty$const),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.class$("modal-input"),
                    listPrepend(
                      $attr.type_("text"),
                      listPrepend(
                        $attr.placeholder("my artwork"),
                        listPrepend(
                          $attr.value(name),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetNewName(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.div(
                    listPrepend(
                      $attr.class$("modal-actions"),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.button(
                        listPrepend(
                          $attr.class$("studio-chip"),
                          listPrepend(
                            $event.on_click(Msg$CancelNewDrawing$const),
                            $List$Empty$const,
                          ),
                        ),
                        listPrepend($html.text("cancel"), $List$Empty$const),
                      ),
                      listPrepend(
                        $html.button(
                          listPrepend(
                            $attr.class$("studio-chip active"),
                            listPrepend(
                              $event.on_click(Msg$ConfirmNewDrawing$const),
                              $List$Empty$const,
                            ),
                          ),
                          listPrepend($html.text(action), $List$Empty$const),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return $element.none();
  }
}

function view_error(message) {
  if (message === "") {
    return $element.none();
  } else {
    return $html.pre(
      listPrepend(
        $attr.class$("output"),
        listPrepend(
          $attr.styles(
            listPrepend(
              ["position", "absolute"],
              listPrepend(
                ["top", "0"],
                listPrepend(
                  ["left", "0"],
                  listPrepend(
                    ["right", "0"],
                    listPrepend(
                      ["z-index", "5"],
                      listPrepend(
                        ["background", "rgba(10, 10, 20, 0.9)"],
                        listPrepend(
                          ["color", "#ff8a8a"],
                          listPrepend(["max-height", "40%"], $List$Empty$const),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend($html.text(message), $List$Empty$const),
    );
  }
}

function view_drawing_select(model) {
  let options = $list.map(
    model.library.drawings,
    (drawing) => {
      return $html.option(
        listPrepend(
          $attr.value(drawing.name),
          listPrepend(
            $attr.selected(drawing.name === model.library.current),
            $List$Empty$const,
          ),
        ),
        drawing.name,
      );
    },
  );
  return $html.select(
    listPrepend(
      $attr.class$("drawing-select"),
      listPrepend(
        $attr.attribute("data-test-id", "drawing-select"),
        listPrepend(
          $attr.value(model.library.current),
          listPrepend(
            $event.on_change((var0) => { return new SelectDrawing(var0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    $list.append(
      options,
      listPrepend(
        $html.option(
          listPrepend($attr.value(""), $List$Empty$const),
          "+ new drawing",
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_drawing_select(model),
      listPrepend(
        (() => {
          let $ = is_readonly(model);
          if ($) {
            return $html.button(
              listPrepend(
                $attr.class$("studio-chip active"),
                listPrepend(
                  $attr.attribute(
                    "title",
                    "Copy this starter onto a new editable canvas",
                  ),
                  listPrepend(
                    $event.on_click(Msg$AskCopyDrawing$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text("copy to new"), $List$Empty$const),
            );
          } else {
            return $html.button(
              listPrepend(
                $attr.class$("studio-chip danger"),
                listPrepend(
                  $attr.attribute(
                    "title",
                    "Delete this drawing from the library",
                  ),
                  listPrepend(
                    $event.on_click(Msg$AskDeleteDrawing$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text("delete"), $List$Empty$const),
            );
          }
        })(),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("studio-chip"),
              listPrepend(
                $attr.attribute(
                  "title",
                  "Reset library and studio settings to defaults",
                ),
                listPrepend(
                  $event.on_click(Msg$AskResetAll$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend($html.text("reset all"), $List$Empty$const),
          ),
          listPrepend(
            $html.label(
              listPrepend($attr.class$("control"), $List$Empty$const),
              listPrepend(
                $html.span(
                  $List$Empty$const,
                  listPrepend(
                    $html.text("morph " + $int.to_string(model.shape_slider)),
                    $List$Empty$const,
                  ),
                ),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.min("0"),
                        listPrepend(
                          $attr.max("100"),
                          listPrepend(
                            $attr.step("1"),
                            listPrepend(
                              $attr.value($int.to_string(model.shape_slider)),
                              listPrepend(
                                $attr.attribute("data-test-id", "shape-slider"),
                                listPrepend(
                                  $attr.attribute(
                                    "title",
                                    "Morph size and spin of the drawing",
                                  ),
                                  listPrepend(
                                    $event.on_input(
                                      (var0) => {
                                        return new SetShapeSlider(var0);
                                      },
                                    ),
                                    $List$Empty$const,
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.label(
                listPrepend($attr.class$("control"), $List$Empty$const),
                listPrepend(
                  $html.span(
                    $List$Empty$const,
                    listPrepend(
                      $html.text("speed " + $float.to_string(model.speed)),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend(
                    $html.input(
                      listPrepend(
                        $attr.type_("range"),
                        listPrepend(
                          $attr.min("-3"),
                          listPrepend(
                            $attr.max("3"),
                            listPrepend(
                              $attr.step("0.1"),
                              listPrepend(
                                $attr.value($float.to_string(model.speed)),
                                listPrepend(
                                  $attr.attribute(
                                    "data-test-id",
                                    "speed-slider",
                                  ),
                                  listPrepend(
                                    $attr.attribute("title", "Animation speed"),
                                    listPrepend(
                                      $event.on_input(
                                        (var0) => { return new SetSpeed(var0); },
                                      ),
                                      $List$Empty$const,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("studio-chip active"),
                    listPrepend(
                      $attr.attribute(
                        "title",
                        "Play the reveal animation from the start",
                      ),
                      listPrepend(
                        $event.on_click(Msg$Animate$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("animate"), $List$Empty$const),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_selection_row(model) {
  let $ = model.selected;
  if ($ instanceof Some) {
    let i = $[0];
    let $1 = $studio.piece_at(model.pieces, i);
    if ($1 instanceof Some) {
      let piece = $1[0];
      return $html.div(
        listPrepend($attr.class$("studio-row"), $List$Empty$const),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("studio-label"), $List$Empty$const),
            listPrepend($html.text("edit"), $List$Empty$const),
          ),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("studio-edit-label"), $List$Empty$const),
              listPrepend(
                $html.text(
                  ($studio.tool_label(piece.tool) + " · #") + $int.to_string(
                    i + 1,
                  ),
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("studio-chip"),
                  listPrepend(
                    $attr.attribute("title", "Send behind overlapping shapes"),
                    listPrepend(
                      $event.on_click(Msg$LayerBack$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("back"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("studio-chip"),
                    listPrepend(
                      $attr.attribute(
                        "title",
                        "Bring in front of overlapping shapes",
                      ),
                      listPrepend(
                        $event.on_click(Msg$LayerForward$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("front"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("studio-chip danger"),
                      listPrepend(
                        $attr.attribute("title", "Remove this shape"),
                        listPrepend(
                          $event.on_click(Msg$DeleteSelected$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                    listPrepend($html.text("remove"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("studio-chip"),
                        listPrepend(
                          $event.on_click(Msg$DeselectPiece$const),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text("done"), $List$Empty$const),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
      );
    } else {
      return $element.none();
    }
  } else {
    return $element.none();
  }
}

function view_sides_control(model) {
  let _block;
  let $ = model.tool;
  let $1 = model.selected;
  if ($ instanceof $studio.ToolRegular) {
    _block = true;
  } else if ($1 instanceof Some) {
    let i = $1[0];
    let $2 = $studio.piece_at(model.pieces, i);
    if ($2 instanceof Some && $2[0].tool instanceof $studio.ToolRegular) {
      _block = true;
    } else {
      _block = false;
    }
  } else {
    _block = false;
  }
  let show = _block;
  if (show) {
    return $html.label(
      listPrepend($attr.class$("sides-control"), $List$Empty$const),
      listPrepend(
        $html.span(
          $List$Empty$const,
          listPrepend(
            $html.text("sides " + $int.to_string(model.sides)),
            $List$Empty$const,
          ),
        ),
        listPrepend(
          $html.input(
            listPrepend(
              $attr.type_("range"),
              listPrepend(
                $attr.min("3"),
                listPrepend(
                  $attr.max("16"),
                  listPrepend(
                    $attr.step("1"),
                    listPrepend(
                      $attr.value($int.to_string(model.sides)),
                      listPrepend(
                        $attr.attribute("title", "Number of sides for ngon"),
                        listPrepend(
                          $event.on_input(
                            (var0) => { return new SetSides(var0); },
                          ),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function view_tool_select(model) {
  let current = $studio.tool_label(model.brush_tool);
  return $html.select(
    listPrepend(
      $attr.class$("studio-select"),
      listPrepend(
        $attr.value(current),
        listPrepend(
          $event.on_change((var0) => { return new SetTool(var0); }),
          $List$Empty$const,
        ),
      ),
    ),
    $list.map(
      listPrepend(
        "circle",
        listPrepend(
          "line",
          listPrepend(
            "triangle",
            listPrepend(
              "square",
              listPrepend(
                "ngon",
                listPrepend("arc", listPrepend("free", $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
      (name) => {
        return $html.option(
          listPrepend(
            $attr.value(name),
            listPrepend($attr.selected(name === current), $List$Empty$const),
          ),
          name,
        );
      },
    ),
  );
}

function view_studio_toolbar(model) {
  return $html.div(
    listPrepend($attr.class$("studio"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("studio-title"), $List$Empty$const),
        listPrepend($html.text("Creative Studio"), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("studio-row"), $List$Empty$const),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("studio-label"), $List$Empty$const),
              listPrepend($html.text("tool"), $List$Empty$const),
            ),
            listPrepend(
              view_tool_select(model),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$(
                      (() => {
                        let $ = $studio.is_select(model.tool);
                        if ($) {
                          return "studio-chip active";
                        } else {
                          return "studio-chip";
                        }
                      })(),
                    ),
                    listPrepend(
                      $attr.attribute(
                        "title",
                        "Select a placed shape to edit it",
                      ),
                      listPrepend(
                        $event.on_click(new SetTool("select")),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("select"), $List$Empty$const),
                ),
                listPrepend(view_sides_control(model), $List$Empty$const),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("studio-row"), $List$Empty$const),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("studio-label"), $List$Empty$const),
                listPrepend($html.text("style"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$(
                      (() => {
                        let $ = model.filled;
                        if ($) {
                          return "studio-chip active";
                        } else {
                          return "studio-chip";
                        }
                      })(),
                    ),
                    listPrepend(
                      $attr.attribute("title", "Toggle filled vs outline"),
                      listPrepend(
                        $event.on_click(Msg$ToggleFill$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend(
                    $html.text(
                      (() => {
                        let $ = model.filled;
                        if ($) {
                          return "filled";
                        } else {
                          return "outline";
                        }
                      })(),
                    ),
                    $List$Empty$const,
                  ),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$(
                        (() => {
                          let $ = model.loop;
                          if ($) {
                            return "studio-chip active";
                          } else {
                            return "studio-chip";
                          }
                        })(),
                      ),
                      listPrepend(
                        $attr.attribute("title", "Toggle animation auto-loop"),
                        listPrepend(
                          $event.on_click(Msg$ToggleLoop$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                    listPrepend(
                      $html.text(
                        (() => {
                          let $ = model.loop;
                          if ($) {
                            return "loop on";
                          } else {
                            return "loop off";
                          }
                        })(),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$(
                          (() => {
                            let $ = model.grid;
                            if ($) {
                              return "studio-chip active";
                            } else {
                              return "studio-chip";
                            }
                          })(),
                        ),
                        listPrepend(
                          $attr.attribute(
                            "title",
                            "Toggle graph-paper grid overlay",
                          ),
                          listPrepend(
                            $event.on_click(Msg$ToggleGrid$const),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      listPrepend(
                        $html.text(
                          (() => {
                            let $ = model.grid;
                            if ($) {
                              return "grid on";
                            } else {
                              return "grid off";
                            }
                          })(),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("studio-row"), $List$Empty$const),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("studio-label"), $List$Empty$const),
                  listPrepend($html.text("color"), $List$Empty$const),
                ),
                listPrepend(
                  $html.div(
                    listPrepend($attr.class$("swatches"), $List$Empty$const),
                    $list.map(
                      $studio.color_names,
                      (name) => {
                        return $html.button(
                          listPrepend(
                            $attr.class$(
                              (() => {
                                let $ = name === model.color;
                                if ($) {
                                  return "swatch active";
                                } else {
                                  return "swatch";
                                }
                              })(),
                            ),
                            listPrepend(
                              $attr.attribute("title", name),
                              listPrepend(
                                $attr.attribute("data-color", name),
                                listPrepend(
                                  $event.on_click(new SetColor(name)),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                          $List$Empty$const,
                        );
                      },
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              view_selection_row(model),
              listPrepend(
                $html.div(
                  listPrepend(
                    $attr.class$("studio-row studio-hint"),
                    $List$Empty$const,
                  ),
                  listPrepend(
                    $html.text(
                      (() => {
                        let $ = is_readonly(model);
                        let $1 = model.tool;
                        if ($) {
                          return "Starter library is read-only · copy to a new canvas to edit";
                        } else if ($1 instanceof $studio.ToolFree) {
                          return "Drag on the canvas to free-draw · morph/speed still apply";
                        } else if ($1 instanceof $studio.ToolSelect) {
                          return "Click a shape to edit color, fill, or layer order";
                        } else {
                          return "Click to place · morph resizes/spins · loop replays reveal";
                        }
                      })(),
                    ),
                    listPrepend(
                      $html.div(
                        listPrepend(
                          $attr.class$("studio-actions"),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          $html.button(
                            listPrepend(
                              $attr.class$("studio-chip"),
                              listPrepend(
                                $event.on_click(Msg$UndoPiece$const),
                                $List$Empty$const,
                              ),
                            ),
                            listPrepend($html.text("undo"), $List$Empty$const),
                          ),
                          listPrepend(
                            $html.button(
                              listPrepend(
                                $attr.class$("studio-chip"),
                                listPrepend(
                                  $event.on_click(Msg$ClearStudio$const),
                                  $List$Empty$const,
                                ),
                              ),
                              listPrepend(
                                $html.text("clear"),
                                $List$Empty$const,
                              ),
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_studio_toolbar(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend($attr.class$("canvas"), $List$Empty$const),
            ),
          ),
          listPrepend(
            view_controls(model),
            listPrepend(view_error(model.error), $List$Empty$const),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $editor.view_panel(Msg$ToggleCode$const, is_readonly(model)),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        view_anim(model),
        listPrepend(
          view_naming_modal(model.naming, model.copying),
          listPrepend(
            view_delete_modal(model),
            listPrepend(view_reset_modal(model), $List$Empty$const),
          ),
        ),
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      1314,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 39687,
        end: 39736,
        pattern_start: 39698,
        pattern_end: 39703
      }
    )
  }
  return undefined;
}
