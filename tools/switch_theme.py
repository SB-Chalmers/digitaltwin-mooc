#!/usr/bin/env python3
"""
switch_theme.py
===============

Switch the entire MOOC visual identity – slides, illustrations, and fonts –
in a single command by applying a theme preset.

Theme presets live in:  resources/themes/<name>.json

Usage:
    python tools/switch_theme.py                  # list available themes
    python tools/switch_theme.py blueprint        # apply the Blueprint theme
    python tools/switch_theme.py midnight --dry-run   # preview changes
    python tools/switch_theme.py --current        # show active theme

What it touches:
    1. resources/templates/marp/theme.css          (slide :root + fonts + section colours)
    2. resources/media/illustrations/palette.json   (illustration canonical palette)
    3. resources/media/illustrations/.palette-applied.json  (sync state)
    4. All illustrations/*/index.html               (:root blocks + hex replacements)
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

# ── Paths ──────────────────────────────────────────────────────
SCRIPT_DIR    = Path(__file__).resolve().parent
PROJECT_ROOT  = SCRIPT_DIR.parent
THEMES_DIR    = PROJECT_ROOT / "resources" / "themes"
THEME_CSS     = PROJECT_ROOT / "resources" / "templates" / "marp" / "theme.css"
ILLUST_DIR    = PROJECT_ROOT / "resources" / "media" / "illustrations"
PALETTE_FILE  = ILLUST_DIR / "palette.json"
APPLIED_FILE  = ILLUST_DIR / ".palette-applied.json"
ACTIVE_FILE   = PROJECT_ROOT / "resources" / "themes" / ".active-theme"


# ── Theme loading ──────────────────────────────────────────────

def list_themes() -> list[str]:
    """Return available theme names (without .json)."""
    return sorted(p.stem for p in THEMES_DIR.glob("*.json") if not p.name.startswith("."))


def load_theme(name: str) -> dict:
    """Load a theme preset by name."""
    path = THEMES_DIR / f"{name}.json"
    if not path.exists():
        print(f"  ✗ Theme '{name}' not found.", file=sys.stderr)
        print(f"    Available: {', '.join(list_themes())}", file=sys.stderr)
        sys.exit(1)
    with open(path) as f:
        return json.load(f)


def get_active_theme() -> str | None:
    """Return the currently active theme name, or None."""
    if ACTIVE_FILE.exists():
        return ACTIVE_FILE.read_text().strip()
    return None


def save_active_theme(name: str) -> None:
    """Record which theme is active."""
    ACTIVE_FILE.write_text(name + "\n")


# ── Slide theme.css updates ───────────────────────────────────

def update_theme_css(theme: dict, dry_run: bool = False) -> bool:
    """Update the Marp theme.css with new colours and font."""
    content = original = THEME_CSS.read_text()
    slides = theme["slides"]
    font = theme["font"]

    # 1. Replace :root CSS variables
    root_vars = {
        "--color-primary":       slides["primary"],
        "--color-primary-light": slides["primary-light"],
        "--color-primary-dark":  slides["primary-dark"],
        "--color-secondary":     slides["secondary"],
        "--color-accent":        slides["accent"],
        "--color-physical":      slides["physical"],
        "--color-virtual":       slides["virtual"],
        "--color-data":          slides["data"],
        "--color-text":          slides["text"],
        "--color-text-light":    slides["text-light"],
        "--color-background":    slides["background"],
        "--color-surface":       slides["surface"],
    }

    # Replace each variable in the :root block
    for var_name, new_value in root_vars.items():
        pattern = rf'({re.escape(var_name)}:\s*)#[0-9a-fA-F]{{6}}'
        content = re.sub(pattern, rf'\g<1>{new_value}', content)

    # 1b. Replace --font-size-scale in :root
    size_scale = font.get("size_scale", 1.0)
    content = re.sub(
        r'(--font-size-scale:\s*)[0-9.]+',
        rf'\g<1>{size_scale}',
        content,
    )

    # 2. Replace font-family in the section rule
    content = re.sub(
        r"(section\s*\{[^}]*font-family:\s*)(.*?)(;)",
        rf"\g<1>{font['slides']}\3",
        content,
    )

    # 3. Replace Google font import URL (or add/remove it)
    if font.get("google_import"):
        # If there's an existing non-Material google font import, replace it
        if re.search(r"/\* Theme font \*/\n@import url\(", content):
            content = re.sub(
                r"/\* Theme font \*/\n@import url\('[^']+'\);",
                f"/* Theme font */\n@import url('{font['google_import']}');",
                content,
            )
        elif re.search(r"@import url\('https://fonts\.googleapis\.com/css2\?family=(?!Material)", content):
            content = re.sub(
                r"@import url\('https://fonts\.googleapis\.com/css2\?family=(?!Material)[^']+'\);",
                f"/* Theme font */\n@import url('{font['google_import']}');",
                content,
            )
        else:
            # Add before Material Symbols import
            content = content.replace(
                "/* Material Symbols",
                f"/* Theme font */\n@import url('{font['google_import']}');\n\n/* Material Symbols",
                1,
            )
    else:
        # Remove any non-Material google font import (with its comment)
        content = re.sub(
            r"\n?/\* Theme font \*/\n@import url\('[^']+'\);\n?",
            "\n",
            content,
        )
        content = re.sub(
            r"\n?@import url\('https://fonts\.googleapis\.com/css2\?family=(?!Material)[^']+'\);\n?",
            "\n",
            content,
        )

    # 4. Replace hardcoded section colours (takeaways, next-steps)
    # Takeaways
    content = re.sub(
        r"(section\.takeaways\s*\{[^}]*background:\s*linear-gradient\(135deg,\s*)#[0-9a-fA-F]{6}(\s+0%,\s*)#[0-9a-fA-F]{6}",
        rf"\g<1>{slides['takeaway-grad-start']}\g<2>{slides['takeaway-grad-end']}",
        content,
    )
    content = re.sub(
        r"(section\.takeaways h1\s*\{[^}]*?(?<!-)color:\s*)#[0-9a-fA-F]{6}",
        rf"\g<1>{slides['takeaway-h1']}",
        content,
    )
    content = re.sub(
        r"(section\.takeaways h1\s*\{[^}]*border-bottom-color:\s*)#[0-9a-fA-F]{6}",
        rf"\g<1>{slides['takeaway-border']}",
        content,
    )

    # Next-steps
    content = re.sub(
        r"(section\.next-steps\s*\{[^}]*background:\s*linear-gradient\(135deg,\s*)#[0-9a-fA-F]{6}(\s+0%,\s*)#[0-9a-fA-F]{6}",
        rf"\g<1>{slides['nextstep-grad-start']}\g<2>{slides['nextstep-grad-end']}",
        content,
    )
    content = re.sub(
        r"(section\.next-steps h1\s*\{[^}]*?(?<!-)color:\s*)#[0-9a-fA-F]{6}",
        rf"\g<1>{slides['nextstep-h1']}",
        content,
    )
    content = re.sub(
        r"(section\.next-steps h1\s*\{[^}]*border-bottom-color:\s*)#[0-9a-fA-F]{6}",
        rf"\g<1>{slides['nextstep-border']}",
        content,
    )

    changed = content != original
    if changed and not dry_run:
        THEME_CSS.write_text(content)

    return changed


# ── Illustration palette + file updates ────────────────────────

def load_current_palette() -> dict:
    """Load the current illustration palette."""
    if PALETTE_FILE.exists():
        with open(PALETTE_FILE) as f:
            return json.load(f)
    return {}


def build_hex_replacement_map(old_palette: dict, new_palette: dict) -> dict[str, str]:
    """Build {old_hex: new_hex} for all colour tokens that changed."""
    rmap: dict[str, str] = {}

    for section in ("colors", "derived"):
        old_section = old_palette.get(section, {}) if isinstance(old_palette.get(section), dict) else {}
        new_section = new_palette.get(section, {}) if isinstance(new_palette.get(section), dict) else {}
        for token, old_hex in old_section.items():
            if token.startswith("_"):
                continue
            new_hex = new_section.get(token)
            if new_hex and old_hex.lower() != new_hex.lower():
                rmap[old_hex.lower()] = new_hex.lower()

    return rmap


def update_illustrations(old_palette: dict, new_palette: dict, new_font: str,
                         dry_run: bool = False) -> int:
    """Update all illustration index.html files with new palette values.

    Returns number of modified files.
    """
    rmap = build_hex_replacement_map(old_palette, new_palette)
    old_font = old_palette.get("font", "")
    font_changed = old_font and new_font and old_font != new_font

    files = sorted(ILLUST_DIR.glob("*/index.html"))
    modified = 0

    # Build the canonical palette portion of :root (without closing brace)
    nc = new_palette.get("colors", {})
    nd = new_palette.get("derived", {})
    canonical_root = f"""\
    :root {{
      /* ── Canonical palette (from palette.json) ── */
      --color-physical: {nc.get('physical', '#dc2626')};
      --color-virtual:  {nc.get('virtual', '#7c3aed')};
      --color-data:     {nc.get('data', '#0891b2')};
      --color-sensor:   {nc.get('sensor', '#059669')};
      --color-command:  {nc.get('command', '#f59e0b')};
      --color-insight:  {nc.get('insight', '#1d4ed8')};
      --color-text:     {nc.get('text', '#1e293b')};
      --color-text-secondary: {nc.get('text-secondary', '#64748b')};
      --color-text-muted: {nc.get('text-muted', '#94a3b8')};
      --color-text-body: {nc.get('text-body', '#475569')};
      --color-text-inverse: {nc.get('text-inverse', '#f8fafc')};
      --color-bg:       {nc.get('bg', '#f8fafc')};
      --color-card:     {nc.get('card', '#ffffff')};
      --color-surface:  {nc.get('surface', '#e2e8f0')};
      --color-chart-fill: {nc.get('chart-fill', '#f0faf6')};
      --color-command-dark: {nc.get('command-dark', '#92400e')};
      --color-primary-dark: {nc.get('primary-dark', '#1e40af')};
      /* ── Derived palette (from palette.json) ── */
      --color-physical-light-start: {nd.get('physical-light-start', '#fff7ed')};
      --color-physical-light-end:   {nd.get('physical-light-end', '#ffedd5')};
      --color-virtual-light-start:  {nd.get('virtual-light-start', '#f5f3ff')};
      --color-virtual-light-end:    {nd.get('virtual-light-end', '#ede9fe')};
      --color-data-light-start:     {nd.get('data-light-start', '#ecfdf5')};
      --color-data-light-end:       {nd.get('data-light-end', '#d1fae5')};
      --color-sensor-light-start:   {nd.get('sensor-light-start', '#e0f2fe')};
      --color-sensor-light-end:     {nd.get('sensor-light-end', '#bae6fd')};
      --color-command-light-start:  {nd.get('command-light-start', '#fffbeb')};
      --color-command-light-end:    {nd.get('command-light-end', '#fef3c7')};
      --color-insight-light-start:  {nd.get('insight-light-start', '#fdf4ff')};
      --color-insight-light-end:    {nd.get('insight-light-end', '#fae8ff')};
      --font: {new_font};"""

    # Set of canonical variable names that canonical_root already defines.
    # Used to deduplicate local aliases that overlap with canonical vars.
    canonical_var_names = {
        '--color-physical', '--color-virtual', '--color-data', '--color-sensor',
        '--color-command', '--color-insight', '--color-text', '--color-text-secondary',
        '--color-text-muted', '--color-text-body', '--color-text-inverse',
        '--color-bg', '--color-card', '--color-surface', '--color-chart-fill',
        '--color-command-dark', '--color-primary-dark',
        '--color-physical-light-start', '--color-physical-light-end',
        '--color-virtual-light-start', '--color-virtual-light-end',
        '--color-data-light-start', '--color-data-light-end',
        '--color-sensor-light-start', '--color-sensor-light-end',
        '--color-command-light-start', '--color-command-light-end',
        '--color-insight-light-start', '--color-insight-light-end',
        '--font',
    }

    for fpath in files:
        content = original = fpath.read_text()

        # 1. Replace all hex colours throughout the file (handles inline SVG too)
        #    Do this BEFORE replacing the :root block so the global find-replace
        #    doesn't corrupt the freshly-written :root values.
        for old_hex, new_hex in rmap.items():
            content = re.sub(
                re.escape(old_hex), new_hex, content, flags=re.IGNORECASE,
            )

        # 2. Replace canonical palette portion of :root while preserving any local aliases
        #    Pattern matches from :root { through --font: ...; but captures any trailing
        #    content before the closing brace (local semantic aliases)
        root_pattern = r'(\s*):root\s*\{[^}]*--font:[^;]+;([^}]*)\}'
        match = re.search(root_pattern, content)
        if match:
            leading_ws = match.group(1)
            local_aliases = match.group(2)  # May be empty or contain /* Local semantic aliases */...
            # Strip any canonical palette vars from local aliases to avoid duplication
            if local_aliases.strip():
                deduped_lines = []
                for line in local_aliases.splitlines():
                    stripped = line.strip()
                    # Keep comments and blank lines
                    if not stripped or stripped.startswith('/*'):
                        # Drop section comments for canonical sections that are now in canonical_root
                        if 'Derived palette' in stripped or 'Canonical palette' in stripped:
                            continue
                        deduped_lines.append(line)
                        continue
                    # Check if this line defines a canonical variable
                    var_match = re.match(r'(--[\w-]+)\s*:', stripped)
                    if var_match and var_match.group(1) in canonical_var_names:
                        continue  # Skip – already in canonical_root
                    deduped_lines.append(line)
                local_aliases = '\n'.join(deduped_lines)
            # Preserve local aliases if they exist (after dedup)
            if local_aliases.strip():
                new_root = canonical_root + local_aliases + "}"
            else:
                new_root = canonical_root + "\n    }"
            content = content[:match.start()] + leading_ws + new_root + content[match.end():]

        # 3. Replace font in any remaining inline references
        if font_changed:
            content = content.replace(old_font, new_font)

        if content != original:
            modified += 1
            if not dry_run:
                fpath.write_text(content)

    return modified


def update_palette_json(new_palette: dict, new_font: str, dry_run: bool = False) -> None:
    """Write the new palette.json and .palette-applied.json."""
    palette_data = {
        "_comment": "Canonical colour palette for all illustrations. "
                    "Edit values here, then run: python tools/sync_illustration_palette.py --sync",
        "colors":  new_palette.get("colors", {}),
        "derived": new_palette.get("derived", {}),
        "font":    new_font,
    }
    if not dry_run:
        with open(PALETTE_FILE, "w") as f:
            json.dump(palette_data, f, indent=2)
            f.write("\n")
        with open(APPLIED_FILE, "w") as f:
            json.dump({
                "colors":  palette_data["colors"],
                "derived": palette_data["derived"],
                "font":    palette_data["font"],
            }, f, indent=2)
            f.write("\n")


# ── CLI ────────────────────────────────────────────────────────

def print_theme_list():
    """Print available themes with descriptions."""
    active = get_active_theme()
    print("\n  Available themes:\n")
    for name in list_themes():
        theme = load_theme(name)
        marker = " ◀ active" if name == active else ""
        print(f"    {'●' if name == active else '○'} {name:<14} {theme.get('_description', '')}{marker}")
    print()
    print("  Usage:  python tools/switch_theme.py <theme-name>")
    print("          python tools/switch_theme.py <theme-name> --dry-run\n")


def main():
    parser = argparse.ArgumentParser(
        description="Switch the MOOC visual theme (slides + illustrations + fonts).",
    )
    parser.add_argument("theme", nargs="?", help="Theme name to apply.")
    parser.add_argument("--dry-run", action="store_true", help="Preview without writing.")
    parser.add_argument("--current", action="store_true", help="Show the active theme.")

    args = parser.parse_args()

    if args.current:
        active = get_active_theme()
        print(f"\n  Active theme: {active or '(unknown – run a theme to set)'}\n")
        return

    if not args.theme:
        print_theme_list()
        return

    # Load theme
    theme = load_theme(args.theme)
    dry_label = "[dry-run] " if args.dry_run else ""
    print(f"\n  {dry_label}Applying theme: {theme.get('_name', args.theme)}")
    print(f"  {theme.get('_description', '')}\n")

    # Load current palette for diff
    old_palette = load_current_palette()

    # New palette from theme
    new_palette = theme["illustrations"]
    new_font = theme["font"]["illustrations"]

    # 1. Update slide theme.css
    css_changed = update_theme_css(theme, dry_run=args.dry_run)
    print(f"  {'✓' if css_changed else '·'} theme.css {'updated' if css_changed else '(no changes)'}")

    # 2. Update illustration files
    ill_count = update_illustrations(old_palette, new_palette, new_font, dry_run=args.dry_run)
    print(f"  {'✓' if ill_count else '·'} illustrations: {ill_count} files {'updated' if ill_count else '(no changes)'}")

    # 3. Update palette.json + snapshot
    update_palette_json(new_palette, new_font, dry_run=args.dry_run)
    print(f"  ✓ palette.json updated")

    # 4. Record active theme
    if not args.dry_run:
        save_active_theme(args.theme)

    print(f"\n  {'Would apply' if args.dry_run else 'Applied'}: {theme.get('_name', args.theme)}")

    if not args.dry_run:
        print(f"\n  Next: rebuild slides with  ./build-slides.sh html")

    print()


if __name__ == "__main__":
    main()
