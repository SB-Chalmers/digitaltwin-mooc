#!/usr/bin/env python3
"""
sync_notes.py — Synchronise presenter notes from script.md into slides.md

Convention
----------
script.md uses markers:    [SLIDE: M01_S01]
slides.md uses markers:    <!-- SLIDE: M01_S01 -->

Everything between two consecutive [SLIDE:] markers in the script is the
presenter-note text for that slide.  This tool injects (or updates) those
notes as Marp-compatible HTML comments in slides.md:

    <!-- NOTES
    Presenter text here …
    -->

Usage
-----
    python tools/sync_notes.py <module-number>        # e.g. 01, 02
    python tools/sync_notes.py --all                  # process every module
    python tools/sync_notes.py 02 --dry-run           # preview without writing
"""

from __future__ import annotations

import argparse
import re
import sys
import textwrap
from pathlib import Path

# ---------------------------------------------------------------------------
# Constants
# ---------------------------------------------------------------------------
REPO_ROOT = Path(__file__).resolve().parent.parent
MODULES_DIR = REPO_ROOT / "modules"

SLIDE_MARKER_RE = re.compile(r"^\[SLIDE:\s*(M\d+_S\d+)\]\s*$", re.MULTILINE)
SLIDE_COMMENT_RE = re.compile(r"<!--\s*SLIDE:\s*(M\d+_S\d+)\s*-->")
NOTES_BLOCK_RE = re.compile(
    r"\n?<!--\s*NOTES\s*\n.*?\n-->\s*", re.DOTALL
)

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def parse_script(script_path: Path) -> dict[str, str]:
    """Return {slide_id: notes_text} parsed from a script.md file."""
    text = script_path.read_text(encoding="utf-8")
    markers = list(SLIDE_MARKER_RE.finditer(text))

    notes: dict[str, str] = {}
    for i, m in enumerate(markers):
        slide_id = m.group(1)
        start = m.end()
        end = markers[i + 1].start() if i + 1 < len(markers) else len(text)
        raw = text[start:end]

        # Strip section headers, Script sub-headers, and horizontal rules
        # that are structural to the script but not part of the spoken notes
        lines = raw.split("\n")
        cleaned: list[str] = []
        for line in lines:
            stripped = line.strip()
            # Skip markdown section headers (## / ###)
            if stripped.startswith("## ") or stripped.startswith("### Script"):
                continue
            # Skip horizontal rules
            if stripped == "---":
                continue
            # Skip subsequent [SLIDE:] markers (shouldn't happen after split)
            if SLIDE_MARKER_RE.match(stripped):
                continue
            cleaned.append(line)

        # Collapse leading/trailing blank lines
        body = "\n".join(cleaned).strip()

        # Remove the Slide Reference Table and everything after it
        table_marker = "### Slide Reference Table"
        if table_marker in body:
            body = body[: body.index(table_marker)].strip()

        # Remove Technical Notes section if it bleeds in at the end
        tech_marker = "## Technical Notes for Recording"
        if tech_marker in body:
            body = body[: body.index(tech_marker)].strip()

        if body:
            notes[slide_id] = body

    return notes


def inject_notes(slides_path: Path, notes: dict[str, str], *, dry_run: bool = False) -> int:
    """Inject notes into slides.md.  Returns count of slides updated."""
    text = slides_path.read_text(encoding="utf-8")

    # First, strip any existing NOTES blocks so we can re-inject cleanly
    text = NOTES_BLOCK_RE.sub("", text)

    updated = 0

    # Split on slide separators (---)
    # Marp slides are separated by \n---\n
    # We process each slide individually
    parts = re.split(r"(\n---\n)", text)

    new_parts: list[str] = []
    for part in parts:
        if part == "\n---\n":
            new_parts.append(part)
            continue

        # Find a SLIDE: marker in this part
        match = SLIDE_COMMENT_RE.search(part)
        if match:
            slide_id = match.group(1)
            if slide_id in notes:
                # Build notes comment block
                notes_block = f"\n\n<!-- NOTES\n{notes[slide_id]}\n-->"
                # Append notes before the end of the slide part
                part = part.rstrip() + notes_block + "\n"
                updated += 1

        new_parts.append(part)

    result = "".join(new_parts)

    if dry_run:
        print(f"[DRY RUN] Would update {updated} slides in {slides_path}")
        # Show which slides would get notes
        for sid in notes:
            found = "FOUND" if SLIDE_COMMENT_RE.search(text.replace(sid, sid)) and sid in text else "MISSING"
            print(f"  {sid}: {found}")
    else:
        slides_path.write_text(result, encoding="utf-8")
        print(f"Updated {updated} slides in {slides_path}")

    return updated


def process_module(module_num: str, *, dry_run: bool = False) -> None:
    """Process a single module."""
    module_dir = MODULES_DIR / f"module-{module_num}"
    script_path = module_dir / "script.md"
    slides_path = module_dir / "slides" / "slides.md"

    if not script_path.exists():
        print(f"WARNING: {script_path} not found — skipping", file=sys.stderr)
        return
    if not slides_path.exists():
        print(f"WARNING: {slides_path} not found — skipping", file=sys.stderr)
        return

    print(f"\n{'='*60}")
    print(f"Processing Module {module_num}")
    print(f"{'='*60}")

    # Parse script
    notes = parse_script(script_path)
    print(f"Parsed {len(notes)} slide notes from {script_path.name}")
    for sid in sorted(notes.keys()):
        preview = notes[sid][:80].replace("\n", " ")
        print(f"  {sid}: {preview}…")

    # Inject into slides
    inject_notes(slides_path, notes, dry_run=dry_run)


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def main() -> None:
    parser = argparse.ArgumentParser(
        description="Sync presenter notes from script.md → slides.md"
    )
    parser.add_argument(
        "module",
        nargs="?",
        help="Module number (e.g. 01, 02) or --all",
    )
    parser.add_argument(
        "--all", action="store_true",
        help="Process all modules",
    )
    parser.add_argument(
        "--dry-run", action="store_true",
        help="Preview changes without writing files",
    )

    args = parser.parse_args()

    if args.all:
        for d in sorted(MODULES_DIR.iterdir()):
            if d.is_dir() and d.name.startswith("module-"):
                num = d.name.split("-")[1]
                process_module(num, dry_run=args.dry_run)
    elif args.module:
        process_module(args.module, dry_run=args.dry_run)
    else:
        parser.print_help()
        sys.exit(1)


if __name__ == "__main__":
    main()
