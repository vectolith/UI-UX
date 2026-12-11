export type TokenType =
  | "color"
  | "dimension"
  | "fontFamily"
  | "fontWeight"
  | "duration"
  | "cubicBezier"
  | "number"
  | "shadow"
  | "strokeStyle"
  | "typography"
  | "border";

export interface DesignToken {
  type: TokenType;
  value: unknown;
  description?: string;
  deprecated?: boolean;
  deprecatedSince?: string;
}

export interface DesignTokenDocument {
  $schema: string;
  name: "Vectolith";
  version: string;
  description?: string;
  tokens: Record<string, DesignToken>;
}

export interface ComponentProperty {
  name: string;
  type: string;
  required?: boolean;
  default?: unknown;
  description: string;
}

export interface ComponentContract {
  $schema: string;
  id: string;
  name: string;
  version: string;
  purpose: string;
  anatomy: string[];
  properties: ComponentProperty[];
  variants?: Array<{ name: string; values: string[] }>;
  states: string[];
  behavior?: string[];
  accessibility: {
    role: string;
    keyboard: string[];
    nameAndDescription: string;
    stateAnnouncement?: string;
    contrast?: string;
    notes?: string[];
  };
  motion?: string[];
  tests: string[];
  platformNotes?: string[];
}

export type ValidationResult =
  | { valid: true; errors: [] }
  | { valid: false; errors: string[] };

const TOKEN_TYPES = new Set<TokenType>([
  "color", "dimension", "fontFamily", "fontWeight", "duration",
  "cubicBezier", "number", "shadow", "strokeStyle", "typography", "border"
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validVersion(value: unknown): value is string {
  return typeof value === "string" && /^\d+\.\d+\.\d+$/.test(value);
}

export function validateDesignTokens(input: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(input)) return { valid: false, errors: ["Document must be an object."] };

  if (!isNonEmptyString(input.$schema)) errors.push("$schema must be a non-empty string.");
  if (input.name !== "Vectolith") errors.push('name must be "Vectolith".');
  if (!validVersion(input.version)) errors.push("version must use semantic version syntax.");
  if (!isRecord(input.tokens) || Object.keys(input.tokens).length === 0) {
    errors.push("tokens must be a non-empty object.");
  } else {
    for (const [name, rawToken] of Object.entries(input.tokens)) {
      if (!isRecord(rawToken)) {
        errors.push(`tokens.${name} must be an object.`);
        continue;
      }
      if (typeof rawToken.type !== "string" || !TOKEN_TYPES.has(rawToken.type as TokenType)) {
        errors.push(`tokens.${name}.type is not a supported token type.`);
      }
      if (!("value" in rawToken)) errors.push(`tokens.${name}.value is required.`);
      if ("description" in rawToken && typeof rawToken.description !== "string") {
        errors.push(`tokens.${name}.description must be a string.`);
      }
      if ("deprecated" in rawToken && typeof rawToken.deprecated !== "boolean") {
        errors.push(`tokens.${name}.deprecated must be a boolean.`);
      }
    }
  }

  return errors.length === 0 ? { valid: true, errors: [] } : { valid: false, errors };
}

export function validateComponentContract(input: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(input)) return { valid: false, errors: ["Component contract must be an object."] };

  for (const key of ["$schema", "id", "name", "purpose"] as const) {
    if (!isNonEmptyString(input[key])) errors.push(`${key} must be a non-empty string.`);
  }
  if (!validVersion(input.version)) errors.push("version must use semantic version syntax.");

  for (const key of ["anatomy", "states", "tests"] as const) {
    const value = input[key];
    if (!Array.isArray(value) || value.length === 0 || !value.every(isNonEmptyString)) {
      errors.push(`${key} must be a non-empty array of strings.`);
    }
  }

  if (!Array.isArray(input.properties)) {
    errors.push("properties must be an array.");
  } else {
    input.properties.forEach((property, index) => {
      if (!isRecord(property)) {
        errors.push(`properties[${index}] must be an object.`);
        return;
      }
      for (const key of ["name", "type", "description"] as const) {
        if (!isNonEmptyString(property[key])) errors.push(`properties[${index}].${key} must be a non-empty string.`);
      }
    });
  }

  if (!isRecord(input.accessibility)) {
    errors.push("accessibility must be an object.");
  } else {
    for (const key of ["role", "nameAndDescription"] as const) {
      if (!isNonEmptyString(input.accessibility[key])) errors.push(`accessibility.${key} must be a non-empty string.`);
    }
    if (!Array.isArray(input.accessibility.keyboard) ||
        !input.accessibility.keyboard.every(isNonEmptyString)) {
      errors.push("accessibility.keyboard must be an array of strings.");
    }
  }

  return errors.length === 0 ? { valid: true, errors: [] } : { valid: false, errors };
}

export function parseJsonDocument(source: string): unknown {
  return JSON.parse(source) as unknown;
}


export interface SpatialVector3 {
  x: number;
  y: number;
  z: number;
}

export interface SpatialTransform {
  position: SpatialVector3;
  rotation: SpatialVector3;
  scale: SpatialVector3;
  pivot: SpatialVector3;
}

export interface SpatialEntity {
  id: string;
  parentId: string | null;
  role: "object" | "group" | "anchor" | "camera" | "light" | "annotation" | "interaction";
  transform: SpatialTransform;
  geometry?: string | null;
  material?: string | null;
  constraints?: string[];
  accessibleName?: string;
  description?: string;
}

export interface SpatialSceneContract {
  schemaVersion: "1.0.0";
  id: string;
  coordinateSystem: "right-handed-y-up" | "right-handed-z-up" | "left-handed-y-up" | "left-handed-z-up";
  units: "px" | "mm" | "cm" | "m" | "unitless";
  projection: {
    mode: "perspective" | "orthographic";
    fieldOfView?: number;
    orthographicScale?: number;
    near?: number;
    far?: number;
  };
  entities: SpatialEntity[];
  metadata?: Record<string, unknown>;
}

export interface SpatialInteractionContract {
  id: string;
  trigger: Array<"pointer" | "touch" | "keyboard" | "controller" | "gaze" | "voice" | "hand-tracking" | "switch">;
  action: "select" | "move" | "rotate" | "scale" | "orbit" | "pan" | "dolly" | "focus" | "snap" | "group" | "ungroup" | "scrub" | "play" | "pause" | "reset";
  feedback: string[];
  alternatives: string[];
  accessibility: {
    keyboardEquivalent: string;
    nonSpatialEquivalent: string;
    reducedMotion: string;
    focusBehavior?: string;
    announcement?: string;
  };
  constraints?: string[];
  motion?: Record<string, unknown>;
}

function validVector3(value: unknown): value is SpatialVector3 {
  return isRecord(value) &&
    typeof value.x === "number" && Number.isFinite(value.x) &&
    typeof value.y === "number" && Number.isFinite(value.y) &&
    typeof value.z === "number" && Number.isFinite(value.z);
}

export function validateSpatialScene(input: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(input)) return { valid: false, errors: ["Spatial scene must be an object."] };
  if (!isNonEmptyString(input.id)) errors.push("id must be a non-empty string.");
  const coordinateSystems = ["right-handed-y-up", "right-handed-z-up", "left-handed-y-up", "left-handed-z-up"];
  if (typeof input.coordinateSystem !== "string" || !coordinateSystems.includes(input.coordinateSystem)) {
    errors.push("coordinateSystem must be a supported handedness and up-axis convention.");
  }
  const units = ["px", "mm", "cm", "m", "unitless"];
  if (typeof input.units !== "string" || !units.includes(input.units)) {
    errors.push("units must be px, mm, cm, m, or unitless.");
  }
  if (input.schemaVersion !== "1.0.0") errors.push("schemaVersion must be 1.0.0.");
  if (!isRecord(input.projection)) {
    errors.push("projection must be an object.");
  } else {
    if (!["perspective", "orthographic"].includes(String(input.projection.mode))) {
      errors.push("projection.mode must be perspective or orthographic.");
    }
    if (input.projection.mode === "perspective" &&
        (typeof input.projection.fieldOfView !== "number" || !Number.isFinite(input.projection.fieldOfView) ||
         input.projection.fieldOfView <= 0 || input.projection.fieldOfView >= 180)) {
      errors.push("perspective projection requires fieldOfView greater than 0 and less than 180.");
    }
    if (input.projection.mode === "orthographic" &&
        (typeof input.projection.orthographicScale !== "number" || !Number.isFinite(input.projection.orthographicScale) ||
         input.projection.orthographicScale <= 0)) {
      errors.push("orthographic projection requires a positive orthographicScale.");
    }
    if (input.projection.near !== undefined &&
        (typeof input.projection.near !== "number" || !Number.isFinite(input.projection.near) || input.projection.near < 0)) {
      errors.push("projection.near must be a finite non-negative number.");
    }
    if (input.projection.far !== undefined &&
        (typeof input.projection.far !== "number" || !Number.isFinite(input.projection.far) || input.projection.far <= 0)) {
      errors.push("projection.far must be a finite positive number.");
    }
    if (typeof input.projection.near === "number" &&
        typeof input.projection.far === "number" &&
        input.projection.far <= input.projection.near) {
      errors.push("projection.far must be greater than projection.near.");
    }
  }
  if (!Array.isArray(input.entities) || input.entities.length === 0) {
    errors.push("entities must be a non-empty array.");
  } else {
    const ids = new Set<string>();
    const parents: Array<{ id: string; parentId: unknown }> = [];
    input.entities.forEach((raw, index) => {
      if (!isRecord(raw)) {
        errors.push(`entities[${index}] must be an object.`);
        return;
      }
      if (!isNonEmptyString(raw.id)) errors.push(`entities[${index}].id must be non-empty.`);
      else if (ids.has(raw.id)) errors.push(`entities[${index}].id must be unique.`);
      else ids.add(raw.id);
      if (!["object", "group", "anchor", "camera", "light", "annotation", "interaction"].includes(String(raw.role))) {
        errors.push(`entities[${index}].role is invalid.`);
      }
      if (!(raw.parentId === null || isNonEmptyString(raw.parentId))) {
        errors.push(`entities[${index}].parentId must be a non-empty entity ID or null.`);
      }
      parents.push({ id: String(raw.id ?? ""), parentId: raw.parentId });
      if (!isRecord(raw.transform)) {
        errors.push(`entities[${index}].transform must be an object.`);
      } else {
        for (const field of ["position", "rotation", "scale", "pivot"] as const) {
          if (!validVector3(raw.transform[field])) errors.push(`entities[${index}].transform.${field} must be a finite 3D vector.`);
        }
      }
    });
    const parentById = new Map(parents.map((entity) => [entity.id, entity.parentId]));
    for (const entity of parents) {
      if (entity.parentId !== null && entity.parentId !== undefined &&
          (typeof entity.parentId !== "string" || !ids.has(entity.parentId))) {
        errors.push(`entities[${entity.id}].parentId must reference an entity in the scene or be null.`);
      }
      if (entity.parentId === entity.id) errors.push(`entities[${entity.id}] cannot parent itself.`);
      const visited = new Set<string>();
      let cursor: unknown = entity.id;
      while (typeof cursor === "string" && parentById.has(cursor)) {
        if (visited.has(cursor)) {
          errors.push(`entities[${entity.id}] participates in a parent cycle.`);
          break;
        }
        visited.add(cursor);
        cursor = parentById.get(cursor);
      }
    }
  }
  return errors.length === 0 ? { valid: true, errors: [] } : { valid: false, errors };
}

export function validateSpatialInteraction(input: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(input)) return { valid: false, errors: ["Spatial interaction must be an object."] };
  if (!isNonEmptyString(input.id)) errors.push("id must be a non-empty string.");
  const triggers = ["pointer", "touch", "keyboard", "controller", "gaze", "voice", "hand-tracking", "switch"];
  if (!Array.isArray(input.trigger) || input.trigger.length === 0 ||
      !input.trigger.every((value) => typeof value === "string" && triggers.includes(value))) {
    errors.push("trigger must contain one or more supported input modalities.");
  }
  const actions = ["select", "move", "rotate", "scale", "orbit", "pan", "dolly", "focus", "snap", "group", "ungroup", "scrub", "play", "pause", "reset"];
  if (typeof input.action !== "string" || !actions.includes(input.action)) errors.push("action is not supported.");
  for (const key of ["feedback", "alternatives"] as const) {
    if (!Array.isArray(input[key]) || input[key].length === 0 || !input[key].every(isNonEmptyString)) {
      errors.push(`${key} must be a non-empty array of strings.`);
    }
  }
  if (!isRecord(input.accessibility)) {
    errors.push("accessibility must be an object.");
  } else {
    for (const key of ["keyboardEquivalent", "nonSpatialEquivalent", "reducedMotion"] as const) {
      if (!isNonEmptyString(input.accessibility[key])) errors.push(`accessibility.${key} must be a non-empty string.`);
    }
  }
  return errors.length === 0 ? { valid: true, errors: [] } : { valid: false, errors };
}


export interface DimensionalManipulationContract {
  id: string;
  selection: {
    mode: "single" | "multiple" | "hierarchical";
    multiple: boolean;
    bounds: "none" | "outline" | "handles" | "outline-and-handles";
    hitTest?: "geometry" | "bounds" | "hierarchy" | "hybrid";
    lockedBehavior?: "exclude" | "select-without-manipulation" | "select-and-explain";
  };
  transform: {
    modes: Array<"translate" | "rotate" | "scale">;
    space: "local" | "world" | "view";
    pivot: "object-origin" | "selection-center" | "custom";
    axisConstraints?: Array<"x" | "y" | "z" | "xy" | "xz" | "yz" | "screen">;
    snapping?: {
      enabled?: boolean;
      translationStep?: number;
      rotationStepDegrees?: number;
      scaleStep?: number;
    };
  };
  camera: {
    controls: Array<"orbit" | "pan" | "zoom" | "dolly" | "focus-selection" | "reset-view">;
    orbitTarget?: "scene-origin" | "selection" | "pointer" | "explicit-target";
    zoomMode?: "dolly" | "field-of-view" | "orthographic-scale";
    cameraMotion?: "instant" | "animated" | "user-controlled";
  };
  history: {
    undo: boolean;
    redo: boolean;
    transactionalGestures?: boolean;
    coalesceContinuousInput?: boolean;
  };
  accessibility: {
    keyboardEquivalent: string;
    planarAlternative: string;
    reducedMotion: string;
    focusPolicy: "stable" | "follow-selection" | "explicit-focus";
    announcements?: string;
  };
  metadata?: Record<string, unknown>;
}

const DIMENSIONAL_TRANSFORM_MODES = ["translate", "rotate", "scale"];
const DIMENSIONAL_CAMERA_CONTROLS = ["orbit", "pan", "zoom", "dolly", "focus-selection", "reset-view"];

export function validateDimensionalManipulation(input: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(input)) return { valid: false, errors: ["Dimensional manipulation contract must be an object."] };
  if (!isNonEmptyString(input.id)) errors.push("id must be a non-empty string.");

  const selection = input.selection;
  if (!isRecord(selection)) {
    errors.push("selection must be an object.");
  } else {
    if (!["single", "multiple", "hierarchical"].includes(String(selection.mode))) errors.push("selection.mode is invalid.");
    if (typeof selection.multiple !== "boolean") errors.push("selection.multiple must be a boolean.");
    if (!["none", "outline", "handles", "outline-and-handles"].includes(String(selection.bounds))) errors.push("selection.bounds is invalid.");
    if (selection.hitTest !== undefined && !["geometry", "bounds", "hierarchy", "hybrid"].includes(String(selection.hitTest))) errors.push("selection.hitTest is invalid.");
    if (selection.lockedBehavior !== undefined && !["exclude", "select-without-manipulation", "select-and-explain"].includes(String(selection.lockedBehavior))) errors.push("selection.lockedBehavior is invalid.");
  }

  const transform = input.transform;
  if (!isRecord(transform)) {
    errors.push("transform must be an object.");
  } else {
    if (!Array.isArray(transform.modes) || transform.modes.length === 0 ||
        !transform.modes.every((v) => typeof v === "string" && DIMENSIONAL_TRANSFORM_MODES.includes(v))) {
      errors.push("transform.modes must contain supported transform modes.");
    }
    if (!["local", "world", "view"].includes(String(transform.space))) errors.push("transform.space is invalid.");
    if (!["object-origin", "selection-center", "custom"].includes(String(transform.pivot))) errors.push("transform.pivot is invalid.");
    if (transform.axisConstraints !== undefined &&
        (!Array.isArray(transform.axisConstraints) ||
         !transform.axisConstraints.every((v) => ["x", "y", "z", "xy", "xz", "yz", "screen"].includes(String(v))))) {
      errors.push("transform.axisConstraints contains an unsupported constraint.");
    }
    if (transform.snapping !== undefined) {
      if (!isRecord(transform.snapping)) errors.push("transform.snapping must be an object.");
      else for (const key of ["translationStep", "rotationStepDegrees", "scaleStep"] as const) {
        const value = transform.snapping[key];
        if (value !== undefined && (typeof value !== "number" || !Number.isFinite(value) || value <= 0)) {
          errors.push(`transform.snapping.${key} must be a finite positive number.`);
        }
      }
      if (isRecord(transform.snapping) && transform.snapping.enabled !== undefined &&
          typeof transform.snapping.enabled !== "boolean") errors.push("transform.snapping.enabled must be a boolean.");
    }
  }

  const camera = input.camera;
  if (!isRecord(camera)) {
    errors.push("camera must be an object.");
  } else if (!Array.isArray(camera.controls) || camera.controls.length === 0 ||
      !camera.controls.every((v) => typeof v === "string" && DIMENSIONAL_CAMERA_CONTROLS.includes(v))) {
    errors.push("camera.controls must contain supported camera controls.");
  }

  const history = input.history;
  if (!isRecord(history)) {
    errors.push("history must be an object.");
  } else {
    for (const key of ["undo", "redo"] as const) {
      if (typeof history[key] !== "boolean") errors.push(`history.${key} must be a boolean.`);
    }
    for (const key of ["transactionalGestures", "coalesceContinuousInput"] as const) {
      if (history[key] !== undefined && typeof history[key] !== "boolean") errors.push(`history.${key} must be a boolean.`);
    }
  }

  const accessibility = input.accessibility;
  if (!isRecord(accessibility)) {
    errors.push("accessibility must be an object.");
  } else {
    for (const key of ["keyboardEquivalent", "planarAlternative", "reducedMotion"] as const) {
      if (!isNonEmptyString(accessibility[key])) errors.push(`accessibility.${key} must be a non-empty string.`);
    }
    if (!["stable", "follow-selection", "explicit-focus"].includes(String(accessibility.focusPolicy))) {
      errors.push("accessibility.focusPolicy is invalid.");
    }
    if (accessibility.announcements !== undefined && typeof accessibility.announcements !== "string") {
      errors.push("accessibility.announcements must be a string.");
    }
  }

  return errors.length === 0 ? { valid: true, errors: [] } : { valid: false, errors };
}
