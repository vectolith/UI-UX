export type TokenType = "color" | "dimension" | "fontFamily" | "fontWeight" | "duration" | "cubicBezier" | "number" | "shadow" | "strokeStyle" | "typography" | "border";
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
    variants?: Array<{
        name: string;
        values: string[];
    }>;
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
export type ValidationResult = {
    valid: true;
    errors: [];
} | {
    valid: false;
    errors: string[];
};
export declare function validateDesignTokens(input: unknown): ValidationResult;
export declare function validateComponentContract(input: unknown): ValidationResult;
export declare function parseJsonDocument(source: string): unknown;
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
export declare function validateSpatialScene(input: unknown): ValidationResult;
export declare function validateSpatialInteraction(input: unknown): ValidationResult;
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
export declare function validateDimensionalManipulation(input: unknown): ValidationResult;
