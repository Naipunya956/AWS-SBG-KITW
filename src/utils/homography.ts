export interface Point2D {
  x: number;
  y: number;
}

/**
 * Solves an 8x8 linear system (Gaussian elimination with partial pivoting)
 * and returns a CSS matrix3d() string mapping a WxH rectangle onto 4 target points.
 */
export function computeQuadMatrix3d(
  width: number,
  height: number,
  tl: Point2D,
  tr: Point2D,
  br: Point2D,
  bl: Point2D,
): string {
  const src: Point2D[] = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ];
  const dst: Point2D[] = [tl, tr, br, bl];

  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const sx = src[i].x;
    const sy = src[i].y;
    const dx = dst[i].x;
    const dy = dst[i].y;

    A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
    b.push(dx);

    A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
    b.push(dy);
  }

  const h = solveLinear8(A, b);
  if (!h) return 'none';

  const [a11, a12, a13, a21, a22, a23, a31, a32] = h;
  // Column-major 4x4 CSS matrix3d mapping (x, y, 0, 1) -> (x', y', 0, w')
  const m = [
    a11, a21, 0, a31,
    a12, a22, 0, a32,
    0, 0, 1, 0,
    a13, a23, 0, 1,
  ];

  return `matrix3d(${m.map((v) => v.toFixed(7)).join(',')})`;
}

function solveLinear8(matrix: number[][], rhs: number[]): number[] | null {
  const n = 8;
  const aug = matrix.map((row, i) => [...row, rhs[i]]);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxAbs = Math.abs(aug[col][col]);
    for (let r = col + 1; r < n; r++) {
      const val = Math.abs(aug[r][col]);
      if (val > maxAbs) {
        maxAbs = val;
        pivotRow = r;
      }
    }
    if (maxAbs < 1e-12) return null;

    if (pivotRow !== col) {
      const tmp = aug[col];
      aug[col] = aug[pivotRow];
      aug[pivotRow] = tmp;
    }

    const pivot = aug[col][col];
    for (let j = col; j <= n; j++) {
      aug[col][j] /= pivot;
    }

    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = aug[r][col];
      for (let j = col; j <= n; j++) {
        aug[r][j] -= factor * aug[col][j];
      }
    }
  }

  return aug.map((row) => row[n]);
}
