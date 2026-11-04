#!/bin/sh
# mkscene.sh <scene-dir> "<title>"  — writes the standard index.html for a kit scene
mkdir -p "$1"
cat > "$1/index.html" <<HTML
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>$2</title>
<link rel="stylesheet" href="../_shared/stage.css">
<link rel="stylesheet" href="../_kit/kit.css">
</head>
<body>
<svg id="stage" viewBox="0 0 1760 720" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#1C1B33" flood-opacity="0.10"/>
    </filter>
  </defs>
  <g id="root"></g>
</svg>
<div id="hud"></div>
<script src="../_shared/timeline.js"></script>
<script src="../_kit/kit.js"></script>
<script src="../_kit/alex.js"></script>
<script src="../_kit/platform.js"></script>
<script src="scene.js"></script>
</body>
</html>
HTML
