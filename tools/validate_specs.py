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
    path = ROOT / "specs/tokens/core.tokens.json"
    item = load(path)
    if not isinstance(item, dict):
        ERRORS.append("specs/tokens/core.tokens.json: expected object")
        return
    if not isinstance(item.get("tokens"), dict) or not item["tokens"]:
        ERRORS.append("specs/tokens/core.tokens.json: tokens must be a non-empty object")
    else:
        for name, token in item["tokens"].items():
            if not isinstance(token, dict) or "type" not in token or "value" not in token:
                ERRORS.append(f"specs/tokens/core.tokens.json: token '{name}' needs type and value")


def validate_all_json():
    for path in sorted(ROOT.rglob("*.json")):
        if any(part in {".git", "node_modules", "dist"} for part in path.parts):
            continue
        load(path)


def main():
    validate_all_json()
    validate_components()
    validate_patterns()
    validate_tokens()
    if ERRORS:
        print("\n".join(f"ERROR: {error}" for error in ERRORS), file=sys.stderr)
        return 1
    components = len(list((ROOT / "specs/components").glob("*.component.json")))
    patterns = len(list((ROOT / "specs/patterns").glob("*.pattern.json")))
    print(f"Validated JSON documents, {components} component contracts, {patterns} experience patterns, and canonical tokens.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
