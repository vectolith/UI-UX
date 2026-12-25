#!/usr/bin/env python3
"""Every colour, radius, motion and space token must exist in both platform theme files."""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TOKENS = ROOT / "specs" / "tokens" / "core.tokens.json"
FILES = {
    "apple": ROOT / "apple" / "Sources" / "VectolithUIUX" / "VLTheme.swift",
    "android": ROOT / "android" / "src" / "main" / "kotlin" / "com" / "vectolith" / "uiux" / "Theme.kt",
}
GROUPS = ("color", "radius", "motion", "space")


def constant_name(group, leaf):
    return f"s{leaf}" if group == "space" else leaf


def main():
    tokens = json.loads(TOKENS.read_text())
    errors = []
    for platform, path in FILES.items():
        text = path.read_text()
        for group in GROUPS:
            for leaf in tokens.get(group, {}):
                name = constant_name(group, leaf)
                if not re.search(rf"\b{re.escape(name)}\b", text):
                    errors.append(f"{platform}: {group}.{leaf} missing as {name}")
    if errors:
        print("\n".join(errors))
        return 1
    print("ok: every token exists in the apple and android themes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
