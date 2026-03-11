#!/bin/bash
# Debug: generate the PDF temp file without deleting it
set -e
PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"

input_file="$PROJECT_ROOT/modules/module-01/slides/slides.md"
temp_file="$PROJECT_ROOT/modules/module-01/slides/slides.pdf-debug.md"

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

echo "Generated: $temp_file"
echo "Checking illustration img tags:"
grep -n 'preview\.svg\|illustration' "$temp_file" | head -30
