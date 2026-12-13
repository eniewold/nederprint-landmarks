// Spuistraat 134, Amsterdam. Alle maten in meter, Z t.o.v. het bestaande straatpeil.
// Dakpeilen en breuklijnen bewerkt uit © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "spuistraat-134-amsterdam";
const base = -0.55;
// Behoud het plaatsingsstelsel en het peil van de eerdere grachtenpand-versie.
const placement = {
  origin: [121118.73, 487450.44],
  xAxis: [1, 0],
  groundHeight: 43.819,
  groundSamplePoints: [[-13.113, 5.865], [-16.135, -5.925], [-10.091, 17.655], [-14.13, 6.126]],
};
const groundNapM = 0.829;

// BAG 0363100012165429, RD min origin. Nummering vanaf de zuidwestelijke hoek.
const outline = [
  [-21.38, -36.141], [-20.051, -38.381], [-15.461, -39.59], [-14.668, -36.497],
  [-16.179, -42.397], [-17.275, -57.702], [-17.652, -58.558], [-14.035, -58.826],
  [-14.129, -60.094], [-13.951, -60.107], [-12.562, -52.688], [-11.848, -52.741],
  [-9.861, -42.127], [-0.6, -41.71], [-0.471, -41.611], [0.229, -39.34],
  [-0.89, -37.211], [-0.021, -34.401], [2.12, -33.261], [3.14, -33.54],
  [17.579, 12.999], [16.986, 13.169], [16.569, 13.289], [15.459, 15.406],
  [10.764, 16.865], [11.563, 19.434], [16.258, 17.975], [18.37, 19.086],
  [22.019, 30.829], [20.91, 32.999], [20.819, 33.029], [21.674, 35.779],
  [22.482, 35.528], [23.259, 35.936], [23.497, 36.7], [23.631, 36.658],
  [24.391, 39.102], [24.437, 39.244], [24.493, 39.416], [9.58, 43.907],
  [9.312, 42.856], [3.246, 44.41], [2.643, 44.671], [2.151, 45.105],
  [1.817, 45.67], [1.673, 46.311], [1.734, 46.965], [1.982, 47.935],
  [-0.181, 46.639], [-3.16, 35.019], [-1.877, 32.855], [-2.561, 30.181],
  [-4.741, 28.889], [-5.761, 29.109], [-17.85, -18.05], [-17.137, -18.251],
  [-16.82, -18.34], [-15.493, -20.582], [-10.869, -21.764], [-11.537, -24.37],
  [-16.158, -23.186], [-18.41, -24.52],
];

// Werk in u (naar de Spuistraat) en v (langs het Singel). De straat maakt
// een kleine hoek met het water. Elk geveldeel krijgt zijn eigen loodlijn.
const move = ([x, y], [a, b], t) => [x + a * t, y + b * t];
const delta = ([x, y], [a, b]) => [a - x, b - y];
const unit = (v) => v.map(x => x / Math.hypot(...v));
const [sin, cos] = unit(delta(outline[54], outline[53]));
const p = outline.map(([x, y]) => [cos * x - sin * y, sin * x + cos * y]);
// Punt 3 is een teruglopende naald van enkele mm. 8-9 is een 18 cm
// brede uitloper tussen twee buurpanden. Sluit langs de naad van de buren.
// Snij de doorgetrokken lijn 6-7 met 9-10. Zo blijft de lange zijmuur
// precies op de perceelgrens tot de aanzet van die uitloper.
const cross = ([x, y], [a, b]) => x * b - y * a;
const wall = delta(p[9], p[10]), endWall = delta(p[6], p[7]);
const junction = move(p[9], wall, cross(delta(p[9], p[7]), endWall) / cross(wall, endWall));
const footprint = [...p.slice(0, 3), ...p.slice(4, 7), junction, ...p.slice(10)];
const mass = [];
const solids = [prism(footprint, base, 0.48)];
const boundary = prism(footprint, -1, 40);
const details = [], voids = [];

// Bewerk een gevel voordat hij tegen de volgende vleugel wordt gezet.
// Zo snijden kozijnen en dakterrassen geen holten in de belending.
function finish() {
  let body = union(mass.splice(0)).intersect(boundary);
  if (voids.length) body = body.subtract(union(voids.splice(0)));
  solids.push(body, ...details.splice(0));
}
const block = (x0, y0, x1, y1, z) => mass.push(box(x0, y0, 0, x1, y1, z));
const part = (poly, z) => mass.push(prism(poly, 0, z));

// Vensterpeilen van de bestaande watergevel, doorgezet naar de
// terugliggende achtste bouwlaag. De dakrand verspringt één verdieping.
const lights = [
  [0.61, 3.02], [4.21, 6.26], [7.27, 9.31], [10.32, 12.36],
  [13.37, 15.41], [16.42, 18.47], [19.48, 21.52], [22.57, 24.59],
];

function facade(a, b, hand) {
  const axis = unit(delta(a, b));
  const inward = [hand * axis[1], -hand * axis[0]];
  const length = Math.hypot(...delta(a, b));
  const at = (s, d) => move(move(a, axis, s), inward, d);
  const corners = (s0, s1, d, z) => [s0, s1].map(s => [...at(s, d), z]);

  // Twee neggen per kozijn. De bovendorpel loopt bij iedere dieptestap
  // verder naar beneden (> 45° boven horizontaal), ook in de portalen.
  function recess(s, width, lo, hi, depth, start = -0.09) {
    const edge = (d, top) => [lo, top].flatMap(z => corners(s - width / 2, s + width / 2, d, z));
    return hull([...edge(start, hi - 1.24 * start), ...edge(depth, hi - 1.24 * depth)]);
  }
  function frame(s, width, lo, hi) {
    voids.push(recess(s, width, lo, hi, 0.17));
    voids.push(recess(s, width - 0.31, lo + 0.15, hi - 0.13, 0.38, 0.09));
  }
  // Uitkragende betonband met een afgeschuinde onderkant.
  function ledge(s0, s1, z, depth, height) {
    details.push(hull([
      ...corners(s0, s1, 0.16, z - height),
      ...corners(s0, s1, -depth, z - height + 1.24 * (depth + 0.16)),
      ...corners(s0, s1, -depth, z), ...corners(s0, s1, 0.16, z),
    ]));
  }
  function windows(count, top, { from = 0, entry = false, bands = true, raised = false, step = 0, lower = top } = {}) {
    for (const [i, [lo, hi]] of lights.entries()) {
      if (lo < from || hi > top) continue;
      const portal = entry && i === 0;
      const bays = portal ? 3 : count;
      const pitch = length / bays;
      for (let k = 0; k < bays; ++k) {
        const s = pitch * (k + 0.5);
        if (hi > lower && s - pitch / 2 < step - 0.1) continue;
        if (portal && k === 1) {
          const width = pitch - 1;
          const leaf = (width - 1.04) / 2;
          voids.push(recess(s, width, 0.08, 3.08, 0.32));
          for (const sign of [-1, 1]) {
            voids.push(recess(s + sign * (leaf + 0.94) / 2, leaf, 0.08, 2.96, 0.78, 0.22));
          }
        } else {
          frame(s, Math.min(pitch - 1, portal ? 2.64 : i === 0 ? 2.26 : 1.94), lo, hi);
        }
      }
      if (!bands) continue;
      if (portal) {
        ledge(pitch * 0.69, length - pitch * 0.69, 4.14, 0.73, 1.21);
      } else {
        const end = Math.min(hi + (i ? 0.93 : 1.05), hi > lower ? top : lower);
        ledge((hi > lower ? step : 0) + 0.04, length - 0.04, end, raised || i === 0 ? 0.32 : 0.23, Math.min(0.91, end - hi + 0.12));
      }
    }
  }
  return { at, length, windows, frame };
}

// Een vleugel heeft twee afgeschuinde hoeken. De lage dakstrook ligt
// aan de zuidkant. De kopgevels lopen door tot in de inspringende hoven.
function wing(line, start, end, front, back, bevel, lower, top, cut, entry = false, northWall = false) {
  const { at, hand } = line;
  const section = (inset) => [
    at(start + inset, back), at(start + inset, front + bevel + 0.42 * inset),
    at(start + bevel + 0.42 * inset, front + inset),
    at(end - bevel - 0.42 * inset, front + inset),
    at(end - inset, front + bevel + 0.42 * inset), at(end - inset, back),
  ];
  const poly = section(0);
  const [a, b, c, d, e, f] = poly;
  const level = cut - start - bevel;
  const terrace = [at(start - 1, front - 1), at(cut, front - 1), at(cut, back + 1), at(start - 1, back + 1)];
  mass.push(prism(poly, 0, top).subtract(prism(terrace, lower, top + 1)));
  facade(at(cut, back), at(cut, front), hand).windows(2, top, { from: lower, bands: false });

  // Neggen in de vijf brede velden, schuine hoeklichten en twee
  // kozijnen in elke zijwang. De lijsten volgen de schuine facetten.
  facade(c, d, hand).windows(5, top, { entry, lower, step: level, raised: true });
  facade(b, c, hand).windows(1, lower);
  facade(a, b, hand).windows(2, lower, { bands: false });
  if (!northWall) {
    facade(d, e, hand).windows(1, top);
    facade(e, f, hand).windows(2, top, { bands: false });
  }
  // Dakrand als ondiep verdiept veld. Geen losstaande balustrades.
  const inside = section(1.02);
  inside[0] = at(start + 1.02, back - 1.02);
  inside[5] = at(end - 1.02, back - 1.02);
  const split = (s0, s1) => [at(s0, front), at(s1, front), at(s1, back), at(s0, back)];
  for (const [lo, hi, z] of [[start, cut - 0.97, lower], [cut + 0.97, end, top]]) {
    voids.push(prism(inside, z - 0.39, z + 0.06).intersect(prism(split(lo, hi), 0, 40)));
  }
  finish();
}

function side(i, j, hand) {
  return { ...facade(p[i], p[j], hand), hand };
}
const water = side(54, 53, 1);
const street = side(19, 20, -1);
const sw = side(0, 61, 1), nw = side(49, 48, 1), ne = side(27, 28, -1);

// De westelijke en oostelijke tussenruimten liggen
// versprongen. Meetwaarden langs de eigen gevel, niet langs RD-noord.
wing(sw, -1.84, sw.length + 1.85, 0, 6.61, 1.84, 22.20, 25.25, 2.40);
wing(water, -1.86, 13.10, 1.07, 7.69, 1.85, 22.21, 25.25, 2.27);
wing(water, 16.66, 31.89, 1.07, 7.69, 1.79, 19.16, 22.19, 20.78, true);
wing(water, 35.05, 50.52, 1.07, 7.69, 1.79, 19.16, 22.18, 39.22);
wing(nw, -1.77, nw.length + 1.78, 0, 6.65, 1.77, 19.15, 22.20, 2.39, false, true);

wing(street, -1.69, 13.50, 1.05, 7.73, 1.68, 22.20, 25.26, 2.37);
wing(street, 16.70, 31.88, 1.05, 7.73, 1.68, 22.21, 25.27, 20.74, true);
wing(street, 35.14, 50.42, 1.05, 7.73, 1.68, 19.15, 22.21, 39.20);
wing(ne, -1.68, ne.length + 1.70, 0, 6.72, 1.69, 19.19, 22.21, 2.45);

// Lage verbindingsgevels, telkens één vensteras tussen de vijfassige
// vleugels. Op de verdiepingen erboven blijven de hoven open.
function link(line, a, b, z) {
  const { at, hand } = line;
  part([at(a - 0.4, 3.53), at(b + 0.4, 3.53), at(b + 0.4, 8.5), at(a - 0.4, 8.5)], z);
  facade(at(a, 3.53), at(b, 3.53), hand).windows(1, z);
  finish();
}
link(water, 13.10, 16.66, 10.02);
link(water, 31.89, 35.05, 10.71);
link(street, 13.50, 16.70, 10.72);
link(street, 31.88, 35.14, 10.73);

// Lichthoven op verschillende peilen. De zijden van de binnenstraat
// knikken mee met de twee rooilijnen. Ter plaatse van de buitenste
// inkepingen ligt alleen een laag verbindingsdak (ca. 5 m).
part([[-6, -39.2], [0.2, -39.2], [0.2, -31], [6, -31], [6, 35.1], [-6, 35.1],
  [-6, 15.9], [-1.6, 15.9], [-1.6, 7.3], [-6, 7.3]], 13.73);
block(-11, 28.0, -4.8, 32, 5.06);
block(2, 34, 8, 40.3, 7.64);
block(6, 35, 13, 41, 5.03);
block(2.9, -38, 9.7, -32.26, 5.04);
block(0.1, -39, 3.8, -30, 10.71);
block(-6.1, 7.3, -1.6, 15.9, 10.71);

// Zuidelijke aansluiting, deels ingesloten door de buren. De smalle
// achterbouw heeft een hellend eindschild tussen de gedeelde muren.
block(-6, -62, 2, -39, 7.64);
part([[-6, -62], [2, -62], [2, -45.6], [-0.86, -45.6], [-0.86, -49.3], [-6, -49.3]], 24.55);
part([[-2.35, -50], [1.65, -50], [1.65, -40.5], [-2.9, -40.5]], 21.76);
part([[-0.86, -46], [1.7, -46], [9, -41], [6.24, -38.9], [-2.7, -39.4]], 25.19);
part([[2.8, -42.9], [10.4, -41], [10.4, -36.15], [3.6, -36.15]], 22.23);
voids.push(hull([-7, 3].flatMap(x => [
  [x, -63, 19.18], [x, -56.7, 24.55], [x, -56.7, 28], [x, -63, 28],
])));
facade(p[14], p[15], -1).windows(1, 22.23, { bands: false });

// Noordelijke aansluiting met lage straatkop, een ronde beëindiging
// aan het hof en een terugliggende bovenverdieping op de westvleugel.
block(-9, 34.0, 0.96, 46, 22.20);
block(-2.2, 40.25, 8.06, 46, 19.19);
block(7.7, 39.62, 15, 46, 15.38);
part([[-5.7, 33.78], [7.6, 33.78], [7.6, 35.04], [0.96, 35.04], [0.96, 41.4],
  [-0.26, 42.84], [-3.35, 44.1], [-5.7, 44.1]], 23.76);
part([[2.0, 43.04], [2.0, 40.31], [2.65, 39.16], [3.63, 38.69], [5.87, 38.69],
  [6.98, 39.16], [7.49, 40.31], [7.49, 43.04]], 21.84);
facade([7.7, 39.62], [12.1, 39.62], -1).windows(2, 15.38, { from: 5.04, bands: false });
facade([3.63, 38.69], [5.87, 38.69], -1).windows(1, 21.84, { from: 7.65, bands: false });
facade(p[35], p[38], -1).windows(1, 15.38, { bands: false });
finish();

// Verdiepingen tussen de buitenste vleugels en de hoge middengang.
// Per blok één planvorm, met de eigen plafond- en dakhoogte.
block(-5.56, -39.38, -1.6, -26.74, 25.25);
block(-5.49, -20.95, -1.45, -10.73, 25.25);
block(-9.23, -2.04, -1.18, 7.38, 25.24);
block(-7.64, 16.02, -2.69, 25.63, 25.26);
block(0.54, -30.62, 5.04, -18.68, 25.26);
block(1.10, -11.18, 6.04, 0.08, 25.28);
part([[2, 6.43], [9.63, 6.43], [10.1, 15.71], [2, 16.78]], 25.24);
part([[1.63, 25.12], [7.38, 25.12], [7.65, 35.42], [1.63, 35.02]], 22.19);

// Rug met dwarse dakstroken die om en om links en rechts de hoven begrenzen.
part([[-2.91, -40.66], [0.65, -40.66], [1.19, -18], [1.41, 6.35], [2.19, 24.86],
  [-0.39, 24.86], [-1.16, 7.44], [-1.6, -10.07], [-1.97, -20.3]], 26.81);
for (const [x0, x1, y0, y1] of [
  [-4.91, 3.54, -39.7, -37.72], [-5.13, 4.14, -31.12, -29.03],
  [-5.08, 4.36, -22.41, -20.09], [-5.35, 4.81, -12.79, -10.72],
  [-4.68, 5.25, -3.87, -1.77], [-4.65, 5.86, 5.73, 7.75],
]) block(x0, y0, x1, y1, 26.81);
part([[-0.6, 7.18], [3.51, 7.18], [4.92, 14.61], [6.64, 14.61],
  [6.64, 24.82], [0.2, 25.58], [-0.4, 22.58], [-4.82, 22.58], [-4.82, 16.89], [-0.6, 16.89]], 26.77);
block(-3.28, 21.69, 0.41, 25.32, 23.74);
block(-3.52, 23.81, 7.82, 26.07, 23.74);
block(-0.49, 24.27, 2.64, 40.9, 23.76);

// De lichtzijde van de terugliggende blokken en de koppen tegenover
// de doorgangen. Houd de blinde bouwmuren aan de beide buren vrij.
for (const [a, b, hand, n, from, to] of [
  [[-9.23, -1.89], [-9.23, 7.21], 1, 3, 22.20, 25.24],
  [[9.63, 6.43], [10.1, 15.71], -1, 3, 22.22, 25.24],
  [[-7.64, 16.18], [-7.64, 25.47], 1, 3, 22.20, 25.26],
  [[-4.9, -10.72], [-2.42, -10.72], 1, 1, 13.73, 26.81],
  [[-4.6, -3.87], [-2.1, -3.87], -1, 1, 13.73, 26.81],
  [[2.3, 0.08], [5.25, 0.08], 1, 1, 13.73, 25.28],
  [[1.82, 5.73], [5.76, 5.73], -1, 1, 13.73, 26.81],
  [[-4.65, 7.75], [-2.05, 7.75], 1, 1, 10.71, 26.81],
  [[-0.49, 26.34], [-0.49, 33.66], 1, 3, 13.73, 23.76],
  [[2.64, 35.4], [2.64, 40.5], -1, 2, 7.65, 23.76],
]) facade(a, b, hand).windows(n, to, { from, bands: false });
finish();

// Daklichten: afgeknotte zadels met een eigen as per segment. De ribben
// zijn verdikt tot 0, 94 m. Hun voet valt binnen de dragende dakstrook.
function lantern(x0, x1, y0, y1, width, eave, ridge, bays) {
  function glass(a, b, rise) {
    return hull([a, b].flatMap(y => {
      const x = x0 + (x1 - x0) * (y - y0) / (y1 - y0);
      return [-1, 1].flatMap(sign => [
        [x + sign * width / 2, y, 0],
        [x + sign * width / 2, y, eave + rise],
        [x + sign * 0.47, y, ridge + rise],
      ]);
    }));
  }
  mass.push(glass(y0, y1, 0));
  for (let i = 0; i < bays; ++i) {
    const y = y0 + (y1 - y0) * (i + 0.5) / bays;
    mass.push(glass(y - 0.47, y + 0.47, 0.29));
  }
}
lantern(-2.16, -2.02, -37.65, -31.58, 2.12, 26.98, 28.41, 3);
lantern(1.09, 1.31, -10.38, -4.12, 2.12, 27.05, 28.43, 3);
lantern(-0.15, 0.44, 3.26, 20.91, 2.26, 27.42, 29.03, 7);
lantern(0.7, 1.55, 28.62, 40.71, 2.12, 24.51, 26.63, 5);

// Opbouwen naast en op de lichtstraat. De zuidelijke is breed en vlak,
// de noordelijke loopt hoog op tussen twee schouders.
block(-5.12, -29.47, -1.46, -20.71, 29.83);
block(-5.07, 19.24, -3.28, 22.26, 29.39);
block(-4.22, 16.98, -2.16, 19.39, 28.41);
mass.push(hull([
  ...ring3(rect(-0.46, 20.79, 2.13, 28.73), 0),
  ...ring3(rect(-0.46, 20.79, 2.13, 28.73), 29.63),
  ...ring3(rect(0.12, 21.48, 1.56, 28.52), 31.11),
]));
for (const hand of [-1, 1]) {
  const x = hand > 0 ? -5.12 : -1.46;
  const south = facade([x, -29.47], [x, -20.71], hand);
  const u = hand > 0 ? -0.46 : 2.13;
  const north = facade([u, 20.79], [u, 28.73], hand);
  for (let i = 0; i < 3; ++i) {
    south.frame(1.65 + i * 2.73, 1.50, 27.15, 29.26);
    north.frame(1.43 + i * 2.54, 1.43, 27.58, 29.51);
  }
}
// Installatiegroepen gezien op de luchtfoto.
block(-7.23, 19.25, -5.3, 22.1, 26.86);
block(4.95, 8.28, 7.02, 11.38, 26.42);
block(5.15, 12.38, 6.65, 14.18, 26.33);
block(4.32, -27.42, 6.12, -24.29, 26.45);
finish();

const solid = union(solids).simplify(0.003).rotate([0, 0, -Math.atan2(sin, cos) * 180 / Math.PI]);
const parts = solid.decompose();
const overhang = downFaces(solid, base);
if (solid.status() !== "NoError" || parts.length !== 1 || solid.genus() !== 0 || overhang.length) {
  throw new Error(JSON.stringify({
    status: solid.status(), genus: solid.genus(), overhang,
    parts: parts.map(p => [p.volume(), p.boundingBox()]),
  }));
}

await writeLandmark({
  slug, base, nodes: [["building:Spuistraat 134", solid]],
  catalog: {
    name: "Spuistraat 134",
    ...placement,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012165429"],
    showcase: { place: "Amsterdam", category: "architectuur", added: "2026-12-13" },
    description: "Onderwijsgebouw tussen Spuistraat en Singel. De oorsprong ligt bij de middengang op het bestaande straatpeil, met X naar RD-oost en Y naar RD-noord. Negen verspringende vleugels met afgeschuinde hoeken staan langs een gelede lichtstraat. De 17 raamassen van de lange watergevel zijn verdeeld over drie vleugels en twee lage verbindingen. Kozijnen en portalen zijn vereenvoudigd tot blinde nissen. Fijne roeden en los hekwerk zijn weggelaten.",
    realWorld: {
      groundNapM, highestPointM: +solid.boundingBox().max[2].toFixed(2),
      waterFacadeM: +water.length.toFixed(3), streetFacadeM: +street.length.toFixed(3),
      wingRoofHeightsM: [19.16, 22.20, 25.25], centralRoofM: 26.81,
      southTowerM: 29.83, northTowerM: 31.11,
    },
    sources: [
      "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=121018.73,487350.44,121218.73,487550.44,EPSG:28992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=121018.73,487350.44,121218.73,487550.44&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=121018.73,487350.44,121218.73,487550.44&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=121018.73,487350.44,121218.73,487550.44&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165429",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00337/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/"
    ],
    attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).",
  },
});

