const fs = require('fs');

function generateAscii() {
  const width = 60;
  const height = 30; // Terminal chars are ~2x taller than wide
  let output = '';

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Normalize coords from -1 to 1
      const nx = (x / (width - 1)) * 2 - 1;
      const ny = (y / (height - 1)) * 2 - 1;

      // Rounded rect equation: x^4 + y^4 = r^4
      const distRect = Math.pow(nx, 4) + Math.pow(ny, 4);

      // Inner circle: x^2 + y^2 = r^2
      const distInner = nx * nx + ny * ny;

      // Dot: (nx - cx)^2 + (ny - cy)^2 = r^2
      const cx = 0.6;
      const cy = -0.6;
      const distDot = (nx - cx) * (nx - cx) + (ny - cy) * (ny - cy);

      // Determine if point is on the lines
      const isRect = distRect > 0.4 && distRect < 0.6;
      const isInner = distInner > 0.15 && distInner < 0.25;
      const isDot = distDot < 0.05;

      if (isRect || isInner || isDot) {
        output += 's';
      } else {
        output += ' ';
      }
    }
    output += '\n';
  }
  fs.writeFileSync('ascii.txt', output);
}

generateAscii();
