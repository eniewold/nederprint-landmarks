// Gevelgereedschap voor de huizen langs het natte Rokin en de Oude Turfmarkt.
// De pandbestanden bevatten de gegeorefereerde, getrianguleerde LoD2.2-vlakken
// (© 3DBAG by tudelft3d and 3DGI, CC BY 4.0), met de voet op printpeil.
import { Manifold, hull, rect, ring3, circle, dome, union, writeLandmark } from "./efteling-kit.mjs";

const BASE = -0.55;

export function rokinBuilding(survey) {
  const { ring, parts, origin, groundHeight, groundSamplePoints, groundNapM, id } = survey;
  const bodies = parts.map(({ vertices, faces }) => new Manifold({
    numProp: 3,
    vertProperties: Float32Array.from(vertices.flat()),
    triVerts: Uint32Array.from(faces.flat()),
  }));
  const additions = [];
  const cuts = [];

  // Controleer of het draagvlak in de muur ligt. De kap kan terugwijken
  // en een vleugel kan inspringen ten opzichte van de vereenvoudigde rooilijn.
  function backing([x, y, z]) {
    return parts.some(({ vertices, faces }) => faces.some(([i, j, k]) => {
      const [a, b, c] = [vertices[i], vertices[j], vertices[k]];
      const ux = b[0] - a[0], uy = b[1] - a[1];
      const vx = c[0] - a[0], vy = c[1] - a[1];
      const area = ux * vy - uy * vx;
      if (area <= 0.000001) return false;
      const s = ((x - a[0]) * vy - (y - a[1]) * vx) / area;
      const t = (ux * (y - a[1]) - uy * (x - a[0])) / area;
      return s >= 0 && t >= 0 && s + t <= 1 &&
        z < a[2] + s * (b[2] - a[2]) + t * (c[2] - a[2]);
    }));
  }

  // Links en rechts zijn steeds gezien vanaf de straat. Positieve diepte
  // gaat het gebouw in. De BAG-buitenring loopt tegen de klok in.
  function wall(from, to, start = 0, end = 1, recess = () => 0) {
    const a = ring[from], b = ring[to];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const dx = (b[0] - a[0]) / length, dy = (b[1] - a[1]) / length;
    const width = length * (end - start);
    const at = (s, z, depth) => [
      a[0] + dx * (s + start * length) - dy * depth,
      a[1] + dy * (s + start * length) + dx * depth, z,
    ];

    function band(left, right, low, high, projection = 0.3) {
      const seat = 0.45 + Math.max(recess(left), recess(right));
      const rise = (seat + projection) * 1.35;
      const inner = Math.min(low, high - rise - 0.13);
      const steps = Math.ceil((right - left) / 0.25);
      for (let i = 0; i <= steps; i++) {
        const s = left + (right - left) * i / steps;
        if (!backing(at(s, inner + 0.13, seat))) return;
      }
      additions.push(hull([
        ...rect(left, inner, right, high).map(([s, z]) => at(s, z, seat)),
        ...rect(left, inner + rise, right, high).map(([s, z]) => at(s, z, -projection)),
      ]));
    }

    function opening(s, w, low, high, depth = 0.42, arch = 0) {
      const r = w / 2;
      const top = arch ? Array.from({ length: 11 }, (_, i) => {
        const angle = i * Math.PI / 10;
        return [s + r * Math.cos(angle), high - arch + arch * Math.sin(angle)];
      }) : [[s + r, high], [s - r, high]];
      const outline = [[s - r, low], [s + r, low], ...top];
      const inset = recess(s);
      cuts.push(hull([-1.1, depth + inset].flatMap((d) =>
        outline.map(([x, z]) => at(x, z === low ? low : Math.max(low, z - (d - inset) * 1.3), d)))));
    }

    // De onderbouw van een dakkapel of topgevel ligt in de straatmuur.
    function gable(s, w, low, high, kind = "tuit", setback = 0.08) {
      const r = w / 2;
      const h = high - low;
      const neck = kind === "hals" ? 0.49 : 0.20;
      const panel = (pts) => additions.push(hull([setback, setback + 1.9].flatMap((d) =>
        pts.map(([x, z]) => at(s + x, z, d)))));
      const shoulder = low + h * (kind === "hals" ? 0.3 : 0.84);
      panel([[-r, low - 2.45], [r, low - 2.45], [r, low], [-r, low],
        [-r * neck, shoulder], [r * neck, shoulder]]);
      panel([[-r * neck, shoulder - 0.30], [r * neck, shoulder - 0.30],
        [-r * neck, high - 0.23], [r * neck, high - 0.23], [0, high]]);
      opening(s, Math.min(1.05, w * 0.29), low + 0.18, low + h * 0.66, setback + 0.36);
    }

    function bays(count, levels, fraction = 0.61, arch = 0) {
      const spacing = width / count;
      for (let i = 0; i < count; i++) {
        const s = spacing * (i + 0.5);
        for (const [lo, hi] of levels) {
          opening(s, spacing * fraction, lo, hi, 0.46, arch);
          band(s - spacing * 0.39, s + spacing * 0.39, lo - 0.48, lo, 0.17);
        }
      }
    }

    function shop(count, floor, entry, arch = 0) {
      const spacing = width / count;
      for (let i = 0; i < count; i++) {
        opening((i + 0.5) * spacing, spacing * 0.71, i === entry ? 0.10 : 0.57,
          floor - 0.62, i === entry ? 0.73 : 0.46, arch);
      }
      band(0.06, width - 0.06, floor - 0.76, floor, 0.37);
    }

    function cornice(z, depth = 0.4) {
      band(0.04, width - 0.04, z - 0.68, z, depth);
    }

    function pilasters(count, lo, hi, breadth = 0.40) {
      for (let i = 0; i <= count; i++) {
        const s = breadth * 0.6 + i * (width - breadth * 1.2) / count;
        band(s - breadth / 2, s + breadth / 2, lo, hi, 0.27);
        band(s - breadth * 0.59, s + breadth * 0.59, hi - 0.81, hi, 0.42);
      }
    }

    return { at, width, opening, band, bays, shop, cornice, gable, pilasters };
  }

  function turret(east, north, radius, bottom, eave, peak, sides) {
    const center = [east - origin[0], north - origin[1]];
    const ring = circle(center, radius, sides);
    additions.push(hull([...ring3(circle(center, 0.28, sides), bottom - 2.45), ...ring3(ring, bottom), ...ring3(ring, eave),
      ...ring3(circle(center, 0.23, sides), peak)]));
  }

  function skylight(east, north, radius, bottom, spring, rise) {
    const profile = Array.from({ length: 10 }, (_, i) => {
      const t = i * Math.PI / 18;
      return [Math.max(0.18, radius * Math.cos(t)), spring + rise * Math.sin(t)];
    });
    additions.push(dome([east - origin[0], north - origin[1]], [[radius, bottom], ...profile], 40));
  }

  // Afgeronde luifel boven de kade. De smalle steun loopt schuin uit
  // naar de rand en sluit aan op de lange kap van de kiosk.
  function canopy(points, column) {
    const local = ([x, y]) => [x - origin[0], y - origin[1]];
    const [x, y] = local(column);
    const post = rect(x - 0.48, y - 0.49, x + 0.48, y + 0.49);
    const top = points.map(local);
    additions.push(hull([...ring3(post, BASE), ...ring3(post, 2.64)]));
    const spine = [...post, ...rect(-0.49, -1.38, 0.7, 1.21)];
    additions.push(hull([...ring3(spine, BASE), ...ring3(spine, 0.18)]));
    additions.push(hull([
      ...ring3(post, 0.07),
      ...ring3(rect(-0.49, -1.38, 0.7, 1.21), 0.07),
      ...ring3(top, 2.91), ...ring3(top, 3.14),
    ]));
  }

  async function save(slug, name, description, references) {
    if (survey.facadeCuts) cuts.push(...survey.facadeCuts(union(bodies)));
    const solid = union([...bodies, ...additions]).subtract(union(cuts)).simplify(0.001);
    const pieces = solid.decompose();
    if (solid.status() !== "NoError" || pieces.length !== parts.length || pieces.some((piece) => piece.volume() <= 0)) {
      throw new Error(`${name}: ${solid.status()}, volumes ${pieces.map((p) => p.volume().toFixed(3))}`);
    }
    await writeLandmark({
      slug, title: name, base: BASE,
      nodes: pieces.map((piece, i) => [i ? "building:Achtervleugel" : "building:Hoofdgebouw", piece]),
      catalog: {
        ...(survey.showcase && { showcase: survey.showcase }),
        name, origin, xAxis: [1, 0], groundHeight, groundSamplePoints,
        replacesBuildings: (survey.replacementIds ?? [id]).map((bagId) => "NL.IMBAG.Pand." + bagId), description,
        realWorld: { groundNapM, highestPointM: +solid.boundingBox().max[2].toFixed(2) },
        sources: [
          ...references,
          "https://service.pdok.nl/lv/bag/wfs/v2_0",
          "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
          "https://service.pdok.nl/rws/ahn/wcs/v1_0",
          survey.sourceUrl ?? ("https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand." + id),
        ],
        attribution: survey.attribution ?? "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).",
      },
    });
  }

  return { wall, canopy, skylight, turret, save };
}
