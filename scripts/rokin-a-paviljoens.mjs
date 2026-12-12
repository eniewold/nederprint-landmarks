// De twee lifthuizen van station Rokin en de toegang tot de parkeergarage.
// Lokaal wijst -Y naar de deur. Alle maten zijn in meters.
import { box, dome, downFaces, hull, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";
const base = -0.5;

// Blinde glazen panelen met een afgeschuinde bovendorpel.
function panel(left, right, low, high, distance, depth, angle = 0) {
  return hull([
    ...rect(left, low, right, high + 0.96).map(([x, z]) => [x, -distance - 0.8, z]),
    ...rect(left, low, right, high - depth * 1.2).map(([x, z]) => [x, -distance + depth, z]),
  ]).rotate([0, 0, angle]);
}

export function lift(west, top, columnHeight) {
  // De glaswand aan de zijde van de roltrappen helt naar binnen.
  const sides = (extra) => rect(-1.28 + Math.min(0, extra * west), -1.60, 1.28 + Math.max(0, extra * west), 1.60);
  const housing = hull([...ring3(sides(0.54), base), ...ring3(sides(0), top - 0.15)]);
  const roof = hull([
    ...ring3(rect(-1.22, -1.51, 1.22, 1.51), top - 0.55),
    ...ring3(rect(-1.34, -1.67, 1.34, 1.67), top - 0.24),
    ...ring3(rect(-1.34, -1.67, 1.34, 1.67), top - 0.09),
    [0, 0, top],
  ]);
  const cuts = [
    panel(-0.74, 0.74, 0.03, 2.58, 1.6, 0.35),
    panel(-0.99, 0.99, 2.88, 3.73, 1.6, 0.20),
    panel(-0.98, 0.98, 1.24, 3.72, 1.6, 0.20, 180),
  ];
  for (const dir of [-1, 1]) {
    for (const [left, right] of [[-1.29, -0.15], [0.15, 1.29]]) {
      cuts.push(panel(left, right, 0.44, 3.71, 1.28, 0.22, dir * 90));
    }
  }

  // Lage ombouw en de ronde zuil die net boven het liftdak uitkomt.
  const plinth = box(-1.13, 1.28, base, 1.13, 3.69, 0.87);
  const column = dome([0, 2.69], [
    [0.56, base], [0.56, columnHeight - 0.78],
    [0.64, columnHeight - 0.65], [0.64, columnHeight - 0.51],
    [0.54, columnHeight - 0.51], [0.54, columnHeight - 0.31],
    [0.63, columnHeight - 0.17], [0.63, columnHeight],
  ], 28);
  return union([housing.subtract(union(cuts)), roof, plinth, column]);
}

export function garage() {
  // De lange glasgevels hebben tien vakken. Vier vakken vormen de schuifpui.
  const cuts = [];
  for (const angle of [0, 180]) {
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 1.65;
      const entrance = angle === 0 ? i >= 5 && i <= 8 : i >= 1 && i <= 4;
      cuts.push(panel(x - 0.69, x + 0.69, entrance ? 0.05 : 0.46, 2.78, 1.69, entrance ? 0.62 : 0.29, angle));
      cuts.push(panel(x - 0.69, x + 0.69, 3.02, 3.58, 1.69, 0.16, angle));
    }
    cuts.push(panel(-1.31, 1.31, 0.49, 3.58, 8.25, 0.33, angle + 90));
  }
  const walls = box(-8.25, -1.69, base, 8.25, 1.69, 3.83).subtract(union(cuts));
  const frame = [];
  for (let i = -5; i <= 5; i++) {
    const x = i * 1.62;
    frame.push(box(x - 0.13, -1.69, 3.68, x + 0.13, 1.69, 3.99));
  }
  for (const y of [-1.56, 1.56]) frame.push(box(-8.25, y - 0.13, 3.68, 8.25, y + 0.13, 3.99));
  for (const dir of [-1, 1]) frame.push(box(dir > 0 ? 1.53 : -8.25, -0.12, 3.68, dir > 0 ? 8.25 : -1.53, 0.12, 3.99));
  return union([walls, ...frame]);
}

export async function publish({ slug, catalog, solid }) {
  if (solid.decompose().length !== 1 || solid.genus() !== 0 || downFaces(solid, base).length) {
    throw new Error("Controleer het printvolume en de uitkragingen van " + slug);
  }
  await writeLandmark({
    slug, catalog, base, title: catalog.name + ", Amsterdam",
    nodes: [["building:" + catalog.name, solid]],
  });
}
