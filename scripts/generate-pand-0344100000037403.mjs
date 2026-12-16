// Hoekpand in Utrecht. Alle maten in meter, alle hoogtes tot de laatste
// translatie in NAP. De bronwaarden zijn vastgelegd voor offline reproductie.
import {
  box, circle, downFaces, hull, prism, rect, ring3, scale, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0344100000037403";
const origin = [136910.248, 456157.22]; // hart van de westelijke topgevel
const norm = Math.hypot(1, 0.1867);
const xAxis = [1 / norm, -0.1867 / norm]; // normaal op de westgevel
const base = 2.25;
const ground = 3.19;

// PDOK, Kadaster BAG, pand 0344100000037403. Inclusief de smalle uitloper.
const bagRD = [
  [136911.686, 456164.922], [136910.642, 456159.331], [136910.48, 456158.463],
  [136903.315, 456159.914], [136903.016, 456158.073], [136902.968, 456157.553],
  [136910.016, 456155.976], [136909.861, 456155.146], [136908.828, 456149.613],
  [136909.168, 456149.549], [136908.662, 456146.651], [136908.617, 456146.385],
  [136908.651, 456146.116], [136908.762, 456145.87], [136908.94, 456145.667],
  [136909.169, 456145.524], [136909.43, 456145.454], [136909.489, 456145.449],
  [136918.484, 456144.073], [136918.843, 456145.861], [136925.435, 456144.483],
  [136925.73, 456144.421], [136925.737, 456144.29], [136928.402, 456143.711],
  [136928.859, 456142.979], [136929.24, 456142.368], [136930.789, 456142.04],
  [136931.364, 456142.428], [136932.084, 456142.913], [136934.717, 456142.307],
  [136934.741, 456142.377], [136935.074, 456142.302], [136942.397, 456140.661],
  [136942.44, 456140.827], [136945.588, 456140.121], [136945.626, 456140.299],
  [136945.701, 456140.651], [136946.284, 456143.378], [136947.673, 456143.081],
  [136949.042, 456150.284], [136948.01, 456150.48], [136949.075, 456156.09],
];
const plan = bagRD.map(([x, y]) => {
  const dx = x - origin[0], dy = y - origin[1];
  return [dx * xAxis[0] + dy * xAxis[1], dy * xAxis[0] - dx * xAxis[1]];
});

// Onderzijde van het halfvlak z <= ax + by + c.
function under(solid, a, b, c) {
  const n = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / n, b / n, -1 / n], -c / n);
}

function wing(x0, y0, x1, y1, top, ...planes) {
  return planes.reduce((m, p) => under(m, ...p), box(x0, y0, 1, x1, y1, top));
}

// Van west naar oost. Vlakken herleid uit 3D BAG (TU Delft en 3DGI,
// CC BY 4.0), vergeleken met AHN. Het lage vak aan de noordkant is in
// het DSM dieper en rechthoekiger dan in de automatische reconstructie.
const west = wing(-0.002, -10.2, 18.26, 9, 20.05,
  [1.57, 0, 15.48], [0.033, 1.54, 29.74]);
const southHip = wing(3.9, -12, 10.93, -5.9, 20.05,
  [-0.05, 1.52, 33.2], [-1.57, 0, 31.7]);
const court = wing(17.9, -0.4, 25, 8, 13.86);
const eastHip = [-1.55, 0.054, 72.95];
const upper = wing(17.57, -11.4, 35.72, 0.69, 22.33,
  [1.55, 0, -8.18], [0.054, 1.54, 32.7], eastHip);
const rear = wing(24.34, 0.42, 34.93, 7.3, 22.29, eastHip);
// Kleine dwarskap aan het einde van het oostelijke dakschild.
const crossRoof = wing(32.53, 0.44, 35.46, 5.68, 22.29,
  [0, 1.13, 18.73], [0, -1.13, 25.82], [-1.34, 0, 68.99]);
const leanTo = wing(34.15, -7.18, 40, 6.6, 11, [-0.29, 0, 19.86]);
const endBay = wing(34.38, -11, 38.05, -6.86, 18.12,
  [0, 1.58, 31.4], [0, -1.55, 5.18], [-1.35, 0, 66.61]);

// Westelijke topgevel en de twee kleinere steekkapjes. De snijlijnen
// met het afgeschuinde dak geven de kilgoten.
const gables = [[0, 20.26, 1.13], [4.67, 19.06, 1.32], [-4.6, 18.88, 1.32]]
  .map(([y, ridge, k]) => wing(-0.002, y - 3.3, 3.14, y + 3.3, 20.05,
    [0, k, ridge - k * y], [0, -k, ridge + k * y]));

// De zuidwesthoek is afgerond in de BAG. De weststrook ligt volgens
// het AHN op straatpeil. Alleen de dikte onder dat peil is aangevuld.
const tower = wing(0.345, -12, 5.03, -7.14, 27.54);
const tongue = under(box(-8, -2, 1, 0.7, 2, 4), 0.045, 0, 3.53);
const shell = union([
  tongue, west, southHip, court, upper, rear, crossRoof, leanTo, endBay,
  ...gables, tower,
]).intersect(prism(plan, base, 36));

const details = [shell], recesses = [];
function loft(poly, z, next, top) {
  return hull([...ring3(poly, z), ...ring3(next, top)]);
}
function dilate(poly, x, y, factor) {
  return poly.map(([u, v]) => [x + factor * (u - x), y + factor * (v - y)]);
}

// Vier schilden op een uitkragende goot. Ook de smalste afplatting van
// de spits blijft 0,92 mm breed in de print.
const eave = rect(0.13, -11.95, 5.25, -6.94);
const waist = rect(0.78, -11.13, 4.63, -7.65);
details.push(
  loft(waist, 25.49, eave, 26.84),
  loft(eave, 26.84, eave, 27.56),
  loft(eave, 27.56, rect(2.07, -9.93, 2.99, -9.01), 33.91),
);

// Achthoeken met een vlak naar de straat. De brede achtkant op de naad
// tussen de twee platte daken heeft zelf een vrijwel vlak dak.
const oct = (x, y, r) => circle([x, y], r, 8, Math.PI / 8);
const lantern = oct(19.52, -0.68, 3.48);
const lanternRim = dilate(lantern, 19.52, -0.68, 1.075);
details.push(
  loft(lantern, 12.9, lantern, 22.94),
  loft(dilate(lantern, 19.52, -0.68, 0.96), 22.06,
       lanternRim, 22.63),
  loft(lanternRim, 22.63, lanternRim, 22.98),
);

// De uitgebouwde erker volgt beneden de drie geknikte gevelvlakken.
// Daarboven gaat de kraag over in een achtzijdige kap.
const orielEave = oct(22.21, -9.18, 2.35);
details.push(
  box(20.32, -11.33, 8.29, 24.09, -7.89, 22.72).intersect(prism(plan, 7, 24)),
  loft(oct(22.21, -9.18, 1.88), 21.33, orielEave, 22.08),
  loft(orielEave, 22.08, orielEave, 22.86),
  loft(orielEave, 22.86, oct(22.21, -9.18, 0.53), 26.03),
);

// Kleine achtkant boven het terugliggende uiteinde van de straatwand.
const endEave = oct(36.26, -8.63, 1.84);
details.push(
  loft(oct(36.26, -8.63, 1.42), 14.08, endEave, 14.93),
  loft(endEave, 14.93, endEave, 15.48),
  loft(endEave, 15.48, oct(36.26, -8.63, 0.55), 18.18),
);

// Dakschoorstenen, luchtbehandeling met haakse retour en het langwerpige
// lichte middenvak boven het westelijke bouwdeel.
details.push(
  box(2.16, 6.38, 17.56, 4.21, 7.52, 22.62),
  box(17.48, -7.48, 17.83, 18.58, -6.37, 22.5),
  box(25.71, -1.03, 22.1, 27.34, 0.22, 24.36),
  box(26.55, -2.01, 22.16, 27.95, -0.67, 24.03),
  box(23.37, -2.3, 22.11, 24.82, -1.29, 23.45),
  box(27.5, -6.69, 22.13, 28.77, -2.18, 23.14),
  box(23.85, -6.52, 22.08, 26.48, -4.95, 22.82),
  loft(rect(3.16, -0.81, 16.81, 0.72), 19.93,
       rect(3.35, -0.56, 16.65, 0.47), 20.43),
);

// Een gevel gebruikt langsmaat s, diepte d naar binnen en hoogte z.
// Bij elke nis loopt de bovendorpel van buiten naar binnen omlaag.
// Ook het vlak boven een ronde boog krijgt zo overal eigen steun.
function facade(a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy), c = dx / L, s = dy / L;
  const point = (u, d, z) => [a[0] + c * u - s * d, a[1] + s * u + c * d, z];
  function relief(left, right, low, high, depth = 0.3) {
    const ramp = 1.32 * depth + 0.14;
    details.push(hull([left, right].flatMap(u => [
      point(u, 0.14, low), point(u, 0.14, high),
      point(u, -depth, low + ramp), point(u, -depth, high),
    ])));
  }
  function course(z, depth = 0.32, start = 0.02, stop = L - 0.02) {
    relief(start, stop, z - 0.94, z, depth);
  }
  function arch(mid, width, sill, head, rise, depth) {
    const r = width / 2;
    const steps = rise ? 10 : 1;
    const section = d => {
      const row = [point(mid - r, d, sill), point(mid + r, d, sill)];
      for (let i = 0; i <= steps; i++) {
        const angle = Math.PI * i / steps;
        row.push(point(mid + r * Math.cos(angle), d,
          head - rise * (1 - Math.sin(angle)) - 1.28 * d));
      }
      return row;
    };
    recesses.push(hull([...section(-0.62), ...section(depth)]));
  }
  // Dagkant, terugliggend kozijn en bij hoge puien een apart bovenlicht.
  function window(mid, w, low, high, bow = 0.31, transom = false) {
    arch(mid, w, low, high, bow, 0.16);
    const inner = w - 0.34;
    if (transom) {
      arch(mid, inner, low + 0.18, high - 2.12, 0, 0.41);
      arch(mid, inner, high - 1.46, high - 0.22, bow * 0.73, 0.39);
    } else {
      arch(mid, inner, low + 0.18, high - 0.21, bow * 0.79, 0.405);
    }
  }
  return { L, course, relief, arch, window };
}

// Hoofdentree onder de middelste steekkap. Twee deurbladen binnen één
// terugliggende boog, met een afzonderlijk booglicht erboven.
const front = facade([0, 7.8], [0, -7.14]);
for (const h of [4.51, 9.16, 15.34]) front.course(h, h === 15.34 ? 0.4 : 0.29);
for (const mid of [0.57, 5.41, 10.19, 14.45]) {
  front.relief(mid - 0.45, mid + 0.45, 3.64, 15.56, 0.34);
}
front.arch(7.8, 3.42, 3.63, 8.98, 1.33, 0.2);
for (const x of [6.91, 8.69]) front.arch(x, 1.13, 3.76, 6.99, 0, 0.56);
front.arch(7.8, 2.93, 7.29, 8.85, 0.96, 0.45);
front.window(7.8, 2.85, 9.55, 14.56, 1.1, true);
front.window(7.8, 1.84, 15.76, 18.84, 0.78);
for (const x of [1.99, 4.23, 11.24, 13.49]) {
  front.window(x, 1.31, 4.78, 8.21, 0.26);
  front.window(x, 1.31, 9.59, 14.29, 0.56, true);
}
for (const x of [3.13, 12.4]) front.window(x, 1.45, 15.78, 17.98, 0.35);

// Vier belichte zijden van de toren. Doorlopende gordellijsten, lange
// spaarvelden, gekoppelde galmgaten als blinde nissen onder de daklijst.
const towerWalls = [
  facade([0.35, -7.19], [0.39, -11.09]),
  facade([1.13, -11.72], [5.03, -11.59]),
  facade([5.03, -11.56], [5.03, -7.17]),
  facade([4.99, -7.14], [0.38, -7.14]),
];
for (const [i, wall] of towerWalls.entries()) {
  const mid = wall.L / 2;
  if (i < 2) {
    wall.course(4.51, 0.23);
    wall.course(9.16);
    wall.course(15.34, 0.36);
    wall.window(mid, 2.09, 4.84, 8.19, 0.62);
    wall.window(mid, 2.09, 9.62, 14.33, 0.9, true);
    wall.window(mid, 1.61, 16.08, 19.68, 0.73);
  }
  wall.course(20.86, 0.29);
  for (const shift of [-1.02, 1.02]) {
    wall.arch(mid + shift, 1.1, 21.37, 25.72, 0.55, 0.39);
  }
  wall.course(26.39, 0.21);
}

// Aan de straat wisselen de terugliggende traveeën, de erker en de
// lagere eindpartij elkaar af. De assen volgen de knikken in de BAG.
function street(wall, count, tall, door = -1) {
  const pitch = wall.L / count;
  const w = Math.min(1.97, pitch - 0.94);
  for (const z of [4.46, 9.09, tall ? 13.97 : 15.24]) wall.course(z, 0.31);
  if (tall) wall.course(18.47, 0.39);
  for (let k = 0; k < count; k++) {
    const p = (k + 0.5) * pitch;
    if (door === k) wall.window(p, w, 3.6, 8.44, 0.76, true);
    else wall.window(p, w, 4.8, 8.23, 0.32);
    wall.window(p, w, 9.54, tall ? 13.04 : 14.31, 0.62, !tall);
    if (tall) wall.window(p, w - 0.14, 14.36, 17.55, 0.21);
    if (k) wall.relief(p - pitch / 2 - 0.45, p - pitch / 2 + 0.45,
                       3.83, tall ? 18.51 : 15.26, 0.18);
  }
}
street(facade([5.07, -11.59], plan[18]), 2, false);
street(facade(plan[19], plan[21]), 3, false);
street(facade(plan[22], plan[23]), 1, true);
street(facade(plan[28], plan[29]), 1, true);
street(facade(plan[30], plan[32]), 3, true, 0);
street(facade(plan[33], plan[34]), 1, false, 0);
for (const [i, j] of [[23, 25], [25, 26], [26, 28]]) {
  const wall = facade(plan[i], plan[j]);
  for (const z of [4.91, 9.58, 14.39, 18.83])
    wall.arch(wall.L / 2, 0.94, z, z + (z > 18 ? 2.83 : 3.31), 0.39, 0.36);
}

const bayLine = [[20.18, -9.81], plan[25], plan[26], [24.23, -9.92]];
for (const z of [4.46, 9.09, 13.97, 18.47]) {
  const lip = dilate(bayLine, 22.21, -9, 1.135);
  details.push(hull([
    ...ring3(dilate(bayLine, 22.36, -9, 0.9), z - 1.08),
    ...ring3(lip, z - 0.3), ...ring3(lip, z),
  ]));
}

// Blinde scheidingsmuur aan het buurpand tot ca. NAP 15,2.
// Boven het buurdak en in de lichtschacht liggen de hoge vensters.
const back = facade(plan[41], plan[0]);
for (const x of [5.7, 8.38, 11.06, 13.74, 16.42]) back.window(back.L - x, 1.68, 15.97, 19.31, 0.22);
for (const x of [25.95, 28.55, 31.15]) back.window(back.L - x, 1.56, 16.24, 20.86, 0.51, true);
const lightWell = facade([18.26, 2.6], [18.26, 6.91]);
const returnWall = facade([24.34, 6.61], [24.34, 1.02]);
for (const side of [lightWell, returnWall]) {
  for (const f of [0.25, 0.75]) side.arch(f * side.L, 1.17, 15.07, 18.94, 0.19, 0.37);
}
const east = facade([35.72, -6.73], [35.72, 0.35]);
east.course(16.91, 0.25);
for (const x of [1.16, 3.54, 5.92]) east.window(x, 1.39, 10.52, 15.85, 0.47, true);
const crossEnd = facade([35.46, 0.8], [35.46, 5.57]);
crossEnd.course(16.92, 0.25);
for (const x of [1.21, 3.56]) crossEnd.window(x, 1.39, 10.83, 15.92, 0.37, true);
crossEnd.window(2.385, 1.47, 17.45, 20.48, 0.57);
const sideBay = facade(plan[36], plan[37]);
sideBay.window(1.43, 1.53, 4.86, 8.19);
sideBay.window(1.43, 1.53, 9.55, 13.82, 0.43, true);
const annexe = facade(plan[38], plan[39]);
annexe.course(8.27, 0.24);
annexe.window(1.96, 2.47, 3.51, 7.44, 0);
annexe.window(5.49, 1.84, 4.54, 7.44, 0);
const yard = facade(plan[40], plan[41]);
for (const x of [1.42, 4.27]) yard.window(x, 1.67, 4.57, 7.76, 0.13);

// Dakkapellen met een eigen zadeldak en een verdiepte voorzijde.
// De voeten liggen ruim in het betreffende dakschild.
function dormer(x, y, angle, width, z0, eave, top) {
  const deg = angle * Math.PI / 180;
  const p = (u, v) => [x + u * Math.cos(deg) - v * Math.sin(deg),
                       y + u * Math.sin(deg) + v * Math.cos(deg)];
  const r = width / 2;
  details.push(hull([0, 2.43].flatMap(v => [
    [...p(-r, v), z0], [...p(r, v), z0], [...p(-r, v), eave],
    [...p(r, v), eave], [...p(0, v), top],
  ])));
  facade(p(-r, 0), p(r, 0)).arch(r, 0.96, eave - 1.29, eave + 0.22, 0.23, 0.32);
}
dormer(7.39, -11.06, 1.88, 1.91, 14.8, 18.13, 19.13);
dormer(14.03, -9.19, -1.23, 1.85, 14.76, 18.03, 18.94);
for (const x of [28.58, 31.68]) dormer(x, -9.58 - 0.036 * (x - 28), -2.05, 1.82, 17.46, 21.02, 21.91);
for (const y of [-4.33, -1.36]) dormer(35.28, y, 90, 1.82, 16.37, 20.2, 21.2);

// Voeg coplanaire vlakken samen vóór de omzetting naar Float32.
const solid = union(details).subtract(union(recesses))
  .translate([0, 0, -base]).asOriginal().simplify(0.00001);
const overhang = downFaces(solid, 0);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldige solid: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
if (scale !== 1000) throw new Error("Dit model is ontworpen voor 1:1000.");
if (overhang.length) throw new Error(`Overhang boven 45°: ${JSON.stringify(overhang)}`);

await writeLandmark({
  slug, base: 0,
  nodes: [["building:Hoekpand met toren", solid]],
  catalog: {
    name: "Hoekpand met toren (Utrecht)",
    origin, xAxis,
    groundOffsetMetres: -0.94,
    groundSamplePoints: [[-1, 5], [-1, -6], [5, -13], [12, -11], [22, -13], [33, -12], [38, -12]],
    replacesBuildings: ["NL.IMBAG.Pand.0344100000037403"],
    showcase: { place: "Utrecht", category: "stadspand", added: "2026-12-16" },
    description: "De oorsprong ligt midden in de westelijke topgevel. De X-as loopt loodrecht daarop naar het oostzuidoosten. De vierzijdige hoekspits, de steek- en schildkappen, de straaterker, de achthoek op het dak, het verdiepte tussendak en de lage oostbouw volgen BAG, 3D BAG en AHN. Het gevelritme en de blinde entree zijn geschat. Fijn raamwerk en losse dakleidingen zijn weggelaten.",
    realWorld: {
      bouwjaarBAG: 1904, grondvlakBAGM2: 691.875,
      maaiveldNAP: ground, voetNAP: base, westdakNAP: 20.05, oostdakNAP: 22.33,
      tussendakNAP: 13.86, achthoekNAP: 22.98, erkerkapNAP: 26.03,
      torengootNAP: 27.56, torentopNAP: 33.91, torenhoogteBovenPeilM: 30.72,
    },
    sources: [
      "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136808.9,456050.12,137008.9,456250.12,EPSG:28992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136808.9,456050.12,137008.9,456250.12&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136808.9,456050.12,137008.9,456250.12&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136808.9,456050.12,137008.9,456250.12&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000037403",
    ],
  },
});

