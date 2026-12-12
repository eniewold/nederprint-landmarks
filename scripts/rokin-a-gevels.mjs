// Rokin, westzijde tussen Kromelleboogsteeg en Duifjessteeg.
// In elk lokaal stelsel ligt het Rokin aan -Y. Alle maten zijn in meters.
import { Manifold, box, hull, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const BASE = -0.5;
const ORIGIN = [0, 0];
export const face = (a, b) => {
  const width = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / width;
  const dy = (b[1] - a[1]) / width;
  return (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z];
};
const front = face(ORIGIN, [1, 0]);

export function rokinHouse(width, geometry) {
  const body = Manifold.ofMesh({
    numProp: 3,
    vertProperties: Float32Array.from(geometry.vertices.flat()),
    triVerts: Uint32Array.from(geometry.triangles.flat()),
  });
  if (body.status() !== "NoError") throw new Error("Onjuist volume in de brongeometrie");
  const solids = [body];
  const cuts = [];

  // Wanden van een winkelpui en opgaande topgevels lopen door tot de voet.
  function wall(left, right, top, setback = -0.06, seat = 1.24) {
    solids.push(box(left, setback, BASE, right, seat, top));
  }

  // De onderzijde van ieder uitkragend profiel loopt schuin op.
  function band(left, right, top, projection = 0.30, thickness = 0.24, at = front) {
    const inside = 0.67;
    const bottom = top - thickness;
    solids.push(hull([
      ...rect(left, bottom - (projection + inside) * 1.32, right, top).map(([x, z]) => at(x, z, inside)),
      ...rect(left, bottom, right, top).map(([x, z]) => at(x, z, -projection)),
    ]));
  }

  function pier(x, w, low, high, depth = 0.26) {
    band(x - w / 2, x + w / 2, high, depth, high - low);
  }

  // Blinde nissen met een afgeschuinde bovendorpel, ook bij de toogvensters.
  function window(x, w, low, high, rise = 0, depth = 0.46, at = front) {
    const arc = Array.from({ length: 11 }, (_, i) => {
      const t = i * Math.PI / 10;
      return [x + w / 2 * Math.cos(t), high - rise + rise * Math.sin(t)];
    });
    const rim = rise ? [[x - w / 2, low], [x + w / 2, low], ...arc] : rect(x - w / 2, low, x + w / 2, high);
    cuts.push(hull([
      ...rim.map(([s, z]) => at(s, z === low ? low : z + 1.32, -1)),
      ...rim.map(([s, z]) => at(s, z === low ? low : z - 1.32 * depth, depth)),
    ]));
  }

  function row(left, right, count, low, high, fill = 0.65, rise = 0, at = front) {
    const spacing = (right - left) / count;
    for (let i = 0; i < count; i++) {
      window(left + (i + 0.5) * spacing, spacing * fill, low, high, rise, 0.43, at);
    }
  }

  function arcade(left, right, bays, low, high, fill, rise = 0) {
    row(left, right, bays, low, high, fill, rise);
    band(left + 0.10, right - 0.10, low + 0.02, 0.25, 0.17);
    band(left + 0.10, right - 0.10, high + 0.41, 0.26, 0.23);
  }

  function shop(openings, top) {
    for (const [x, w, sill, rise = 0] of openings) window(x, w, sill, top - 0.60, rise, 0.62);
    band(0.13, width - 0.13, top, 0.44, 0.39);
  }

  function cornice(left, right, height) {
    band(left, right, height - 0.47, 0.28, 0.21);
    band(left, right, height, 0.50, 0.25);
  }

  // De gevelbekroningen hebben een doorlopende kern, zonder zwevende dekstenen.
  function pediment(center, span, shoulders, ridge, neck, frontY = -0.11, backY = 1.04) {
    solids.push(hull([
      ...ring3(rect(center - span / 2, frontY, center + span / 2, backY), BASE),
      ...ring3(rect(center - span / 2, frontY, center + span / 2, backY), shoulders),
      ...ring3(rect(center - neck / 2, frontY, center + neck / 2, backY), ridge),
    ]));
  }

  function bell(center, span, shoulders, neck, spring, ridge) {
    pediment(center, span, shoulders, shoulders + (spring - shoulders) * 0.36, neck + 0.39);
    pediment(center, neck + 0.39, shoulders + 0.55, spring, neck);
    const cap = Array.from({ length: 13 }, (_, i) => {
      const t = i * Math.PI / 12;
      return [center + Math.cos(t) * neck / 2, spring + Math.sin(t) * (ridge - spring)];
    });
    solids.push(hull(cap.flatMap(([x, z]) => [[x, -0.12, z - 0.08], [x, 0.89, z - 0.08]])));
    band(center - neck * 0.54, center + neck * 0.54, spring + 0.06, 0.28, 0.16);
  }

  function dormer(x, w, eave, top, setback, reach) {
    const frontEdge = face([0, setback], [1, setback]);
    pediment(x, w, top - 0.72, top, 0.34, setback, reach);
    window(x, 0.57 * w, eave + 0.16, top - 0.64, 0, 0.32, frontEdge);
    band(x - w / 2, x + w / 2, top - 0.49, 0.16, 0.12, frontEdge);
  }

  async function write({ slug, name, origin, xAxis, groundHeight, groundSamplePoints, groundNapM, id, description, sources }) {
    const solid = union(solids).subtract(union(cuts));
    if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
      throw new Error(name + " is geen aaneengesloten printvolume");
    }
    const pand = "NL.IMBAG.Pand." + id;
    await writeLandmark({
      slug,
      title: name + ", Amsterdam",
      nodes: [["building:" + name, solid]],
      base: BASE,
      catalog: {
        name, origin, xAxis, groundHeight, groundSamplePoints,
        replacesBuildings: [pand],
        description,
        realWorld: { groundNapM, facadeWidthM: width, highestPointM: +solid.boundingBox().max[2].toFixed(2) },
        sources: [
          ...sources,
          "https://api.3dbag.nl/collections/pand/items/" + pand,
          "https://docs.3dbag.nl/en/copyright/",
          "https://creativecommons.org/licenses/by/4.0/",
          "https://service.pdok.nl/lv/bag/wfs/v2_0",
          "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
          "https://service.pdok.nl/rws/ahn/wcs/v1_0",
        ],
        attribution: "© 3DBAG by tudelft3d and 3DGI, CC BY 4.0, bewerkte geometrie",
      },
    });
  }

  return { wall, band, pier, window, row, arcade, shop, cornice, pediment, bell, dormer, write };
}
