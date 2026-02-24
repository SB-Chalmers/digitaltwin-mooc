#!/bin/bash
# Scaffold new module slides from template
# Usage: ./new-module.sh <module-number> "<module-title>"
# Example: ./new-module.sh 04 "Advanced Analytics"

set -e

MODULE_NUM="${1:-XX}"
MODULE_TITLE="${2:-Module Title}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
TEMPLATE="$SCRIPT_DIR/slide-template.md"
TARGET_DIR="$PROJECT_ROOT/modules/module-$MODULE_NUM/slides"
TARGET_FILE="$TARGET_DIR/slides.md"

# Validate inputs
if [[ "$MODULE_NUM" == "XX" ]]; then
    echo "Usage: $0 <module-number> \"<module-title>\""
    echo "Example: $0 04 \"Advanced Analytics\""
    exit 1
fi

# Check template exists
if [[ ! -f "$TEMPLATE" ]]; then
    echo "Error: Template not found at $TEMPLATE"
    exit 1
fi

# Calculate next module number (zero-padded)
NEXT_NUM=$(printf "%02d" $((10#$MODULE_NUM + 1)))

# Create directory
mkdir -p "$TARGET_DIR"

# Check if file exists
if [[ -f "$TARGET_FILE" ]]; then
    echo "Warning: $TARGET_FILE already exists"
    read -p "Overwrite? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Aborted."
        exit 1
    fi
fi

# Copy and customize template
# Order matters: replace XX+1 before Module XX
sed -e "s/XX+1/$NEXT_NUM/g" \
    -e "s/Module XX/Module $MODULE_NUM/g" \
    -e "s/Module Title Here/$MODULE_TITLE/g" \
    -e "s/module-XX/module-$MODULE_NUM/g" \
    "$TEMPLATE" > "$TARGET_FILE"

echo "Created: $TARGET_FILE"
echo ""
echo "Next steps:"
echo "  1. Edit: $TARGET_FILE"
echo "  2. Build: ./build-slides.sh html $MODULE_NUM"
echo "  3. Preview: open dist/slides/module-$MODULE_NUM-slides.html"
echo "  4. Live-reload: marp -w $TARGET_FILE -o dist/slides/module-$MODULE_NUM-slides.html"
