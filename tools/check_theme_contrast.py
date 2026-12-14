#!/usr/bin/env python3
"""Fail when a token document's colours do not meet WCAG AA.

There is one token document with a light map and an optional dark map. Both are
measured against their own canvas, with translucent values composited first, so no
appearance can ship text or an accent that cannot be read on the surface it was
designed for.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
TOKENS = ROOT / "specs/tokens"

MIN_TEXT = 4.5      # WCAG AA, normal text
MIN_LARGE = 3.0     # WCAG AA, large text and control boundaries

GATED = {
    "color.text": MIN_TEXT,
    "color.text-muted": MIN_TEXT,
    "color.text-subtle": MIN_TEXT,
    "color.accent": MIN_TEXT,
    "color.success": MIN_TEXT,
    "color.warning": MIN_TEXT,
    "color.danger": MIN_TEXT,
    "color.focus": MIN_LARGE,
    "color.accent-strong": MIN_LARGE,
}
INFORMATIONAL = {"color.border": MIN_LARGE, "color.border-strong": MIN_LARGE}


def parse(value):
    value = str(value).strip()
    m = re.fullmatch(r"rgba?\(([^)]+)\)", value)
    if m:
        parts = [float(p.strip()) for p in m.group(1).split(",")]
        r, g, b = parts[:3]
        a = parts[3] if len(parts) > 3 else 1.0
        return (r, g, b, a)
    m = re.fullmatch(r"#([0-9a-fA-F]{6})", value)
    if m:
        h = m.group(1)
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 1.0)
    raise ValueError(f"unsupported colour value: {value}")


def over(fg, bg):
    r, g, b, a = fg
    br, bg_, bb, _ = bg
    return (r * a + br * (1 - a), g * a + bg_ * (1 - a), b * a + bb * (1 - a), 1.0)


def luminance(c):
    def channel(v):
        v = v / 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * channel(c[0]) + 0.7152 * channel(c[1]) + 0.0722 * channel(c[2])


def ratio(fg, bg):
    a, b = luminance(fg), luminance(bg)
    hi, lo = max(a, b), min(a, b)
    return (hi + 0.05) / (lo + 0.05)


def check(label, tokens, failures):
    canvas = parse(tokens["color.canvas"]["value"])
    print(f"\n{label}  (canvas {tokens['color.canvas']['value']})")
    for name, minimum in GATED.items():
        if name not in tokens:
            failures.append(f"{label}: {name} is missing")
            continue
        r = ratio(over(parse(tokens[name]["value"]), canvas), canvas)
        print(f"  {name:22} {r:5.2f}:1  (needs {minimum})  {'ok' if r >= minimum else 'FAIL'}")
        if r < minimum:
            failures.append(f"{label}: {name} is {r:.2f}:1, below {minimum}")

    for name in INFORMATIONAL:
        if name in tokens:
            r = ratio(over(parse(tokens[name]["value"]), canvas), canvas)
            print(f"  {name:22} {r:5.2f}:1  (decorative, informational)")

    if "color.accent-fill" in tokens:
        fill = parse(tokens["color.accent-fill"]["value"])
        best_token, best = None, 0.0
        for label_token in ("color.on-accent-fill", "color.text", "color.canvas"):
            if label_token in tokens:
                r = ratio(over(parse(tokens[label_token]["value"]), fill), fill)
                print(f"  accent-fill / {label_token:20} {r:5.2f}:1")
                if r > best:
                    best_token, best = label_token, r
        if best < MIN_TEXT:
            failures.append(f"{label}: no label reaches {MIN_TEXT} on accent-fill (best {best_token} {best:.2f}:1)")


def main():
    failures = []
    for path in sorted(TOKENS.glob("*.tokens.json")):
        doc = json.loads(path.read_text())
        check(f"{path.name} light", doc["tokens"], failures)
        if doc.get("dark"):
            merged = dict(doc["tokens"])
            merged.update(doc["dark"])
            check(f"{path.name} dark", merged, failures)

    if failures:
        print("\ncontrast failures:")
        for f in failures:
            print(f"  - {f}")
        return 1
    print("\nOK: every appearance meets WCAG AA for text and control boundaries.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
