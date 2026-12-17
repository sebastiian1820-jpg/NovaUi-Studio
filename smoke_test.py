#!/usr/bin/env python3
"""Smoke test suite for NovaUI Studio repository integrity."""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_FILES = [
    "index.html",
    "css/styles.css",
    "js/state.js",
    "js/components.js",
    "js/renderer.js",
    "js/inspector.js",
    "js/exporters.js",
    "js/importers.js",
    "js/prototype.js",
    "js/app.js",
    "README.md",
    "LICENSE",
    "package.json",
    "examples/fintech_app.novaui.json",
    "examples/design_tokens.tokens.json",
]

def main() -> int:
    missing = [f for f in REQUIRED_FILES if not (ROOT / f).is_file()]
    if missing:
        print("FAIL: Missing required files:", missing)
        return 1

    # Validate JSON files
    for jf in ["package.json", "examples/fintech_app.novaui.json", "examples/design_tokens.tokens.json"]:
        data = json.loads((ROOT / jf).read_text(encoding="utf-8"))
        if jf.endswith(".novaui.json"):
            assert data.get("schema") == "novaui.project/1.0", f"Invalid schema in {jf}"
            assert isinstance(data.get("screens"), list) and len(data["screens"]) > 0
        if jf.endswith(".tokens.json"):
            assert "color" in data and isinstance(data["color"], dict)

    # Ensure index.html references all JS modules
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    for mod in ["state.js", "components.js", "renderer.js", "inspector.js", "exporters.js", "importers.js", "prototype.js", "app.js"]:
        assert f"js/{mod}" in html, f"index.html does not load js/{mod}"

    print(f"OK: Verified {len(REQUIRED_FILES)} files, JSON schemas, and script wiring.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
