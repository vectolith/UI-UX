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
