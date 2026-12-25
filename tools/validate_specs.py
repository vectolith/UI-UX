#!/usr/bin/env python3
"""Validate the token and component specs against their schemas and each other."""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SPECS = ROOT / "specs"


def load(path):
    return json.loads(path.read_text())


def main():
    errors = []
    tokens = load(SPECS / "tokens" / "core.tokens.json")
    for section in ("name", "color", "glass", "radius", "space", "motion"):
        if section not in tokens:
            errors.append(f"core.tokens.json: missing {section}")

    def has_token(key):
        group, _, leaf = key.partition(".")
        return leaf in tokens.get(group, {})

    component_files = sorted((SPECS / "components").glob("*.json"))
    if not component_files:
        errors.append("no component specs found")
    for path in component_files:
        spec = load(path)
        for field in ("name", "platforms", "variants", "tokens"):
            if field not in spec:
                errors.append(f"{path.name}: missing {field}")
        for platform in ("apple", "android"):
            if platform not in spec.get("platforms", []):
                errors.append(f"{path.name}: missing platform {platform}")
        for token in spec.get("tokens", []):
            if not has_token(token):
                errors.append(f"{path.name}: unknown token {token}")

    if errors:
        print("\n".join(errors))
        return 1
    print(f"ok: {len(component_files)} component specs, {len(tokens['color'])} colour tokens")
    return 0


if __name__ == "__main__":
    sys.exit(main())
