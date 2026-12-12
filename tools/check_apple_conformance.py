#!/usr/bin/env python3
"""Check that the Apple adapter covers every contract variant value and state.

Reads specs/components/*.component.json and the Swift sources in
packages/apple/Sources/VectolithUIUX, then reports per component:

1. whether a public SwiftUI type exists for the contract;
2. whether every contract variant value exists as a Swift enum case;
3. whether every contract state is represented in the adapter source.

Contract spelling wins. Where the adapter deliberately uses a different word, the
alias table records it and the report prints the mapping so the difference is a
decision rather than an accident.

Exit code 1 when anything is missing, so CI can enforce it.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPECS = ROOT / "specs/components"
SRC = ROOT / "packages/apple/Sources/VectolithUIUX"

# contract id -> (Swift type, {contract variant name: Swift enum type})
MAPPING: dict[str, tuple[str, dict[str, str]]] = {
    "accordion": ("VLAccordion", {"density": "VLAccordionDensity"}),
    "alert": ("VLAlert", {"severity": "VLAlert.Severity"}),
    "avatar": ("VLAvatar", {"size": "VLAvatarSize"}),
    "badge": ("VLBadge", {"tone": "VLBadge.Tone"}),
    "breadcrumbs": ("VLBreadcrumbs", {"separator": "VLBreadcrumbSeparator"}),
    "button": ("VLButton", {"variant": "VLButtonVariant", "size": "VLButtonSize"}),
    "card": ("VLCard", {"material": "VLCardMaterial", "density": "VLCardDensity"}),
    "checkbox": ("VLCheckbox", {"state": "VLCheckboxState"}),
    "dialog": ("VLDialog", {"size": "VLDialogSize"}),
    "pagination": ("VLPagination", {"density": "VLPaginationDensity"}),
    "progress": ("VLProgress", {"mode": "VLProgressMode"}),
    "radio-group": ("VLRadioGroup", {}),
    "select": ("VLSelect", {"size": "VLSelectSize"}),
    "separator": ("VLSeparator", {"orientation": "VLSeparatorOrientation"}),
    "slider": ("VLSlider", {}),
    "switch": ("VLToggle", {"size": "VLToggleSize"}),
    "tabs": ("VLTabs", {"orientation": "VLTabsOrientation"}),
    "text-field": ("VLTextField", {"size": "VLTextFieldSize", "state": "VLTextFieldState"}),
    "toast": ("VLToast", {"severity": "VLToast.Severity"}),
    "tooltip": ("VLTooltip", {"placement": "VLTooltip.Placement"}),
}

# component -> {contract value: adapter value}, where the adapter deliberately renames
ALIASES: dict[str, dict[str, str]] = {"button": {"danger": "destructive"}}

# component -> {variant: reason}, where the platform provides no such control option
DEVIATIONS: dict[str, dict[str, str]] = {
    "slider": {
        "orientation": "SwiftUI Slider is horizontal only; a vertical track would be a hand-drawn control.",
    },
    "radio-group": {
        "orientation": "Picker owns option layout; a horizontal radio row has no platform control.",
    },
}

# states the platform supplies; the adapter does not model them itself
SYSTEM_STATES = {
    "rest", "hover", "focus-visible", "pressed",   # platform interaction states
    "focused", "dragging", "filled", "read-only",  # runtime state of a live control
    "opening", "busy",                             # presentation lifecycle
    "queued", "paused", "dismissed",               # host-managed queue and lifecycle
    "unselected",                                  # implicit for every unselected option
}


def normalise(value: str) -> str:
    return re.sub(r"[^a-z0-9]", "", value.lower())


def swift_sources() -> dict[str, str]:
    return {path.name: path.read_text(encoding="utf-8") for path in SRC.glob("*.swift")}


def declared_types(sources: dict[str, str]) -> set[str]:
    found: set[str] = set()
    for text in sources.values():
        found.update(re.findall(r"public (?:struct|enum|class) (\w+)", text))
    return found


def enum_cases(sources: dict[str, str], enum_name: str) -> set[str] | None:
    """Return the case names of an enum, or None when the enum is not found."""
    leaf = enum_name.split(".")[-1]
    for text in sources.values():
        match = re.search(rf"public enum {re.escape(leaf)}\b[^{{]*{{(.*?)}}", text, re.S)
        if not match:
            continue
        body = match.group(1)
        cases: set[str] = set()
        for line in body.splitlines():
            line = line.strip()
            if not line.startswith("case "):
                continue
            for part in line[len("case "):].split(","):
                name = part.split("=")[0].strip().strip("`")
                if name and re.fullmatch(r"[A-Za-z_]\w*", name):
                    cases.add(normalise(name))
        return cases
    return None


def main() -> int:
    sources = swift_sources()
    types = declared_types(sources)
    blob = normalise(" ".join(sources.values()))

    problems: list[str] = []
    notes: list[str] = []

    for spec_path in sorted(SPECS.glob("*.component.json")):
        contract = json.loads(spec_path.read_text(encoding="utf-8"))
        component = contract["id"]
        if component not in MAPPING:
            problems.append(f"{component}: no adapter mapping recorded")
            continue
        swift_type, variant_enums = MAPPING[component]

        if swift_type not in types:
            problems.append(f"{component}: {swift_type} is not declared")

        for variant in contract.get("variants", []):
            name = variant["name"]
            enum_name = variant_enums.get(name)
            if enum_name is None:
                deviation = DEVIATIONS.get(component, {}).get(name)
                if deviation:
                    notes.append(f"{component}: variant '{name}' is a documented deviation ({deviation})")
                else:
                    problems.append(f"{component}: variant '{name}' has no Swift enum recorded")
                continue
            cases = enum_cases(sources, enum_name)
            if cases is None:
                problems.append(f"{component}: {enum_name} not found for variant '{name}'")
                continue
            for value in variant["values"]:
                expected = ALIASES.get(component, {}).get(value, value)
                if normalise(expected) not in cases:
                    problems.append(
                        f"{component}: {enum_name} is missing '{value}'"
                        + (f" (expected as '{expected}')" if expected != value else "")
                    )
                elif expected != value:
                    notes.append(f"{component}: contract '{value}' is implemented as '{expected}'")

        for state in contract.get("states", []):
            if state in SYSTEM_STATES:
                continue
            if normalise(state) not in blob:
                problems.append(f"{component}: state '{state}' is not represented in the adapter")

    for note in notes:
        print(f"note: {note}")

    if problems:
        print(f"\n{len(problems)} conformance problem(s):\n")
        for problem in problems:
            print(f"  - {problem}")
        return 1

    print(
        f"OK: {len(MAPPING)} Apple components cover every contract variant value and state, "
        f"across {len(sources)} Swift sources."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
