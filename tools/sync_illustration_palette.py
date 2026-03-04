#!/usr/bin/env python3
"""
sync_illustration_palette.py
============================

Synchronise all illustration index.html files to the canonical palette
defined in  resources/media/illustrations/palette.json.

It works by doing **hex-level find-and-replace** across every file,
which means it handles:
  - Standardised :root blocks  (--color-physical: #dc2626)
  - Custom alias variables      (--c-temp: #dc2626)
  - Inline SVG attributes       (fill="#dc2626")

State tracking
--------------
On first successful --sync the script writes a snapshot
  resources/media/illustrations/.palette-applied.json
containing the hex values that are actually in the files.  On subsequent
runs it compares the *desired* palette.json with the *.palette-applied*
snapshot to build an old→new replacement map.

Usage
-----
    python tools/sync_illustration_palette.py              # audit / dry-run
    python tools/sync_illustration_palette.py --sync       # apply changes
    python tools/sync_illustration_palette.py --check      # exit 1 if drift
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

# ── Resolve paths ──────────────────────────────────────────────
SCRIPT_DIR   = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent
ILLUST_DIR   = PROJECT_ROOT / "resources" / "media" / "illustrations"
PALETTE_FILE = ILLUST_DIR / "palette.json"
APPLIED_FILE = ILLUST_DIR / ".palette-applied.json"

# ── Helpers ────────────────────────────────────────────────────

def load_palette() -> dict:
    """Load the canonical palette.json."""
    with open(PALETTE_FILE) as f:
        return json.load(f)


def load_applied() -> dict | None:
    """Load the previously-applied snapshot, or None on first run."""
    if APPLIED_FILE.exists():
        with open(APPLIED_FILE) as f:
            return json.load(f)
    return None


def save_applied(palette: dict) -> None:
    """Persist the current palette as the applied snapshot."""
    snapshot = {
        "colors":  palette.get("colors", {}),
        "derived": palette.get("derived", {}),
        "font":    palette.get("font", ""),
    }
    with open(APPLIED_FILE, "w") as f:
        json.dump(snapshot, f, indent=2)
        f.write("\n")


def all_hex_values(palette: dict) -> dict[str, str]:
    """Return a flat  {token: hex}  dict from colors + derived."""
    out: dict[str, str] = {}
    for section in ("colors", "derived"):
        for token, value in palette.get(section, {}).items():
            if token.startswith("_"):
                continue
            out[token] = value.lower()
    return out


def build_replacement_map(desired: dict, applied: dict | None) -> dict[str, str]:
    """Return {old_hex: new_hex} for values that changed.

    On first run (applied is None), return an empty map — nothing to replace.
    """
    if applied is None:
        return {}
    old_vals = all_hex_values(applied)
    new_vals = all_hex_values(desired)
    rmap: dict[str, str] = {}
    for token in old_vals:
        if token in new_vals and old_vals[token] != new_vals[token]:
            rmap[old_vals[token]] = new_vals[token]
    return rmap


def build_font_replacement(desired: dict, applied: dict | None) -> tuple[str, str] | None:
    """Return (old_font, new_font) if the font changed, else None."""
    if applied is None:
        return None
    old_font = applied.get("font", "")
    new_font = desired.get("font", "")
    if old_font and new_font and old_font != new_font:
        return (old_font, new_font)
    return None


def find_illustrations() -> list[Path]:
    """Return all index.html files under the illustrations directory."""
    return sorted(ILLUST_DIR.glob("*/index.html"))


def extract_hex_values(content: str) -> set[str]:
    """Return all 6-digit hex colour values found in a file (lowercase)."""
    return {m.lower() for m in re.findall(r"#[0-9a-fA-F]{6}\b", content)}


# ── Audit ──────────────────────────────────────────────────────

def audit(palette: dict, verbose: bool = True) -> list[dict]:
    """Check each illustration for palette consistency.

    Returns a list of issues: [{file, token, expected, found}, ...]
    """
    canonical = all_hex_values(palette)
    canonical_set = set(canonical.values())
    files = find_illustrations()
    issues: list[dict] = []

    if verbose:
        print(f"\n{'File':<45} {'Palette vars':<14} {'Non-palette hex'}")
        print("─" * 80)

    for fpath in files:
        content = fpath.read_text()
        found_hex = extract_hex_values(content)
        palette_hits = found_hex & canonical_set
        non_palette  = found_hex - canonical_set - {"#ffffff", "#000000"}
        name = fpath.parent.name

        if verbose:
            status = "✓" if not non_palette else "△"
            print(f"  {status} {name:<43} {len(palette_hits):<14} "
                  f"{', '.join(sorted(non_palette)) if non_palette else '—'}")

        for h in non_palette:
            issues.append({"file": name, "hex": h})

    if verbose:
        print()
        if issues:
            print(f"  ℹ  {len(issues)} non-palette hex values found (may be intentional local colours).")
        else:
            print("  ✓  All hex values match the canonical palette.")
        print()

    return issues


# ── Sync ───────────────────────────────────────────────────────

def sync(palette: dict, dry_run: bool = False) -> int:
    """Apply palette changes to all illustration files.

    Returns the number of files modified.
    """
    applied = load_applied()
    rmap    = build_replacement_map(palette, applied)
    font_rp = build_font_replacement(palette, applied)

    if applied is None:
        # First run — just snapshot current state
        if not dry_run:
            save_applied(palette)
        print("  ℹ  First run: created .palette-applied.json snapshot.")
        print("     Edit palette.json and re-run --sync to apply changes.\n")
        audit(palette)
        return 0

    if not rmap and not font_rp:
        print("  ✓  Palette is already in sync — nothing to do.\n")
        return 0

    if rmap:
        print("  Colour replacements to apply:")
        for old, new in sorted(rmap.items()):
            print(f"    {old} → {new}")
        print()

    if font_rp:
        print(f"  Font replacement: \"{font_rp[0]}\" → \"{font_rp[1]}\"\n")

    files = find_illustrations()
    modified = 0

    for fpath in files:
        content = original = fpath.read_text()

        # Replace hex colours (case-insensitive)
        for old_hex, new_hex in rmap.items():
            content = re.sub(
                re.escape(old_hex),
                new_hex,
                content,
                flags=re.IGNORECASE,
            )

        # Replace font stack
        if font_rp:
            content = content.replace(font_rp[0], font_rp[1])

        if content != original:
            modified += 1
            name = fpath.parent.name
            if dry_run:
                print(f"    [dry-run] would update {name}/index.html")
            else:
                fpath.write_text(content)
                print(f"    ✓ updated {name}/index.html")

    if not dry_run:
        save_applied(palette)

    print(f"\n  {'Would modify' if dry_run else 'Modified'} {modified}/{len(files)} files.\n")
    return modified


# ── CLI ────────────────────────────────────────────────────────

def main() -> None:
    parser = argparse.ArgumentParser(
        description="Synchronise illustration palettes from palette.json.",
    )
    group = parser.add_mutually_exclusive_group()
    group.add_argument(
        "--sync", action="store_true",
        help="Apply palette.json values to all illustration files.",
    )
    group.add_argument(
        "--check", action="store_true",
        help="Exit with code 1 if any illustration has drifted.",
    )
    group.add_argument(
        "--dry-run", action="store_true",
        help="Show what --sync would do without writing files.",
    )
    args = parser.parse_args()

    if not PALETTE_FILE.exists():
        print(f"  ✗ Palette file not found: {PALETTE_FILE}", file=sys.stderr)
        sys.exit(1)

    palette = load_palette()

    if args.sync:
        sync(palette)
    elif args.dry_run:
        sync(palette, dry_run=True)
    elif args.check:
        issues = audit(palette, verbose=True)
        sys.exit(1 if issues else 0)
    else:
        # Default: audit
        audit(palette)


if __name__ == "__main__":
    main()
