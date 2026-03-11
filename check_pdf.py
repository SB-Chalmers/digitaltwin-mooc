import fitz

doc = fitz.open("dist/slides/module-01-slides.pdf")

illustration_texts = {
    "course-roadmap": ["Week 1", "Foundations", "YOU ARE HERE"],
    "gps-analogy": ["GPS Navigation", "Physical World"],
    "dt-concept-overview": ["Physical Entity", "Virtual Replica"],
    "dt-data-flow": ["Bidirectional Data Flow", "SENSOR DATA"],
    "building-twin-loop": ["Observe", "Simulate", "Decide", "Act"],
    "knowledge-graph": ["hasFloor", "hasSensor"],
    "dt-comparison-table": ["Digital Model", "Digital Shadow"],
    "dt-maturity-levels": ["Standalone", "Connected", "Autonomous"],
    "dt-timeline": ["1960s", "2002", "Apollo"],
}

print("=== Per-page illustration detection ===")
for i, page in enumerate(doc):
    text = page.get_text()
    drawings = page.get_drawings()
    imgs = page.get_images()
    for illust, keywords in illustration_texts.items():
        matches = [kw for kw in keywords if kw in text]
        if len(matches) >= 1:
            all_found = len(matches) == len(keywords)
            status = "OK" if all_found else "PARTIAL"
            print(f"Page {i+1:2d}: [{status}] {illust} ({len(matches)}/{len(keywords)} kw, {len(drawings)} draws)")

print("\n=== Pages with minimal content (potential missing illustrations) ===")
for i, page in enumerate(doc):
    text = page.get_text().strip()
    lines = [l for l in text.split("\n") if l.strip()]
    drawings = page.get_drawings()
    if len(lines) <= 4 and len(drawings) <= 5:
        print(f"Page {i+1:2d}: {len(lines)} lines, {len(drawings)} draws – {lines[0] if lines else '(empty)'}")
