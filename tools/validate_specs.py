#!/usr/bin/env python3
"""Validate canonical Vectolith JSON specifications without third-party dependencies."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ERRORS: list[str] = []


def load(path: Path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        ERRORS.append(f"{path.relative_to(ROOT)}: {exc}")
        return None


def require_fields(document: dict, fields: tuple[str, ...], path: Path):
    for field in fields:
        if field not in document:
            ERRORS.append(f"{path.relative_to(ROOT)}: missing required field '{field}'")


def validate_components():
    required = ("id", "name", "version", "purpose", "anatomy", "properties", "variants", "states", "behavior", "accessibility", "motion", "tests")
    for path in sorted((ROOT / "specs/components").glob("*.component.json")):
        item = load(path)
        if not isinstance(item, dict):
            ERRORS.append(f"{path.relative_to(ROOT)}: expected object")
            continue
        require_fields(item, required, path)
        if not re.fullmatch(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*", str(item.get("id", ""))):
            ERRORS.append(f"{path.relative_to(ROOT)}: invalid component id")
        for key in ("anatomy", "states", "behavior", "motion", "tests"):
            if not isinstance(item.get(key), list) or not item[key]:
                ERRORS.append(f"{path.relative_to(ROOT)}: '{key}' must be a non-empty array")
        if not isinstance(item.get("accessibility"), dict):
            ERRORS.append(f"{path.relative_to(ROOT)}: accessibility must be an object")


def validate_patterns():
    required = ("id", "name", "version", "problem", "whenToUse", "anatomy", "behavior", "accessibility", "responsive", "failureModes", "acceptanceCriteria")
    for path in sorted((ROOT / "specs/patterns").glob("*.pattern.json")):
        item = load(path)
        if not isinstance(item, dict):
            ERRORS.append(f"{path.relative_to(ROOT)}: expected object")
            continue
        require_fields(item, required, path)
        for key in ("whenToUse", "anatomy", "behavior", "accessibility", "responsive", "failureModes", "acceptanceCriteria"):
            if not isinstance(item.get(key), list) or not item[key]:
                ERRORS.append(f"{path.relative_to(ROOT)}: '{key}' must be a non-empty array")


def validate_tokens():
    # Exactly one token document: components read it directly and there is no
    # theme layer, so a second .tokens.json file is always a mistake.
    paths = sorted((ROOT / "specs" / "tokens").glob("*.json"))
    if len(paths) != 1:
        ERRORS.append(
            "specs/tokens: expected exactly core.tokens.json, found "
            + ", ".join(p.name for p in paths)
        )
    for path in paths:
        relative = path.relative_to(ROOT)
        item = load(path)
        if not isinstance(item, dict):
            ERRORS.append(f"{relative}: expected object")
            continue
        if not isinstance(item.get("tokens"), dict) or not item["tokens"]:
            ERRORS.append(f"{relative}: tokens must be a non-empty object")
            continue
        for name, token in item["tokens"].items():
            if not isinstance(token, dict) or "type" not in token or "value" not in token:
                ERRORS.append(f"{relative}: token '{name}' needs type and value")
            elif isinstance(token["value"], str) and token["value"].startswith("{"):
                ERRORS.append(f"{relative}: token '{name}' must carry a literal value, not an alias")
        # The dark appearance is a map of the same names, so the two cannot drift.
        dark = item.get("dark", {})
        if not isinstance(dark, dict):
            ERRORS.append(f"{relative}: dark must be an object")
            continue
        for name, token in dark.items():
            if name not in item["tokens"]:
                ERRORS.append(f"{relative}: dark token '{name}' has no light counterpart")
            if not isinstance(token, dict) or "type" not in token or "value" not in token:
                ERRORS.append(f"{relative}: dark token '{name}' needs type and value")
            elif token.get("type") != item["tokens"][name].get("type"):
                ERRORS.append(f"{relative}: dark token '{name}' changes type")


def validate_all_json():
    for path in sorted(ROOT.rglob("*.json")):
        if any(part in {".git", "node_modules", "dist"} for part in path.parts):
            continue
        load(path)



def validate_spatial():
    scene_dir = ROOT / "specs/spatial"
    for path in sorted((scene_dir / "examples").glob("*.json")):
        item = load(path)
        if not isinstance(item, dict):
            ERRORS.append(f"{path.relative_to(ROOT)}: expected object")
            continue
        if path.name.endswith("scene.json"):
            require_fields(item, ("schemaVersion", "id", "coordinateSystem", "units", "projection", "entities"), path)
            projection = item.get("projection")
            if not isinstance(projection, dict) or projection.get("mode") not in {"perspective", "orthographic"}:
                ERRORS.append(f"{path.relative_to(ROOT)}: invalid projection")
            elif projection.get("mode") == "perspective":
                fov = projection.get("fieldOfView")
                if not isinstance(fov, (int, float)) or not 0 < fov < 180:
                    ERRORS.append(f"{path.relative_to(ROOT)}: perspective fieldOfView must be between 0 and 180")
            elif projection.get("mode") == "orthographic":
                scale = projection.get("orthographicScale")
                if not isinstance(scale, (int, float)) or scale <= 0:
                    ERRORS.append(f"{path.relative_to(ROOT)}: orthographicScale must be positive")
            if item.get("coordinateSystem") not in {"right-handed-y-up", "right-handed-z-up", "left-handed-y-up", "left-handed-z-up"}:
                ERRORS.append(f"{path.relative_to(ROOT)}: unsupported coordinateSystem")
            if item.get("units") not in {"px", "mm", "cm", "m", "unitless"}:
                ERRORS.append(f"{path.relative_to(ROOT)}: unsupported units")
            entities = item.get("entities")
            if not isinstance(entities, list) or not entities:
                ERRORS.append(f"{path.relative_to(ROOT)}: entities must be a non-empty array")
                continue
            ids = {entity.get("id") for entity in entities if isinstance(entity, dict)}
            if len(ids) != len(entities):
                ERRORS.append(f"{path.relative_to(ROOT)}: entity IDs must be present and unique")
            for entity in entities:
                if not isinstance(entity, dict):
                    ERRORS.append(f"{path.relative_to(ROOT)}: entity must be an object")
                    continue
                if "parentId" not in entity:
                    ERRORS.append(f"{path.relative_to(ROOT)}: entity parentId is required (use null for a root)")
                elif entity.get("parentId") is not None and entity.get("parentId") not in ids:
                    ERRORS.append(f"{path.relative_to(ROOT)}: entity parentId must reference an entity in this scene")
                transform = entity.get("transform")
                if not isinstance(transform, dict):
                    ERRORS.append(f"{path.relative_to(ROOT)}: entity transform must be an object")
                    continue
                for field in ("position", "rotation", "scale", "pivot"):
                    vector = transform.get(field)
                    if not isinstance(vector, dict) or any(
                        not isinstance(vector.get(axis), (int, float)) for axis in ("x", "y", "z")
                    ):
                        ERRORS.append(f"{path.relative_to(ROOT)}: transform.{field} must be a 3D numeric vector")
        else:
            require_fields(item, ("id", "trigger", "action", "feedback", "alternatives", "accessibility"), path)
            accessibility = item.get("accessibility")
            if not isinstance(accessibility, dict):
                ERRORS.append(f"{path.relative_to(ROOT)}: accessibility must be an object")
            else:
                for field in ("keyboardEquivalent", "nonSpatialEquivalent", "reducedMotion"):
                    if not isinstance(accessibility.get(field), str) or not accessibility[field].strip():
                        ERRORS.append(f"{path.relative_to(ROOT)}: accessibility.{field} is required")


def validate_manipulation_example():
    path = ROOT / "examples/spatial/manipulation.json"
    item = load(path)
    if not isinstance(item, dict):
        ERRORS.append("examples/spatial/manipulation.json: expected object")
        return
    require_fields(item, ("id", "selection", "transform", "camera", "history", "accessibility"), path)
    selection = item.get("selection")
    if not isinstance(selection, dict):
        ERRORS.append(f"{path.relative_to(ROOT)}: selection must be an object")
    else:
        if selection.get("mode") not in {"single", "multiple", "hierarchical"}:
            ERRORS.append(f"{path.relative_to(ROOT)}: unsupported selection mode")
        if not isinstance(selection.get("multiple"), bool):
            ERRORS.append(f"{path.relative_to(ROOT)}: selection.multiple must be boolean")
        if selection.get("bounds") not in {"none", "outline", "handles", "outline-and-handles"}:
            ERRORS.append(f"{path.relative_to(ROOT)}: unsupported selection bounds mode")
    transform = item.get("transform")
    if not isinstance(transform, dict):
        ERRORS.append(f"{path.relative_to(ROOT)}: transform must be an object")
    else:
        if not isinstance(transform.get("modes"), list) or not transform["modes"] or not set(transform["modes"]).issubset({"translate", "rotate", "scale"}):
            ERRORS.append(f"{path.relative_to(ROOT)}: transform.modes must contain supported modes")
        if transform.get("space") not in {"local", "world", "view"}:
            ERRORS.append(f"{path.relative_to(ROOT)}: unsupported transform space")
        if transform.get("pivot") not in {"object-origin", "selection-center", "custom"}:
            ERRORS.append(f"{path.relative_to(ROOT)}: unsupported transform pivot")
        snapping = transform.get("snapping", {})
        if not isinstance(snapping, dict):
            ERRORS.append(f"{path.relative_to(ROOT)}: transform.snapping must be an object")
        else:
            for field in ("translationStep", "rotationStepDegrees", "scaleStep"):
                value = snapping.get(field)
                if value is not None and (not isinstance(value, (int, float)) or value <= 0):
                    ERRORS.append(f"{path.relative_to(ROOT)}: transform.snapping.{field} must be positive")
    camera = item.get("camera")
    if not isinstance(camera, dict) or not isinstance(camera.get("controls"), list) or not camera["controls"]:
        ERRORS.append(f"{path.relative_to(ROOT)}: camera.controls must be a non-empty array")
    elif not set(camera["controls"]).issubset({"orbit", "pan", "zoom", "dolly", "focus-selection", "reset-view"}):
        ERRORS.append(f"{path.relative_to(ROOT)}: camera.controls contains an unsupported control")
    history = item.get("history")
    if not isinstance(history, dict) or not all(isinstance(history.get(field), bool) for field in ("undo", "redo")):
        ERRORS.append(f"{path.relative_to(ROOT)}: history.undo and history.redo must be booleans")
    accessibility = item.get("accessibility")
    if not isinstance(accessibility, dict):
        ERRORS.append(f"{path.relative_to(ROOT)}: accessibility must be an object")
    else:
        for field in ("keyboardEquivalent", "planarAlternative", "reducedMotion"):
            if not isinstance(accessibility.get(field), str) or not accessibility[field].strip():
                ERRORS.append(f"{path.relative_to(ROOT)}: accessibility.{field} is required")
        if accessibility.get("focusPolicy") not in {"stable", "follow-selection", "explicit-focus"}:
            ERRORS.append(f"{path.relative_to(ROOT)}: accessibility.focusPolicy is invalid")


def main():
    validate_all_json()
    validate_components()
    validate_patterns()
    validate_tokens()
    validate_spatial()
    validate_manipulation_example()
    if ERRORS:
        print("\n".join(f"ERROR: {error}" for error in ERRORS), file=sys.stderr)
        return 1
    components = len(list((ROOT / "specs/components").glob("*.component.json")))
    patterns = len(list((ROOT / "specs/patterns").glob("*.pattern.json")))
    print(f"Validated JSON documents, {components} component contracts, {patterns} experience patterns, spatial examples, dimensional manipulation example, and canonical tokens.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
