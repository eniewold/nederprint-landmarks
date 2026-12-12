// Gedeelde bouwstenen voor de westzijde van het Rokin tussen Duifjessteeg en Spui.
// Alle afstanden in meters. Plaats naast elkaar gelegen huizen op dezelfde RD-grid.
import { Manifold, box, circle, downFaces, hull, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const BASE = -0.5;
const front = (x, z, depth) => [x, depth, z];

export async function buildRokin(site, surface, detail) {
  const { vertices, triangles } = surface;
  const roofAndWalls = Manifold.ofMesh({
    numProp: 3,
    vertProperties: Float32Array.from(vertices.flat()),
    triVerts: Uint32Array.from(triangles.flat()),
  });
  const additions = [roofAndWalls];
  const openings = [];

  // Buitenrand en binnenrand van de latei liggen op een 52° afschuining.
  function window(x, width, lo, hi, rise = 0, depth = 0.46, at = front) {
    const radius = width / 2;
    const outline = rise ? [[x - radius, lo], [x + radius, lo], ...Array.from({ length: 9 }, (_, i) => {
      const t = i * Math.PI / 8;
      return [x + radius * Math.cos(t), hi - rise + rise * Math.sin(t)];
    })] : rect(x - radius, lo, x + radius, hi);
    const edge = (d) => outline.map(([s, z]) => at(s, z === lo ? lo : Math.max(lo, z - d * 1.32), d));
    openings.push(hull([...edge(-1.22), ...edge(depth)]));
  }

  function band(left, right, bottom, top, depth, at = front) {
    const seat = 0.53;
    const ramp = (seat + depth) * 1.32;
    const start = Math.min(bottom, top - ramp - 0.12);
    additions.push(hull([
      ...rect(left, start, right, top).map(([s, z]) => at(s, z, seat)),
      ...rect(left, start + ramp, right, top).map(([s, z]) => at(s, z, -depth)),
    ]));
  }

  function row(left, right, count, lo, hi, { fill = 0.64, arch = 0, trim = false, depth = 0.46 } = {}) {
    const spacing = (right - left) / count;
    const width = fill * spacing;
    for (let i = 0; i < count; i++) {
      const x = left + (i + 0.5) * spacing;
      const r = width / 2;
      if (trim) {
        band(x - r - 0.14, x + r + 0.14, lo - 0.38, hi + 0.29, 0.24);
        band(x - r - 0.24, x + r + 0.24, hi - 0.06, hi + 0.48, 0.36);
      }
      window(x, width, lo, hi, arch, depth);
    }
  }

  function seam(left, frontY, bottom, right, backY, top) {
    additions.push(box(left, frontY, bottom, right, backY, top));
  }

  function infill(left, right, depth, top) {
    additions.push(box(left, 0.24, BASE, right, depth, top));
  }

  function facade(left, right, eave, doorHeight, courses, count, { arch = 0, trim = false, shop = count,
    shopArch = 0, piers = false, cornice = 0.44, inset = 0.15 } = {}) {
    // De deurnissen op maaiveld zijn in de BAG ook boven de pui doorgetrokken.
    // Herstel de gevel over de uitsparingen en snij daarin de echte openingen.
    additions.push(box(left + 0.05, -0.04, BASE, right - 0.05, 0.58, eave));
    row(left + inset, right - inset, shop, 0.25, doorHeight - 0.23, { fill: 0.77, arch: shopArch, depth: 0.83 });
    band(left + 0.07, right - 0.07, doorHeight - 0.3, doorHeight + 0.32, 0.39);
    for (const [lo, hi] of courses) row(left + inset, right - inset, count, lo, hi, { arch, trim });
    if (piers) {
      for (let j = 0; j <= count; j++) {
        const x = left + 0.32 + j * (right - left - 0.64) / count;
        band(x - 0.14, x + 0.14, doorHeight - 0.34, eave - 0.15, 0.29);
        band(x - 0.20, x + 0.20, eave - 1.01, eave - 0.36, 0.38);
      }
    }
    band(left + 0.08, right - 0.08, eave - 0.93, eave + 0.14, cornice);
  }

  // Frontons, tuitgevels en dakkapellen worden vanuit de goot ondersteund.
  function gable(x, width, foot, peak, { flat = 0.08, depth = 0.54, round = false, setback = 0, panes = 0 } = {}) {
    const r = width / 2;
    const cap = round ? Array.from({ length: 13 }, (_, j) => {
      const t = Math.PI * j / 12;
      return [x + r * Math.cos(t), foot + (peak - foot) * Math.sin(t)];
    }) : [[x + r * flat, peak], [x - r * flat, peak]];
    const outline = [[x - r, foot - 0.81], [x + r, foot - 0.81], [x + r, foot], ...cap, [x - r, foot]];
    additions.push(hull([...outline.map(([s, z]) => [s, setback - 0.031, z]),
      ...outline.map(([s, z]) => [s, setback + depth, z])]));
    if (panes) {
      const span = width * Math.max(flat, 0.39);
      for (let i = 0; i < panes; i++) {
        const center = x + ((i + 0.5) / panes - 0.5) * span;
        window(center, span * 0.68 / panes, foot + 0.08, peak - 0.45, 0.23, 0.4,
          (s, z, d) => [s, d + setback, z]);
      }
    }
  }

  function tower(x, y, radius, body, roof, top, clearFrom) {
    // De veelhoekige bekroning vervangt de grove lasertriangulatie ter plekke.
    const sides = 8;
    const margin = radius + 0.53;
    additions[0] = additions[0].subtract(box(x - margin, y - margin, clearFrom,
      x + margin, y + margin, top + 1));
    const points = (r) => circle([x, y], r, sides, Math.PI / sides);
    additions.push(hull([
      ...ring3(points(0.35), body - 1.7),
      ...ring3(points(radius), body),
      ...ring3(points(radius), roof),
      ...ring3(points(radius * 0.8), roof + (top - roof) * 0.45),
      ...ring3(points(0.23), top),
    ]));
    for (let i = 0; i < sides; i++) {
      const a = i * Math.PI * 2 / sides;
      const at = (s, z, d) => [x + Math.cos(a) * (radius - d) - Math.sin(a) * s,
        y + Math.sin(a) * (radius - d) + Math.cos(a) * s, z];
      window(0, radius * 0.43, Math.max(body + 0.42, roof - 2.98), roof - 0.35, 0.22, 0.31, at);
    }
  }

  // Ramen in de zichtbare zijmuren liggen in het plaatselijke stelsel van de steeg.
  function side(a, b, count, courses) {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / length, uy = (b[1] - a[1]) / length;
    const at = (s, z, d) => [a[0] + ux * s - uy * d, a[1] + uy * s + ux * d, z];
    for (const [lo, hi] of courses) {
      for (let j = 0; j < count; j++) {
        window((j + 0.5) * length / count, Math.min(1.46, length / count * 0.54), lo, hi, 0.25, 0.46, at);
      }
    }
  }

  detail({ facade, gable, window, band, row, tower, side, infill, seam });
  const assembled = union(additions).subtract(union(openings)).trimByPlane([0, 0, 1], BASE);
  // Vereenvoudig vrijwel collineaire snijranden vóór de omzetting naar Float32.
  const solid = site.simplifyM ? assembled.simplify(site.simplifyM) : assembled;
  const parts = solid.decompose();
  const overhangs = downFaces(solid, BASE);
  if (solid.status() !== "NoError" || parts.length !== 1 || solid.volume() <= 0 || overhangs.some((f) => f.area > 0.001)) {
    throw new Error(JSON.stringify({ slug: site.slug, status: solid.status(), parts: parts.map((p) => p.volume()), overhangs }));
  }
  await writeLandmark({
    slug: site.slug,
    title: site.name,
    nodes: [["building:" + site.label, solid]],
    base: BASE,
    catalog: {
      name: site.name, origin: site.origin, xAxis: site.axis,
      groundHeight: site.groundHeight, groundSamplePoints: site.samples,
      replacesBuildings: ["NL.IMBAG.Pand." + site.bag],
      description: site.description,
      realWorld: { groundNapM: site.nap, highestPointM: +solid.boundingBox().max[2].toFixed(2) },
      sources: [
        "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand." + site.bag,
        "https://service.pdok.nl/lv/bag/wfs/v2_0",
        "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
        "https://service.pdok.nl/rws/ahn/wcs/v1_0",
        site.reference,
      ],
    },
  });
}
