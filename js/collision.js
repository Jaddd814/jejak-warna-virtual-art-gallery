import { RADIUS } from './config.js';
import { STAIRS } from './denah.js';

/* =====================================================================
   COLLISION
   ===================================================================== */
export const boxes = [];

export const addBox = (x0, z0, x1, z1) => {
  boxes.push({ x0, z0, x1, z1 });
};

export function pushOut(pos) {
  for (let it = 0; it < 3; it++) {
    for (const b of boxes) {
      const nx = Math.max(b.x0, Math.min(pos.x, b.x1));
      const nz = Math.max(b.z0, Math.min(pos.z, b.z1));

      let dx = pos.x - nx;
      let dz = pos.z - nz;

      const d2 = dx * dx + dz * dz;

      if (d2 >= RADIUS * RADIUS) continue;

      if (d2 > 1e-9) {
        const d = Math.sqrt(d2);

        pos.x = nx + (dx / d) * RADIUS;
        pos.z = nz + (dz / d) * RADIUS;
      } else {
        const l = pos.x - b.x0;
        const r = b.x1 - pos.x;
        const t = pos.z - b.z0;
        const bt = b.z1 - pos.z;

        const m = Math.min(l, r, t, bt);

        if (m === l) pos.x = b.x0 - RADIUS;
        else if (m === r) pos.x = b.x1 + RADIUS;
        else if (m === t) pos.z = b.z0 - RADIUS;
        else pos.z = b.z1 + RADIUS;
      }
    }
  }
}

export const stairsH = (ypx) => {
  const i = Math.max(
    0,
    Math.min(
      STAIRS.steps - 1,
      Math.floor(
        (ypx - STAIRS.y0) /
        ((STAIRS.y1 - STAIRS.y0) / STAIRS.steps)
      )
    )
  );

  return -STAIRS.rise * (i + 1);
};
