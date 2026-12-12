// Grachten van Amsterdam. Alle afstanden zijn meters, XY volgt de RD-assen.
// Het pandbestand bevat de bewerkte LoD 2.2-vlakken en de gevelmaten.
// De voorzijde loopt gezien vanaf het water van links naar rechts.
import { rokinBuilding } from "./rokin-zuid.mjs";
import { hull, Manifold } from "./efteling-kit.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";

// Bouw de top uit overlappende prisma's of twee schuine schouders.
// Het onderstuk valt binnen de gemeten gevel en vormt de ondersteuning.
function facadeTop(wall, top) {
  const { center, width, eave, peak, form, depth } = top;
  const h = peak - eave;
  const pieces = [];
  function panel(w0, w1, z0, z1) {
    pieces.push(hull([depth, depth + 1.16].flatMap((inset) =>
      [-1, 1].flatMap((sign) => [
        wall.at(center + sign * w0 / 2, z0, inset),
        wall.at(center + sign * w1 / 2, z1, inset),
      ]))));
  }
  panel(width, width, eave - 1.8, eave);
  if (form === "trap") {
    const n = Math.min(5, Math.max(2, Math.floor(h / 0.94)));
    for (let k = 0; k < n; k++) {
      const w = width - (width - 1.32) * k / (n - 1);
      panel(w, w, eave + h * k / n - 0.15, eave + h * (k + 1) / n);
    }
  } else {
    const neck = form === "hals" ? Math.max(1.63, width * 0.46) : 1.14;
    const shoulder = form === "hals" ? 0.44 : 0.82;
    panel(width, neck, eave - 0.12, eave + h * shoulder);
    panel(neck, neck, eave + h * shoulder - 0.15, peak);
  }
  return pieces;
}

// Soms bevat het gemeten grondvlak ook de stoep. Laat die op heuphoogte
// eindigen en plaats de bovenverdiepingen weer in het vlak van de gevel.
function recessStep(survey, facade, height) {
  const block = hull([-0.08, facade.width + 0.08].flatMap((s) =>
    [-2.4, -0.02].flatMap((depth) => [height, 160].map((z) => facade.at(s, z, depth)))));
  const parts = survey.parts.map(({ vertices, faces }) => {
    const source = new Manifold({
      numProp: 3,
      vertProperties: Float32Array.from(vertices.flat()),
      triVerts: Uint32Array.from(faces.flat()),
    });
    const result = source.subtract(block).simplify(0.001).getMesh();
    const triples = (arr) => Array.from({ length: arr.length / 3 }, (_, i) =>
      Array.from(arr.subarray(i * 3, i * 3 + 3)));
    return { vertices: triples(result.vertProperties), faces: triples(result.triVerts) };
  });
  return { ...survey, parts };
}

export async function canalBuilding(survey, facades, metadata) {
  const { slug, name, description, references } = metadata;
  // De ring bevat ook meetlijnen langs afzonderlijke gevels. De massieve
  // voet wordt uitsluitend uit de gegeorefereerde driehoeken opgebouwd.
  const ring = facades.flatMap(({ line }) => line);
  let local = { ...survey, ring };
  const top = facades[0].top;
  let building = rokinBuilding(local);
  if (facades[0].step) {
    local = recessStep(local, building.wall(0, 1), facades[0].step);
    building = rokinBuilding(local);
  }
  if (top) {
    const caps = facadeTop(building.wall(0, 1), top);
    building = rokinBuilding(closeRoofContacts(local, caps));
  }
  facades.forEach((face, i) => {
    const side = building.wall(i * 2, i * 2 + 1);
    const { bays, storeys, entrance, margin, depth, crown, arch, sill, ledge } = face;
    const pitch = (side.width - 2 * margin) / bays;
    for (let row = 0; row < storeys.length; row++) {
      const [bottom, head, ratio] = storeys[row];
      for (let col = 0; col < bays; col++) {
        const s = margin + (col + 0.5) * pitch;
        const door = row === 0 && col === entrance;
        const span = Math.min(pitch - 0.56, pitch * ratio);
        side.opening(s, span, door ? 0.12 : bottom, head, depth, row === 0 ? arch : 0);
        if (sill && !door && bottom > 1.35) {
          const half = Math.min((pitch - 0.38) / 2, span / 2 + 0.14);
          side.band(s - half, s + half, bottom - 0.38, bottom - 0.08, 0.16);
        }
      }
    }
    if (ledge) side.band(margin, side.width - margin, ledge - 0.39, ledge, 0.23);
    if (crown) side.band(margin, side.width - margin, crown - 0.57, crown, 0.32);
    if (face.top) {
      const { center, eave, peak, depth: inset } = face.top;
      side.opening(center, 1.03, eave + 0.13, Math.min(peak - 0.39, eave + 1.91), inset + 0.33);
    }
  });
  await building.save(slug, name, description, references);
}
