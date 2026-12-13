// Gevelassen in lokale meters. De lijn loopt van links naar rechts gezien
// vanaf de straat. Positieve diepte loopt vanaf die lijn het pand in.
import { box, dome, hull, prism, rect, ring3, union } from "./efteling-kit.mjs";

export const slab = (x, y, w, d, h) => ring3(rect(x - w / 2, y - d / 2, x + w / 2, y + d / 2), h);

export function building(ring, angle, base = -0.55) {
  const parts = [],
    voids = [];
  const boundary = prism(ring, base, 90);
  const add = (...items) => parts.push(...items);
  const cut = (...items) => voids.push(...items);
  const inside = (item) => add(item.intersect(boundary));
  const body = (h) => add(prism(ring, base, h));
  const wing = (x0, y0, x1, y1, h) => inside(box(x0, y0, base, x1, y1, h));
  const block = (x, y, w, d, z, h) => add(box(x - w / 2, y - d / 2, z, x + w / 2, y + d / 2, h));
  const cap = (x, y, profile, n = 16) => add(dome([x, y], profile, n));

  // Vier dakvlakken van een schilddak. Bij gelijke voet- en noklengte
  // wordt dit een zadeldak. Snij de buitenzijde op de perceelsgrens af.
  function roof(x0, y0, x1, y1, eave, ridge, a, b) {
    const plan = rect(x0, y0, x1, y1);
    inside(hull([...ring3(plan, base), ...ring3(plan, eave), [...a, ridge], [...b, ridge]]));
  }

  function wall(x, y, u, v) {
    const w = Math.hypot(u - x, v - y);
    const a = (u - x) / w,
      b = (v - y) / w;
    const at = (s, d, h) => [x + a * s - b * d, y + b * s + a * d, h];
    // Kraag met afgeschuinde onderzijde, ook voor pilasters en erkers.
    function band(l, r, low, top, lip = 0.36, seat = 0.87) {
      const z = Math.min(low, top - 1.32 * lip - 0.16);
      add(
        hull(
          [
            [seat, Math.max(base + 0.03, z - seat * 1.32)],
            [seat, top],
            [-lip, z + lip * 1.32],
            [-lip, top],
          ].flatMap(([d, h]) => [at(l, d, h), at(r, d, h)]),
        ),
      );
    }
    function course(h, lip = 0.36, l = 0.1, r = w - 0.1) {
      band(l, r, h - 1.02, h, lip);
    }
    // Afgeschuinde dagkant. De booglijn aan de binnenzijde ligt lager
    // zodat iedere volgende printlaag door de vorige wordt gedragen.
    function bay(s, width, low, top, rise = 0, depth = 0.54, out = 1.35) {
      const arc = rise
        ? Array.from({ length: 13 }, (_, i) => {
            const t = (i * Math.PI) / 12;
            return [s + (width / 2) * Math.cos(t), top - rise + rise * Math.sin(t)];
          })
        : [
            [s - width / 2, top],
            [s + width / 2, top],
          ];
      cut(
        hull(
          [-out, depth].flatMap((d) => [
            at(s - width / 2, d, low),
            at(s + width / 2, d, low),
            ...arc.map(([p, h]) => at(p, d, Math.max(low, h - 1.31 * d))),
          ]),
        ),
      );
    }
    function row(n, levels, { l = 0, r = w, pier = 1.08, sill = 0, pilaster = 0, door = -1 } = {}) {
      const pitch = (r - l) / n;
      for (let k = 0; k < n; k++) {
        const s = l + (k + 0.5) * pitch;
        for (const [j, [lo, h, rise = 0, width = pitch - pier, depth = 0.54]] of levels.entries()) {
          const entry = !j && door === k;
          bay(s, width, entry ? 0.08 : lo, h, rise, entry ? 0.94 : depth);
          if (sill && !entry && lo > 1.3) course(lo, sill, s - width / 2 - 0.16, s + width / 2 + 0.16);
        }
        if (k && pilaster) {
          const c = l + pitch * k;
          band(c - 0.49, c + 0.49, 1.56, levels.at(-1)[1] + 0.45, pilaster);
        }
      }
    }
    // Dwarsprofiel tussen twee diepten, voor frontons en dakvensters.
    function panel(coords, near, far) {
      add(hull([near, far].flatMap((d) => coords.map(([s, h]) => at(s, d, h)))));
    }
    function pediment(c, width, z, h, d = 1.78) {
      const l = c - width / 2,
        r = c + width / 2;
      panel(
        [
          [l, z - 1.34],
          [r, z - 1.34],
          [r, z],
          [c, h],
          [l, z],
        ],
        0.09,
        d,
      );
      course(z, 0.48, l - 0.14, r + 0.14);
      // Terugliggend timpaan met een omlijsting.
      if (width > 4 && h - z > 1.5) {
        const half = width * 0.32;
        cut(
          hull(
            [-0.16, 0.44].flatMap((t) => [
              at(c - half + 1.6 * t, t, z + 0.27),
              at(c + half - 1.6 * t, t, z + 0.27),
              at(c, t, h - 0.67 - t * 1.65),
            ]),
          ),
        );
      }
    }
    return { w, at, band, course, bay, row, panel, pediment };
  }

  // Open lantaarn met twee kruisende spitsbogen.
  function lantern(x, y, r, z, h) {
    const profile = [
      [-r, z],
      [r, z],
      [r, h - r * 1.58],
      [r * 0.71, h - r * 0.91],
      [0, h],
      [-r * 0.71, h - r * 0.91],
      [-r, h - r * 1.58],
    ];
    const tunnel = hull([-r * 4, r * 4].flatMap((d) => profile.map(([u, t]) => [u, d, t])));
    for (const a of [0, 90]) cut(tunnel.rotate([0, 0, a]).translate([x, y, 0]));
  }

  function finish(genus = 0) {
    const solid = union(parts).subtract(union(voids)).simplify(0.001).rotate([0, 0, angle]);
    if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== genus) {
      throw Error(
        "Controleer aansluitingen en doorzichten. " +
          solid.status() +
          ", genus " +
          solid.genus() +
          ", volumes " +
          solid.decompose().map((p) => p.volume().toFixed(3)),
      );
    }
    return solid;
  }
  return { body, wing, block, roof, cap, inside, wall, lantern, add, cut, finish };
}
