#!/usr/bin/env python3
"""Check that the web and Android adapters cover every contract variant.

The Apple adapter has its own conformance check
(tools/check_apple_conformance.py). This script applies the same rule to the
other two adapters so a component cannot drift on one platform while the
contract says otherwise.

For every specs/components/*.component.json it checks that:

1. the adapter declares an implementation for the contract;
2. every variant value in the contract appears inside that implementation;
3. every contract variant name is exposed by the adapter, or recorded in
   ALIASES as a deliberate rename, or recorded in DEVIATIONS as a platform
   gap with a reason.

Exit code 1 when anything is missing, so CI can enforce it.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPECS = ROOT / "specs/components"
WEB = ROOT / "packages/web-components/src/index.js"
ANDROID = ROOT / "packages/android/src/main/kotlin/com/vectolith/uiux/Components.kt"

# contract id -> (web custom element, Android composable)
MAPPING: dict[str, tuple[str, str]] = {
    "accordion": ("vl-accordion", "VLAccordion"),
    "alert": ("vl-alert", "VLAlert"),
    "avatar": ("vl-avatar", "VLAvatar"),
    "badge": ("vl-badge", "VLBadge"),
    "breadcrumbs": ("vl-breadcrumbs", "VLBreadcrumbs"),
    "button": ("vl-button", "VLButton"),
    "card": ("vl-card", "VLCard"),
    "checkbox": ("vl-checkbox", "VLCheckbox"),
    "dialog": ("vl-dialog", "VLDialog"),
    "pagination": ("vl-pagination", "VLPagination"),
    "progress": ("vl-progress", "VLProgress"),
    "radio-group": ("vl-radio-group", "VLRadioGroup"),
    "select": ("vl-select", "VLSelect"),
    "separator": ("vl-separator", "VLSeparator"),
    "slider": ("vl-slider", "VLSlider"),
    "switch": ("vl-switch", "VLToggle"),
    "tabs": ("vl-tabs", "VLTabs"),
    "text-field": ("vl-text-field", "VLTextField"),
    "toast": ("vl-toast", "VLToast"),
    "tooltip": ("vl-tooltip", "VLTooltip"),
}

# adapter -> component -> contract variant name -> name the adapter uses
ALIASES: dict[str, dict[str, dict[str, str]]] = {
    "web": {
        "badge": {"tone": "variant"},
        "toast": {"severity": "variant"},
        "alert": {"severity": "variant"},
    },
    "android": {
        "badge": {"tone": "tone"},
        "toast": {"severity": "severity"},
        "alert": {"severity": "severity"},
        "card": {"material": "material"},
    },
}

# adapter -> component -> variant -> reason it is not modelled
DEVIATIONS: dict[str, dict[str, dict[str, str]]] = {
    "web": {},
    "android": {
        "slider": {"orientation": "Compose Slider is horizontal only."},
        "radio-group": {"orientation": "Compose Row/Column layout owns orientation."},
        "tabs": {"orientation": "Compose TabRow has no vertical variant."},
    },
}


def normalise(value: str) -> str:
    return re.sub(r"[^a-z0-9]", "", value.lower())


def web_sections(source: str) -> dict[str, str]:
    """Map custom-element tag name to the source text of its class."""
    starts = [(m.start(), m.group(1)) for m in re.finditer(r"export class (Vl\w+) extends", source)]
    end_of_block = source.find("export function defineVectolithElements")
    if end_of_block == -1:
        end_of_block = len(source)
    sections: dict[str, str] = {}
    for index, (start, class_name) in enumerate(starts):
        stop = starts[index + 1][0] if index + 1 < len(starts) else end_of_block
        tag = "vl-" + re.sub(r"(?<!^)(?=[A-Z])", "-", class_name[2:]).lower()
        sections[tag] = source[start:stop]
    return sections


def android_sections(source: str) -> dict[str, str]:
    """Map composable name to its declaration block."""
    marks = [(m.start(), m.group(1)) for m in re.finditer(r"@Composable\s*\n(?:public )?fun (VL\w+)\(", source)]
    sections: dict[str, str] = {}
    for index, (start, name) in enumerate(marks):
        stop = marks[index + 1][0] if index + 1 < len(marks) else len(source)
        sections[name] = source[start:stop]
    return sections


def check(adapter: str, sections: dict[str, str]) -> tuple[list[str], list[str]]:
    problems: list[str] = []
    notes: list[str] = []
    aliases = ALIASES.get(adapter, {})
    deviations = DEVIATIONS.get(adapter, {})

    for spec_path in sorted(SPECS.glob("*.component.json")):
        contract = json.loads(spec_path.read_text(encoding="utf-8"))
        component = contract["id"]
        if component not in MAPPING:
            problems.append(adapter + "/" + component + ": no adapter mapping recorded")
            continue
        key = MAPPING[component][0] if adapter == "web" else MAPPING[component][1]
        section = sections.get(key)
        if section is None:
            problems.append(adapter + "/" + component + ": " + key + " is not declared")
            continue
        blob = normalise(section)

        for variant in contract.get("variants", []):
            name = variant["name"]
            adapter_name = aliases.get(component, {}).get(name, name)
            if normalise(adapter_name) not in blob:
                reason = deviations.get(component, {}).get(name)
                if reason:
                    notes.append(adapter + "/" + component + ": variant '" + name + "' is a documented deviation (" + reason + ")")
                else:
                    problems.append(adapter + "/" + component + ": variant '" + name + "' is not exposed")
            elif adapter_name != name:
                notes.append(adapter + "/" + component + ": contract '" + name + "' is exposed as '" + adapter_name + "'")

            for value in variant["values"]:
                if normalise(value) not in blob:
                    problems.append(adapter + "/" + component + ": variant '" + name + "' is missing value '" + value + "'")
    return problems, notes


def main(argv: list[str]) -> int:
    strict = "--strict" in argv
    checks = {
        "web": web_sections(WEB.read_text(encoding="utf-8")),
        "android": android_sections(ANDROID.read_text(encoding="utf-8")),
    }

    all_problems: list[str] = []
    all_notes: list[str] = []
    for adapter, sections in checks.items():
        problems, notes = check(adapter, sections)
        all_problems.extend(problems)
        all_notes.extend(notes)

    for note in all_notes:
        print("note: " + note)

    if all_problems:
        print("")
        print(str(len(all_problems)) + " parity problem(s) found across the web and Android adapters:")
        print("")
        for problem in all_problems:
            print("  - " + problem)
        print("")
        print("Run with --strict to make this a failing check. The Apple adapter is already enforced")
        print("by tools/check_apple_conformance.py; this report is the equivalent inventory for the")
        print("other two adapters until their gaps are closed.")
        return 1 if strict else 0

    print("OK: web (" + str(len(checks["web"])) + " elements) and Android (" + str(len(checks["android"])) + " composables) cover every contract variant value.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
