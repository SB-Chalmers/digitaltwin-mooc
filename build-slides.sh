#!/bin/bash
# Build all Marp slides for the Digital Twin MOOC
# Usage: ./build-slides.sh [html|pdf|both] [module-number]
#
# Examples:
#   ./build-slides.sh              # build all modules → HTML
#   ./build-slides.sh pdf          # build all modules → PDF
#   ./build-slides.sh html 01      # build only module-01 → HTML
#   ./build-slides.sh both 03      # build module-03 → HTML + PDF

set -e

OUTPUT_FORMAT="${1:-html}"
MODULE_FILTER="${2:-}"
PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"
MODULES_DIR="$PROJECT_ROOT/modules"
OUTPUT_DIR="$PROJECT_ROOT/dist/slides"

echo "🎯 Digital Twin MOOC - Slide Builder"
echo "===================================="
echo ""

# Create output directory
mkdir -p "$OUTPUT_DIR"

# Find slide files (optionally filtered to a single module)
if [[ -n "$MODULE_FILTER" ]]; then
    SLIDE_FILES=$(find "$MODULES_DIR/module-$MODULE_FILTER" -name "slides.md" -type f 2>/dev/null)
    if [[ -z "$SLIDE_FILES" ]]; then
        echo "❌ No slides.md found for module-$MODULE_FILTER"
        exit 1
    fi
else
    SLIDE_FILES=$(find "$MODULES_DIR" -name "slides.md" -type f | sort)
fi

if [ -z "$SLIDE_FILES" ]; then
    echo "❌ No slides.md files found in $MODULES_DIR"
    exit 1
fi

# ── Sync presenter notes from script.md → slides.md ──
SYNC_SCRIPT="$PROJECT_ROOT/tools/sync_notes.py"
if [[ -f "$SYNC_SCRIPT" ]]; then
    if [[ -n "$MODULE_FILTER" ]]; then
        echo "🔄 Syncing presenter notes for module-$MODULE_FILTER …"
        python3 "$SYNC_SCRIPT" "$MODULE_FILTER"
    else
        echo "🔄 Syncing presenter notes for all modules …"
        python3 "$SYNC_SCRIPT" --all
    fi
    echo ""
else
    echo "⚠️  sync_notes.py not found – skipping note injection"
    echo ""
fi

prepare_pdf_source() {
    local input_file="$1"
    local temp_file="$2"

    # Replace illustration iframes with static SVG previews for PDF export.
    # Keep iframe markup when no preview.svg exists.
    REPO_ROOT_ENV="$PROJECT_ROOT" perl -0777 -pe '
        my $repo_root = $ENV{"REPO_ROOT_ENV"} // ".";

        s{<iframe\s+src="([^"]*resources/media/illustrations/[^"]*/index\.html)"([^>]*)>\s*</iframe>} {
            my ($src, $attrs) = ($1, $2);
            (my $preview = $src) =~ s/index\.html$/preview.svg/;

            my $relative_preview = $preview;
            $relative_preview =~ s{^.*?(resources/media/illustrations/)}{$1};

            if (-f "$repo_root/$relative_preview") {
                my $absolute_preview = "$repo_root/$relative_preview";
                qq{<img src="$absolute_preview"$attrs alt="Illustration preview" loading="lazy" />};
            } else {
                qq{<iframe src="$src"$attrs></iframe>};
            }
        }gse;

        # Normalize existing image paths for PDF export when slides use output-relative paths.
        s{(<img\b[^>]*\ssrc=")([^"]*resources/[^"]+)(")} {
            my ($prefix, $src, $suffix) = ($1, $2, $3);
            my $relative_src = $src;
            $relative_src =~ s{^.*?(resources/)}{$1};

            if (-f "$repo_root/$relative_src") {
                qq{$prefix$repo_root/$relative_src$suffix};
            } else {
                qq{$prefix$src$suffix};
            }
        }gse;
    ' "$input_file" > "$temp_file"
}

build_slides() {
    local input_file="$1"
    local format="$2"
    
    # Extract module number from path
    local module_name=$(dirname "$input_file" | xargs dirname | xargs basename)
    local output_file="$OUTPUT_DIR/${module_name}-slides.${format}"
    
    echo "📄 Building: $module_name ($format)"
    
    if [ "$format" = "pdf" ]; then
        local temp_input
        temp_input="${input_file%.md}.pdf-tmp.md"

        prepare_pdf_source "$input_file" "$temp_input"

        local status=0
        marp --pdf -o "$output_file" "$temp_input" || status=$?
        rm -f "$temp_input"

        if [ "$status" -ne 0 ]; then
            return "$status"
        fi
    else
        marp -o "$output_file" "$input_file"
    fi
    
    echo "   ✓ Output: $output_file"
}

# Build each slide deck
for slide_file in $SLIDE_FILES; do
    case "$OUTPUT_FORMAT" in
        html)
            build_slides "$slide_file" "html"
            ;;
        pdf)
            build_slides "$slide_file" "pdf"
            ;;
        both)
            build_slides "$slide_file" "html"
            build_slides "$slide_file" "pdf"
            ;;
        *)
            echo "❌ Unknown format: $OUTPUT_FORMAT"
            echo "   Usage: ./build-slides.sh [html|pdf|both]"
            exit 1
            ;;
    esac
done

echo ""
echo "✅ Build complete!"
echo "   Output directory: $OUTPUT_DIR"
echo ""
echo "📝 Note: For images to work, serve from project root:"
echo "   cd $PROJECT_ROOT && python -m http.server 8000"
echo "   Then open: http://localhost:8000/dist/slides/"
ls -la "$OUTPUT_DIR"
