#!/usr/bin/env python3
"""Every component spec must be implemented by both the Apple and Android packages."""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SPECS = ROOT / "specs" / "components"
ADAPTERS = {
    "apple": ROOT / "packages" / "apple",
    "android": ROOT / "packages" / "android",
}


def main():
    errors = []
    adapters = {name: json.loads((p / "adapter.json").read_text()) for name, p in ADAPTERS.items()}
    for path in sorted(SPECS.glob("*.json")):
        spec = json.loads(path.read_text())
        name = spec["name"]
        for platform, adapter in adapters.items():
            entry = adapter["components"].get(name)
            if not entry:
                errors.append(f"{name}: not implemented on {platform}")
            elif not (ADAPTERS[platform] / entry).exists():
                errors.append(f"{name}: {platform} file missing ({entry})")
    if errors:
        print("\n".join(errors))
        return 1
    print("ok: apple and android implement every component spec")
    return 0


if __name__ == "__main__":
    sys.exit(main())
