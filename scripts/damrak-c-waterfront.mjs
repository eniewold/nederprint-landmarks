// Hulpfuncties voor de gevels aan de oostzijde van het Damrak.
// In de lokale assen loopt +X langs de rooilijn naar het zuiden en +Y het pand in.
import { Manifold, downFaces, prism, box, hull, rect, union, writeLandmark } from "./efteling-kit.mjs";

const BASE = -0.5;
const SLOPE = 1.34;

export async function makeDamrak({
  slug, name, bag, origin, axis, streetSamples, groundNap, description, shell, buildFacade,
  expectedGenus = 0,
  imageSources,
}) {
  const { vertices, triangles } = shell();
  const body = Manifold.ofMesh({
    numProp: 3,
    vertProperties: Float32Array.from(vertices.flat()),
    triVerts: Uint32Array.from(triangles.flat()),
  });
  const relief = [];
  const cuts = [];
  const corrections = [];

  // Een opstand is een lijnsegment met positieve diepte aan de binnenkant.
  function wall([x0, y0], [x1, y1]) {
    const length = Math.hypot(x1 - x0, y1 - y0);
    const dx = (x1 - x0) / length;
    const dy = (y1 - y0) / length;
    const at = (s, z, d) => [x0 + dx * s - dy * d, y0 + dy * s + dx * d, z];

    function panel(left, right, low, high, projection, seat = 0.44) {
      const ramp = SLOPE * (projection + seat);
      const bottom = Math.max(BASE, Math.min(low, high - ramp - 0.12));
      const outside = low <= BASE ? BASE : bottom + ramp;
      relief.push(hull([
        ...rect(left, bottom, right, high).map(([s, z]) => at(s, z, seat)),
        ...rect(left, outside, right, high).map(([s, z]) => at(s, z, -projection)),
      ]));
    }

    function opening(s, width, low, high, depth = 0.43, rise = 0) {
      const half = width / 2;
      const outline = rise ? [[s - half, low], [s + half, low], ...Array.from({ length: 11 }, (_, i) => {
        const angle = Math.PI * i / 10;
        return [s + half * Math.cos(angle), high - rise + rise * Math.sin(angle)];
      })] : rect(s - half, low, s + half, high);
      const cut = (d) => outline.map(([x, z]) => at(x, z === low ? low : Math.max(low, z - d * SLOPE), d));
      cuts.push(hull([...cut(-1.45), ...cut(depth)]));
    }

    function gable(s, width, bottom, height, style) {
      const profile = {
        neck: [[0, 0.19], [0.19, 0.32], [0.27, 0.48], [0.27, 0.85], [0.5, 1]],
        bell: [[0, 0.04], [0.13, 0.17], [0.22, 0.58], [0.31, 0.81], [0.35, 0.92], [0.5, 1]],
        step: [[0, 0.14], [0.12, 0.14], [0.12, 0.32], [0.24, 0.32], [0.24, 0.54],
          [0.35, 0.54], [0.35, 0.77], [0.42, 0.77], [0.42, 0.88], [0.5, 1]],
        arch: [[0, 0.12], [0.14, 0.19], [0.21, 0.49], [0.30, 0.72], [0.40, 0.80], [0.50, 1]],
        triangle: [[0, 0], [0.5, 1]],
        parapet: [[0, 0.40], [0.16, 0.40], [0.16, 0.73], [0.34, 0.73], [0.34, 0.96], [0.5, 1]],
      }[style];
      const contour = [...profile, ...profile.slice(0, -1).reverse().map(([x, z]) => [1 - x, z])];
      const shape = [
        [s - width / 2, BASE],
        ...contour.map(([x, z]) => [s + width * (x - 0.5), bottom + z * height]),
        [s + width / 2, BASE],
      ];
      relief.push(prism(shape, -0.89, 0.14)
        .rotate([90, 0, Math.atan2(dy, dx) * 180 / Math.PI])
        .translate([x0, y0, 0]));
      if (height > 2.45) {
        const atticWidth = Math.min(1.34, 0.27 * width);
        opening(s, atticWidth, bottom + 0.27, bottom + height * 0.70, 0.39, style === "bell" ? 0.40 : 0);
        panel(s - atticWidth * 0.67, s + atticWidth * 0.67, bottom - 0.1, bottom + 0.29, 0.31);
      }
    }

    // Gevelvlak en winkelpui. De dagkanten en lekdorpels worden naar het
    // metselwerk teruggeschuind zodat zij op de kaart zonder steun printen.
    function facade(start, end, {
      bays, storeys, top, door, arch = 0, style = "classic",
      widthRatio = 0.60, customPlinth = false, skipStoreys = [], mullion = 0,
    }) {
      const span = end - start;
      const pitch = span / bays;
      const plinth = storeys[0];
      const modern = style === "glass" || style === "stone";
      const buttress = style === "stone" || style === "office";
      panel(start, end, BASE, top, 0.08, 0.82);
      panel(start, end, BASE, 0.47, 0.22);
      panel(start, end, plinth - 0.69, plinth + 0.09, modern ? 0.26 : 0.44);
      panel(start, end, top - 0.88, top + 0.12, modern ? 0.26 : 0.47);
      if (!modern) panel(start, end, top - 1.43, top - 0.54, 0.27);
      for (let j = 0; j < bays; j++) {
        const s = start + (j + 0.5) * pitch;
        const entrance = Array.isArray(door) ? door.includes(j) : j === door;
        const w = Math.min(pitch - 0.52, pitch * widthRatio);
        const portalWidth = Math.min(pitch - 0.37, pitch * (entrance ? 0.74 : 0.68));
        if (!customPlinth && entrance && !modern) {
          panel(s - portalWidth / 2 - 0.17, s + portalWidth / 2 + 0.17, BASE, plinth - 0.33, 0.32);
        }
        if (!customPlinth) opening(s, portalWidth, entrance ? 0.13 : 0.65, plinth - 0.69,
          entrance ? 0.62 : 0.42, entrance ? arch : 0);
        for (let floor = 0; floor < storeys.length; floor++) {
          if (skipStoreys.includes(floor)) continue;
          const low = storeys[floor] + 0.40;
          const high = (storeys[floor + 1] ?? top) - (modern ? 0.35 : 0.59);
          const rise = floor === 0 && arch > 0 ? Math.min(0.44, w * 0.30) : 0;
          if (mullion > 0) {
            for (const sign of [-1, 1]) opening(s + sign * (w + mullion) / 4, (w - mullion) / 2, low, high, 0.46);
          } else {
            opening(s, w, low, high, modern ? 0.36 : 0.43, rise);
          }
          if (!modern) {
            panel(s - w / 2 - 0.15, s + w / 2 + 0.15, low - 0.53, low + 0.01, 0.29);
            if (style === "ornate" || style === "office") {
              panel(s - w / 2 - 0.23, s + w / 2 + 0.23, high - 0.19, high + 0.38, 0.34);
            }
          }
        }
      }
      if (buttress || modern || style === "ornate") {
        for (let j = 0; j <= bays; j++) {
          const s = start + j * pitch;
          const half = Math.min(pitch * 0.09, buttress ? 0.26 : 0.15);
          panel(Math.max(start, s - half), Math.min(end, s + half), BASE, top - 0.18, buttress ? 0.41 : 0.26);
        }
      }
      if (modern) {
        for (const z of storeys.slice(1)) panel(start, end, z - 0.42, z + 0.22, 0.24);
      }
    }

    function windows(bays, floors, ratio = 0.54) {
      const pitch = length / bays;
      for (let j = 0; j < bays; j++) {
        for (const [low, high] of floors) opening((j + 0.5) * pitch, pitch * ratio, low, high, 0.48);
      }
    }
    return { panel, opening, gable, facade, windows };
  }

  function dormer(x, y, width, bottom, high, depth) {
    const low = Math.max(BASE, bottom - 3.6);
    const left = x - width / 2, right = x + width / 2;
    relief.push(hull([
      [left, y, low], [right, y, low], [left, y + depth, low], [right, y + depth, low],
      [left, y, high - 0.38], [right, y, high - 0.38], [x, y, high],
      [left, y + depth, high - 0.38], [right, y + depth, high - 0.38], [x, y + depth, high],
    ]));
    wall([0, y], [1, y]).opening(x, width * 0.57, bottom + 0.1, high - 0.37, 0.35);
  }

  const front = wall([0, 0], [1, 0]);
  // 'layers' zijn de hoogtes van de verdiepingsvloeren, van de eerste
  // rij boven het souterrain tot aan de lijst of voet van de geveltop.
  function canal(start, end, layers, {
    face = front, bays = 3, ratio = 0.62, baseBays = bays, cellar = "low",
    crown = "plain", arch = 0, skip = [], jambs = false, courses = false,
  } = {}) {
    const [floor] = layers, eaves = layers.at(-1);
    const pitch = (end - start) / bays;
    const middle = (start + end) / 2;
    face.panel(start, end, -0.5, eaves, 0.075, 1.22);
    face.panel(start, end, -0.5, 0.53, 0.18);
    if (cellar !== "custom") {
      const step = (end - start) / baseBays;
      for (let j = 0; j < baseBays; j++) {
        const x = start + step * (j + 0.5);
        const center = Math.abs(x - middle) < 0.01;
        const door = center && ["gate", "arch"].includes(cellar);
        const low = door ? 0.26 : cellar === "tall" ? 0.54 : 0.96;
        const width = Math.min(step - 0.41, step * (center ? 0.68 : 0.54));
        face.opening(x, width, low, floor - 0.22, door ? 0.65 : 0.43,
          cellar === "arch" ? width * 0.47 : 0);
      }
    }
    face.panel(start, end, floor - 0.77, floor + 0.07, 0.27);
    for (let k = 1; k < layers.length; k++) {
      const lo = layers[k - 1] + 0.34;
      const hi = layers[k] - (k === layers.length - 1 ? 0.52 : 0.38);
      for (let j = 0; j < bays; j++) {
        if (skip.includes(j)) continue;
        const x = start + (j + 0.5) * pitch;
        const w = Math.min(pitch - 0.45, pitch * (Array.isArray(ratio) ? ratio[j] : ratio));
        face.opening(x, w, lo, hi, 0.46, arch);
        face.panel(x - w / 2 - 0.09, x + w / 2 + 0.09, lo - 0.82, lo + 0.02, 0.22);
      }
      if (courses && k < layers.length - 1) {
        face.panel(start, end, layers[k] - 0.81, layers[k] + 0.14, 0.26);
      }
    }
    if (jambs) {
      for (let i = 0; i <= bays; i++) {
        const x = start + pitch * i;
        face.panel(Math.max(x - 0.17, start), Math.min(x + 0.17, end), floor - 0.92, eaves, 0.28);
      }
    }
    if (crown === "plain" || crown === "ornate") {
      face.panel(start, end, eaves - 0.84, eaves + 0.13, 0.38);
    }
    if (crown === "ornate") {
      face.panel(start, end, eaves - 0.44, eaves + 0.56, 0.51);
      for (let j = 0; j <= bays; j++) {
        const s = start + (end - start - 0.58) * j / bays;
        face.panel(s, s + 0.58, eaves - 1.13, eaves + 0.18, 0.47);
      }
    }
  }

  function street(p, q, bays, levels, top, door, style = "classic") {
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const face = wall(p, q);
    const pitch = (length - 0.24) / bays;
    face.facade(0.12, length - 0.12, { bays, storeys: levels, top, customPlinth: true, style });
    for (let j = 0; j < bays; j++) {
      const x = 0.12 + (j + 0.5) * pitch;
      const entry = j === door;
      face.opening(x, Math.min(pitch - 0.44, pitch * 0.69), entry ? 2.13 : 2.66,
        levels[0] - 0.32, entry ? 0.71 : 0.52, entry ? 0.48 : 0);
    }
    return face;
  }

  buildFacade({
    front, wall, dormer, canal, street,
    trim: (...bounds) => corrections.push(box(...bounds)),
    // Breng het voorste dakschild terug waar LoD2.2 de nokhoogte tot de
    // lijst doortrekt. Boven de lijn van goot naar nok valt de massa weg.
    roofSlope: (eaves, rise, run) => corrections.push(hull(
      [-1, 8].flatMap(x => [
        [x, -0.5, eaves - 0.5 * rise / run], [x, run, eaves + rise],
        [x, run, 26], [x, -0.5, 26],
      ]),
    )),
    chimney: (x, y, h, width = 1.04) => relief.push(box(x, y, BASE, x + width, y + width, h)),
  });
  const corrected = corrections.length ? body.subtract(union(corrections)) : body;
  const solid = union([corrected, ...relief]).subtract(union(cuts));
  const unsupported = downFaces(solid, BASE);
  if (unsupported.length) throw new Error(`${name}: overhang ${JSON.stringify(unsupported)}`);
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0 || solid.genus() !== expectedGenus) {
    throw new Error(`${name}: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
  }
  await writeLandmark({
    slug, title: name + ", Amsterdam", base: BASE, nodes: [[`building:${name}`, solid]],
    catalog: {
      name, origin, xAxis: axis, replacesBuildings: ["NL.IMBAG.Pand." + bag],
      groundSamplePoints: streetSamples.map(([x, y]) => [x, y]),
      groundHeight: Math.min(...streetSamples.map(([, , z]) => z)),
      description,
      realWorld: { groundNapM: groundNap, highestPointM: +solid.boundingBox().max[2].toFixed(2) },
      sources: [
        "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand." + bag,
        "https://docs.3dbag.nl/en/copyright/",
        "https://creativecommons.org/licenses/by/4.0/",
        "https://service.pdok.nl/lv/bag/wfs/v2_0",
        "https://service.pdok.nl/rws/ahn/wcs/v1_0",
        "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
        ...imageSources,
      ],
      attribution: "© 3DBAG by tudelft3d and 3DGI, CC BY 4.0. Bewerkt met aangepaste gevels en dakdetails.",
    },
  });
}
