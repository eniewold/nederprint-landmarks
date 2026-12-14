// Genereert een gesloten 3D-model van Het Spoorwegmuseum in Utrecht uit
// dakvlakken: de grote museumhal (de voormalige werkplaats van 182 m lang) als
// een flauw zadeldak van twee vlakken (5 graden, nok op v = 1,5 m) met de
// lichtstraat langs de nok, drie plat afgedekte opbouwen en twee dakdozen, en
// het station Maliebaan uit 1874: twee lange vleugels met zadeldaken en
// topgevels, het hogere entreegebouw als schilddak met een lange nok dwars op de
// vleugels, twee lagere zijdelen met zadeldaken tegen de voorgevel en de luifel
// boven de ingang. De vlakken zijn z = a u + b v + c, gefit op het
// AHN-DSM (0,25 en 0,5 m) en op de BAG-contouren afgesneden. Het Mapbox-model
// is niet gebruikt. Alle maten in het script zijn meters op ware grootte.
// Uitvoer: een GLB in meters (Y omhoog, zeven nodes met de materiaalklasse in de
// nodenaam) als catalogusbron voor de export en de kaart, plus een binaire STL
// in millimeters op 1:<schaal>.
//
//   node scripts/generate-spoorwegmuseum.mjs              # 1:1000 (standaard)
//   node scripts/generate-spoorwegmuseum.mjs --scale 2000
//
// Assenstelsel: oorsprong op RD (137483,05, 455450,11), het gezamenlijke
// zwaartepunt van de twee BAG-panden, op maaiveldniveau (NAP +2,9 m), Z omhoog.
// +X loopt langs de lange as van de hal naar het noordnoordoosten (67 graden
// tegen de klok in vanaf de RD-X-as) en +Y loodrecht daarop naar het
// westnoordwesten. Het station ligt ten noordoosten van de hal, aan de overkant
// van de sporen.
//
// Bronnen: PDOK BAG-panden 0344100000128112 (de hal) en 0344100000028153 (station
// Maliebaan); AHN DSM/DTM 0,25 en 0,5 m (PDOK WCS): de dakvlakken, nok- en
// goothoogtes en het maaiveld (NAP +2,7 tot +3,0 m); Wikipedia; PDOK luchtfoto.
// Perronkappen, buitenterrein en gevelindeling volgens de bronnen in de README.
import Module from "manifold-3d";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const scale = Number(flag("--scale", "1000"));
const outDir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), "spoorwegmuseum");
const mmPerMetre = 1000 / scale;

const wasm = await Module();
wasm.setup();
const { Manifold, CrossSection } = wasm;
wasm.setCircularSegments(48);

// ---------- hulpfuncties (meters) ----------
const ccw = (pts) => {
  let area = 0;
  pts.forEach(([x0, y0], i) => {
    const [x1, y1] = pts[(i + 1) % pts.length];
    area += x0 * y1 - x1 * y0;
  });
  return area > 0 ? pts : [...pts].reverse();
};
const prism = (pts, z0, z1) => Manifold.extrude(new CrossSection([ccw(pts)]), z1 - z0).translate([0, 0, z0]);
const box = (x0, x1, y0, y1, z0, z1) => Manifold.cube([x1 - x0, y1 - y0, z1 - z0]).translate([x0, y0, z0]);
// Veelhoek met punten [y, z] uitgetrokken langs X van x0 tot x1.
const profileX = (pts, x0, x1) =>
  Manifold.extrude(new CrossSection([ccw(pts)]), x1 - x0).transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, 0, 0, 1]);
// Veelhoek met punten [x, z] uitgetrokken langs Y van y0 tot y1.
const profileY = (pts, y0, y1) =>
  Manifold.extrude(new CrossSection([ccw(pts)]), y1 - y0).transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, y1, 0, 1]);
// Convexe veelhoek in plan met een dakvlak z = a x + b y + c, vanaf z0 omhoog.
const planeRoof = (pts, z0, [a, b, c]) =>
  Manifold.hull([
    ...pts.map(([x, y]) => [x, y, z0]),
    ...pts.map(([x, y]) => [x, y, a * x + b * y + c]),
  ]);
const cylinder = ([cx, cy], r, z0, z1, segments = 48) =>
  Manifold.cylinder(z1 - z0, r, r, segments).translate([cx, cy, z0]);
// Houdt van het lichaam alleen wat onder het vlak z = a x + b y + c ligt.
const below = (solid, [a, b, c]) => {
  const n = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / n, b / n, -1 / n], -c / n);
};
// Zadeldak met de nok evenwijdig aan X op v = ridgeV: twee vlakken met helling pitch
// (m per m), tot de gevels op ridgeV +- halfV; gevels aan de koppen verticaal (topgevels).
const gableX = (u0, u1, ridgeV, halfV, ridgeZ, pitch) =>
  below(
    below(box(u0, u1, ridgeV - halfV, ridgeV + halfV, BASE, ridgeZ + 1), [0, -pitch, ridgeZ + pitch * ridgeV]),
    [0, pitch, ridgeZ - pitch * ridgeV],
  );
// Zelfde met de nok evenwijdig aan Y op u = ridgeU.
const gableY = (v0, v1, ridgeU, halfU, ridgeZ, pitch) =>
  below(
    below(box(ridgeU - halfU, ridgeU + halfU, v0, v1, BASE, ridgeZ + 1), [-pitch, 0, ridgeZ + pitch * ridgeU]),
    [pitch, 0, ridgeZ - pitch * ridgeU],
  );
// Schilddak op een rechthoek met vier vlakken van gelijke helling vanaf de goot op eaveZ.
const hipRoof = (u0, u1, v0, v1, eaveZ, pitch) => {
  const rise = (pitch * Math.min(u1 - u0, v1 - v0)) / 2;
  return [
    [pitch, 0, eaveZ - pitch * u0],
    [-pitch, 0, eaveZ + pitch * u1],
    [0, pitch, eaveZ - pitch * v0],
    [0, -pitch, eaveZ + pitch * v1],
  ].reduce((solid, plane) => below(solid, plane), box(u0, u1, v0, v1, BASE, eaveZ + rise + 1));
};

const SLUG = "spoorwegmuseum";

// ---------- maten (lokaal stelsel, z = hoogte boven het maaiveld op NAP 2,9 m) ----------
const GROUND_NAP = 2.9;
const ORIGIN = [137483.05, 455450.11];
const X_AXIS = [0.390731, 0.920505]; // RD-richting 67,0 graden, langs de lange as van de hal
// Alle onderdelen beginnen op dezelfde onderkant, 0,5 m onder het maaiveld.
const BASE = -0.5;

// BAG-contouren (u, v), op 0,3 m vereenvoudigd: de hal en station Maliebaan.
const HALL_FOOTPRINT = [[89.9,28.5],[89.9,15.0],[41.1,-30.3],[26.7,-30.3],[12.2,-43.7],[-4.4,-43.7],[-4.4,-56.1],[-17.0,-56.1],[-26.3,-64.7],[-64.4,-49.4],[-81.7,-33.2],[-84.6,1.8],[-82.7,23.5],[-69.2,25.0],[-21.2,28.7]];
const STATION_FOOTPRINT = [[91.0,70.2],[121.6,70.3],[121.6,56.7],[36.3,56.9],[36.3,70.4],[66.9,70.2],[66.8,77.7],[91.0,77.7]];

// ---------- de museumhal ----------
// Hoofddak: twee vlakken z = a u + b v + c (hoogte boven het maaiveld), gefit op het DSM
// (restant 0,04 m rms op 23000 cellen): de noordhelft daalt naar de goot op v = 28 (+7,9 m),
// de zuidhelft naar de zuidwestgevel (+7,6 m op v = -30, +5,0 m op v = -60). Nok op v = 1,5 m,
// +10,25 m, helling 0,088 (5 graden).
const HALL_ROOF_NORTH = [-0.0005, -0.0886, 10.384];
const HALL_ROOF_SOUTH = [-0.0005, 0.0881, 10.118];
// Lichtstraat langs de nok: zadeldakje van 5 m breed met de nok op +11,5 m (helling 0,6),
// van u = -79,0 tot +65,6 met verticale koppen.
const LANTERN = { u0: -79.0, u1: 65.6, ridgeV: 1.5, halfV: 2.5, eaveZ: 10.0, ridgeZ: 11.5 };
// Plat afgedekte opbouwen boven het hoofddak [u0, u1, v0, v1, z]: de noordwestelijke en de
// westelijke opbouw op +10,07 m, de twee dakdozen op de westelijke op +11,6 m, de zuidelijke
// opbouw op +10,10 m en de lage verbinding daartussen op +9,0 m.
const HALL_BLOCKS = [
  [-69.4, -20.7, 3.5, 23.1, 10.07],
  [-79.0, -32.0, -26.4, -1.0, 10.07],
  [-40.5, -33.0, -13.0, -4.0, 11.6],
  [-40.5, -33.0, -25.5, -16.4, 11.6],
  [-46.3, -4.4, -56.1, -29.4, 10.1],
  [-39.3, -36.0, -29.8, -26.2, 9.0],
];

// ---------- station Maliebaan ----------
// Symmetrie-as van het entreegebouw: u = 78,95 m. Alle hoogtes boven het maaiveld.
const STATION_AXIS = 78.95;
// Twee vleugels met zadeldak: nok op v = 63,6 m, +8,82 m, goten op +6,78 m, helling 0,30
// (17 graden), topgevels aan de buitenkanten. De binnenkanten verdwijnen in het entreegebouw.
const WING = { ridgeV: 63.6, halfV: 6.8, ridgeZ: 8.82, pitch: 0.3 };
const WING_LEFT = [36.3, 73.0];
const WING_RIGHT = [84.9, 121.7];
// Entreegebouw: schilddak van vier vlakken met helling 0,40 (22 graden) vanaf de goot op
// +13,25 m; de nok ligt dwars op de vleugels op u = 78,95 m, +16,05 m, van v = 63,8 tot 70,7.
const HALL_HIP = { u0: 71.95, u1: 85.95, v0: 56.8, v1: 77.7, eaveZ: 13.25, pitch: 0.4 };
// Twee lagere zijdelen aan de voorzijde (v = 70,1 tot 77,7) met zadeldak, nok langs v,
// op u = 70,0 en 87,9 m, +14,74 m, helling 0,43 (23 graden), topgevels op v = 77,7.
const BAY = { v0: 70.1, v1: 77.7, halfU: 3.15, ridgeZ: 14.74, pitch: 0.43 };
const BAY_RIDGES = [70.0, 87.9];
// Luifel boven de ingang: plaat van 11,5 bij 5,4 m met de bovenkant op +6,2 m (AHN), 1,5 m
// dik, uitkragend vanuit de gevel (de plaat steekt 4,8 m voor de gevel uit). De onderkant is
// vlak en dus een uitkraging (OVERHANG_OK); de export vult hem op (0,08 % extra volume).
const CANOPY = { u0: 73.2, u1: 84.7, v0: 77.4, v1: 82.8, z0: 4.7, z1: 6.2 };

// Maaiveld (AHN NAP +2,7 tot +3,0 m) rond het gebouw.
const GROUND_SAMPLES = [[-70, 40], [-40, 45], [40, -45], [-90, -45]];

// ---------- gebouw ----------
const hallParts = [
  below(below(prism(HALL_FOOTPRINT, BASE, 14), HALL_ROOF_NORTH), HALL_ROOF_SOUTH),
  profileX(
    [
      [LANTERN.ridgeV - LANTERN.halfV, LANTERN.eaveZ - 0.6],
      [LANTERN.ridgeV - LANTERN.halfV, LANTERN.eaveZ],
      [LANTERN.ridgeV, LANTERN.ridgeZ],
      [LANTERN.ridgeV + LANTERN.halfV, LANTERN.eaveZ],
      [LANTERN.ridgeV + LANTERN.halfV, LANTERN.eaveZ - 0.6],
    ],
    LANTERN.u0,
    LANTERN.u1,
  ),
  ...HALL_BLOCKS.map(([u0, u1, v0, v1, z]) => box(u0, u1, v0, v1, BASE, z)),
];
const stationParts = [
  gableX(WING_LEFT[0], WING_LEFT[1], WING.ridgeV, WING.halfV, WING.ridgeZ, WING.pitch),
  gableX(WING_RIGHT[0], WING_RIGHT[1], WING.ridgeV, WING.halfV, WING.ridgeZ, WING.pitch),
  hipRoof(HALL_HIP.u0, HALL_HIP.u1, HALL_HIP.v0, HALL_HIP.v1, HALL_HIP.eaveZ, HALL_HIP.pitch),
  ...BAY_RIDGES.map((ridgeU) => gableY(BAY.v0, BAY.v1, ridgeU, BAY.halfU, BAY.ridgeZ, BAY.pitch)),
];
// ---------- reliëf in de plaatselijke gevelassen ----------
// De achterkant van de nis ligt lager. Daardoor steunt ook de kruin
// van een rondboog bij 1:1000, zonder vlak plafond boven het venster.
const union = (pieces) => Manifold.union(pieces);
const cut = (part, tools) => part.subtract(union(tools));
const seq = (count, fn) => Array.from({ length: count }, (_, i) => fn(i));
function facade(a, b) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    length = Math.hypot(dx, dy);
  const place = (s) => s.rotate([0, 0, (Math.atan2(dy, dx) * 180) / Math.PI]).translate([...a, 0]);
  // Gezien vanaf +Y in de lokale assen.
  function niche(x, w, lo, hi, rise = 0, d = 0.39) {
    return place(
      Manifold.hull(
        [
          [-d, 0],
          [0.45, 1.05],
        ].flatMap(([y, dz]) => [
          [x - w / 2, y, lo],
          [x + w / 2, y, lo],
          ...seq(rise ? 13 : 2, (i) => {
            const angle = (Math.PI * i) / (rise ? 12 : 1);
            return [x + (w / 2) * Math.cos(angle), y, hi - rise + rise * Math.sin(angle) + dz];
          }),
        ]),
      ),
    );
  }
  const course = (z, reach = 0.38, thickness = 0.32) =>
    place(
      profileX(
        [
          [-0.3, z - 0.07],
          [reach, z + reach + 0.39],
          [reach, z + reach + 0.39 + thickness],
          [-0.3, z + reach + 0.39 + thickness],
        ],
        0,
        length,
      ),
    );
  return { length, niche, course, place };
}
// Trechtervormige kapitelen dragen de kap in twee richtingen.
// Alle vier de zijden groeien per laag minder dan de laaghoogte.
function colonnade(x0, x1, y0, y1, n, m, z, top, leg = 1.18) {
  const dx = (x1 - x0) / n,
    dy = (y1 - y0) / m;
  const neck = z - (Math.max(dx, dy) - leg) * 0.55;
  return union([
    box(x0, x1, y0, y1, z, top),
    ...seq(n, (i) =>
      seq(m, (j) => {
        const x = x0 + i * dx,
          y = y0 + j * dy;
        const post = box(
          x + (dx - leg) / 2,
          x + (dx + leg) / 2,
          y + (dy - leg) / 2,
          y + (dy + leg) / 2,
          BASE,
          neck,
        );
        const head = Manifold.hull([
          box(
            x + (dx - leg) / 2,
            x + (dx + leg) / 2,
            y + (dy - leg) / 2,
            y + (dy + leg) / 2,
            neck - 0.09,
            neck,
          ),
          box(x, x + dx, y, y + dy, z, z + 0.08),
        ]);
        return union([post, head]);
      }),
    ).flat(),
  ]);
}
const wall = (parts, ring) => Manifold.intersection([union(parts), prism(ring, BASE - 1, 60)]);

// ---------- Maliebaanstation ----------
const station = wall(stationParts, STATION_FOOTPRINT);
const ornament = [],
  openings = [];
const front = facade([0, 77.7], [1, 77.7]);
for (const x of [70, 75.45, 78.95, 82.45, 87.9]) {
  openings.push(
    front.niche(x, 2.25, Math.abs(x - STATION_AXIS) < 4 ? 0.03 : 1, 4.55, 1.12),
    front.niche(x, 2.03, 6.72, 10.43, 1.01),
  );
}
// Op de gevel een cirkel, in de diepte versmalt de uitsparing
// onder 40 graden zodat de bovenzijde zichzelf draagt.
const oculus = (x, y, z, r) =>
  Manifold.cylinder(0.58, r - 0.43, r + 0.29, 24)
    .rotate([-90, 0, 0])
    .translate([x, y - 0.35, z]);
for (const x of BAY_RIDGES) openings.push(oculus(x, 77.7, 13.27, 0.68));
for (const x of [67.45, 72.7, 85.2, 90.45]) ornament.push(box(x - 0.51, x + 0.51, 77.39, 78, BASE, 12.2));
const centralLintel = facade([66.9, 77.7], [91, 77.7]);
ornament.push(centralLintel.course(5.03, 0.28), centralLintel.course(11.45, 0.29, 0.47));
for (const [a, b] of [
  [
    [36.3, 70.4],
    [66.9, 70.2],
  ],
  [
    [91, 70.2],
    [121.6, 70.3],
  ],
]) {
  const f = facade(a, b);
  for (let i = 0; i < 8; i++) openings.push(f.niche(((i + 0.5) * f.length) / 8, 2.05, 0.95, 4.36, 1.02));
  ornament.push(f.course(5.18, 0.34, 0.45), f.place(box(0, f.length, -0.23, 0.25, BASE, 0.74)));
}
for (const x of [36.3, 121.6]) {
  const f = facade(
    ...(x < 70
      ? [
          [x, 56.9],
          [x, 70.4],
        ]
      : [
          [x, 70.3],
          [x, 56.7],
        ]),
  );
  for (const t of [0.22, 0.5, 0.78]) openings.push(f.niche(f.length * t, 2, 1.05, 4.52, 1));
  openings.push(f.niche(6.7, 1.35, 6.23, 6.93, 0.65));
}
const back = facade([121.6, 56.8], [36.3, 56.8]);
for (let i = 0; i < 22; i++)
  openings.push(back.niche(((i + 0.5) * 85.3) / 22, 2.12, i % 3 === 0 ? 0.8 : 1.65, 4.49, 1));
for (const x of [74.9, 78.95, 83]) openings.push(back.niche(121.6 - x, 2.17, 8.52, 11.38, 1.08));
for (const x of [71.95, 85.95]) {
  const side = facade(
    ...(x < 80
      ? [
          [x, 56.8],
          [x, 70],
        ]
      : [
          [x, 70],
          [x, 56.8],
        ]),
  );
  for (const s of [2.28, 6.6, 10.92]) openings.push(side.niche(s, 2.05, 9.52, 11.61, 0.98));
}
const porch = colonnade(CANOPY.u0, CANOPY.u1, 77.52, CANOPY.v1, 4, 1, CANOPY.z0, CANOPY.z1, 1.12);
// Het uurwerk in de balustrade van de luifel, vereenvoudigd tot een medaillon.
const clock = Manifold.cylinder(1.13, 1.12, 1.12, 24).rotate([-90, 0, 0]).translate([78.95, 81.67, 6.17]);
const dial = oculus(78.95, 82.8, 6.17, 0.71);
const portico = union([porch, clock]).subtract(dial);
// Kap boven het eerste perron, met doorgaande verhoogde glazen nok.
const platform = union([
  box(-7.8, 122.4, 48.94, 56.95, BASE, 0.89),
  box(-7.8, 36.64, 56.6, 62.76, BASE, 0.89),
  colonnade(-7.8, 122.4, 49.12, 56.95, 24, 2, 5.47, 6.51),
  colonnade(-7.8, 36.64, 56.6, 62.76, 8, 1, 5.47, 6.51),
  profileX(
    [
      [53.3, 6.38],
      [54.95, 7.66],
      [56.6, 6.38],
    ],
    -7.8,
    122.4,
  ),
]);
const headhouse = union([cut(station, openings), ...ornament, portico, platform]);

// ---------- Museumhal ----------
// Gevelritme langs élke zijde van de geknikte hal. Het dak volgt het
// oorspronkelijke AHN-profiel, inclusief de vlakkere techniekvolumes.
const hallCuts = [];
for (let i = 0; i < HALL_FOOTPRINT.length; i++) {
  const a = HALL_FOOTPRINT[(i + 1) % HALL_FOOTPRINT.length],
    b = HALL_FOOTPRINT[i];
  const f = facade(b, a);
  if (i === 0) continue; // open aanbouw onder doorlopend vlak
  const n = Math.max(1, Math.round(f.length / 5.45));
  for (let j = 0; j < n; j++) {
    const s = (j + 0.5) / n,
      v = b[1] + (a[1] - b[1]) * s;
    const high = Math.min(6.24, 8.32 - 0.089 * Math.abs(v));
    const door = (i === 14 && [2, 3, 14, 17].includes(j)) || (i === 10 && j === 3) || (i === 1 && j === 4);
    hallCuts.push(f.niche(f.length * s, f.length / n - 1.28, door ? 0.08 : 1.04, high, 0, 0.4));
  }
}
// De kap aan de noordoostkop loopt nog 33 m door boven de opstelsporen.
const extension = Manifold.intersection([
  colonnade(89.68, 123.45, 16.05, 29.4, 6, 3, 6.62, 9.5, 1.25),
  below(box(89.6, 124, 16, 30, BASE - 1, 10), HALL_ROOF_NORTH),
]);
const roofLights = [];
for (let i = 0; i < 24; i++) {
  const u = -77.5 + 5.88 * i;
  for (const v of [-1.6, 4.6]) roofLights.push(box(u, u + 4.72, v - 0.62, v + 0.62, 9.42, 10.7));
}
const shed = union([cut(wall(hallParts, HALL_FOOTPRINT), hallCuts), extension, ...roofLights]);
// ---------- Buitenterrein en dienstgebouwen ----------
function cabins(length, width, height, pitch, count) {
  const block = gableX(-length / 2, length / 2, 0, width / 2, height, pitch);
  const cuts = [];
  for (const sign of [-1, 1]) {
    const f = facade([0, (sign * width) / 2], [sign, (sign * width) / 2]);
    for (let i = 0; i < count; i++)
      cuts.push(
        f.niche(
          -length / 2 + ((i + 0.5) * length) / count,
          1.53,
          i === 0 ? 0.1 : 1.04,
          height - (width / 2) * pitch - 1.11,
          0.41,
        ),
      );
    const end = facade([(sign * length) / 2, 0], [(sign * length) / 2, -sign]);
    cuts.push(end.niche(0, 1.67, 0.08, height - (width / 2) * pitch - 1.05, 0.64));
  }
  return cut(block, cuts);
}
const at = (s, x, y, angle = 0) => s.rotate([0, 0, angle]).translate([x, y, 0]);
// De losse woning aan de zuidkant van de draaischijf.
const house = at(
  union([cabins(12.1, 7.73, 7.52, 0.65, 4), box(1.7, 2.95, 0.7, 1.9, 5, 8.35)]),
  -115.24,
  9.7,
  -52.6,
);
const pit = [-97.72, -0.62];
const table = union([
  cylinder(pit, 11.38, BASE, 0.54, 72),
  cylinder(pit, 11.38, BASE, 1.16, 72).subtract(cylinder(pit, 10.36, BASE - 0.3, 2, 72)),
  at(box(-10.56, 10.56, -1.69, 1.69, BASE, 1.42), ...pit, -18),
  at(box(5.52, 8.33, 1.4, 3.54, 0.34, 3.48), ...pit, -18),
]);
// Seinhuis T. De bedieningsruimte rust op een smallere gemetselde voet.
const signalCuts = [];
for (const s of [-1, 1]) {
  const side = facade([0, 2.2 * s], [s, 2.2 * s]);
  for (const x of [-2.4, 0, 2.4]) signalCuts.push(side.niche(x, 1.43, 4.68, 6.42));
  const end = facade([s * 3.65, 0], [s * 3.65, -s]);
  for (const x of [-1.04, 1.04]) signalCuts.push(end.niche(x, 1.1, 4.68, 6.42));
  signalCuts.push(facade([0, s * 1.72], [s, s * 1.72]).niche(0, 1.28, 0.65, 2.32, 0.42));
}
const signal = at(
  cut(
    union([
      box(-3.17, 3.17, -1.72, 1.72, BASE, 3.47),
      Manifold.hull([box(-3.17, 3.17, -1.72, 1.72, 3.21, 3.36), box(-3.65, 3.65, -2.2, 2.2, 3.95, 4.1)]),
      gableX(-3.65, 3.65, 0, 2.2, 8.68, 0.56).intersect(box(-4, 4, -3, 3, 4, 9)),
      // Trap met dicht traplichaam op kaartschaal
      profileY(
        [
          [-3.29, BASE],
          [3.46, BASE],
          [3.46, 0.31],
          [-2.23, 4.15],
          [-3.29, 4.15],
        ],
        -3.23,
        -1.44,
      ),
    ]),
    signalCuts,
  ),
  169.55,
  4.86,
  22.4,
);

// Oplopende bouwhoogten naast de noordvleugel van het station.
const annexe = wall(
  [
    box(146, 167, 57, 84, BASE, 4.01),
    box(147, 167, 61, 81, BASE, 4.9),
    box(146, 159, 61.1, 71.69, BASE, 7.46),
    box(158.25, 166.1, 61.1, 75.4, BASE, 10.46),
  ],
  [
    [147.6, 69.1],
    [147.7, 57.7],
    [166.1, 57.6],
    [166, 75.2],
    [159.7, 79.9],
    [157.6, 79.9],
    [157.6, 81],
    [152.6, 80.9],
    [152.6, 82.9],
    [150.1, 83],
    [149.9, 71.6],
    [147.6, 71.6],
    [147.6, 70.3],
    [146.5, 70.3],
    [146.5, 69.1],
  ],
);
const serviceCuts = [];
for (const [a, b, n, top] of [
  [[166.1, 57.6], [147.7, 57.7], 6, 2.91],
  [[166, 75.2], [166.1, 61.1], 4, 8.8],
  [[147.7, 61.1], [147.6, 69.1], 2, 5.97],
  [[147.6, 71.6], [158.25, 71.6], 3, 6.12],
  [[166.1, 61.1], [158.25, 61.1], 2, 9.04],
  [[158.25, 61.1], [147.7, 61.1], 3, 6.26],
]) {
  const f = facade(a, b);
  for (let i = 0; i < n; i++)
    serviceCuts.push(
      f.niche(((i + 0.5) * f.length) / n, 1.84, top > 8 ? 5.18 : top > 5 ? 3.14 : 0.16, top, 0.64),
    );
}
const outbuildings = union([
  cut(annexe, serviceCuts),
  at(cabins(8.15, 5.12, 5.09, 0.46, 3), 138.12, 68.71),
  at(cabins(10.21, 6.56, 8.47, 0.66, 3), 142.58, 79.57, 52.7),
  cut(
    box(130.2, 143.8, 57.55, 61.2, BASE, 4.02),
    seq(4, (i) => facade([143.8, 57.55], [130.2, 57.55]).niche(1.7 + 3.4 * i, 2, 0.28, 2.83)),
  ),
]);
// Waaiergebouw bij het smalspoor, met het lagere gebogen front.
const fanRing = [
  [27.5, -89.1],
  [32.5, -69.7],
  [30.1, -69.9],
  [32.5, -64.9],
  [25.1, -63.8],
  [18.3, -64.4],
  [12, -66.5],
  [6.4, -69.7],
  [5.6, -68.6],
  [1.9, -71.4],
  [3, -72.9],
  [-1, -78.1],
  [6.1, -79],
  [4.2, -80.4],
  [10.3, -81.1],
  [7.9, -85.5],
  [22.3, -88.1],
  [21.9, -90.2],
  [24.5, -90.6],
  [24.9, -88.6],
];
const fanCuts = [];
for (let i = 3; i < 7; i++) {
  const f = facade(fanRing[i + 1], fanRing[i]);
  for (const s of [0.26, 0.74]) fanCuts.push(f.niche(s * f.length, 1.95, 0.26, 2.4));
}
const fan = union([
  cut(prism(fanRing, BASE, 3.34), fanCuts),
  prism(
    [
      [27.5, -89.1],
      [32.4, -69.9],
      [25, -67],
      [17, -68.4],
      [9.2, -72],
      [10.3, -81.1],
      [7.9, -85.5],
    ],
    BASE,
    4.74,
  ),
  // Schuine dakligger boven het waaiervormige grondplan.
  at(
    profileY(
      [
        [-11, 4.49],
        [11, 4.49],
        [11, 5.45],
        [-11, 7.28],
      ],
      -0.57,
      0.57,
    ),
    18.6,
    -77.7,
    41.8,
  ),
]);

// ---------- Eilandperron en museummaterieel ----------
// Een rijtuig heeft een bol dak, verdiept vensterlint en ingesprongen koppen.
function coach(length) {
  const half = length / 2;
  const body = profileX(
    [
      [-1.53, BASE],
      [1.53, BASE],
      [1.53, 3.23],
      [1.17, 3.69],
      [0.51, 3.91],
      [-0.51, 3.91],
      [-1.17, 3.69],
      [-1.53, 3.23],
    ],
    -half,
    half,
  );
  const windows = [];
  for (const s of [-1, 1]) {
    const side = facade([0, s * 1.53], [s, s * 1.53]);
    const n = Math.floor(length / 2.39);
    for (let i = 0; i < n; i++)
      windows.push(side.niche(((i + 0.5) * length) / n - half, 1.42, i === 0 ? 0.61 : 1.51, 2.41, 0, 0.32));
    windows.push(facade([s * half, 0], [s * half, -s]).niche(0, 1.12, 0.42, 2.36));
  }
  return cut(body, windows);
}
const engine = union([
  box(-7.3, 7.3, -1.47, 1.47, BASE, 1.5),
  profileX(
    [
      [-1, 1.32],
      [1, 1.32],
      [1.26, 1.78],
      [1.26, 2.61],
      [0.87, 3.05],
      [0, 3.34],
      [-0.87, 3.05],
      [-1.26, 2.61],
      [-1.26, 1.78],
    ],
    -4.1,
    6.99,
  ),
  cut(
    gableX(-7.24, -3.55, 0, 1.57, 4.36, 0.27),
    [-1, 1].map((s) => facade([0, s * 1.57], [s, s * 1.57]).niche(-5.3 * s, 1.72, 1.91, 3.04)),
  ),
  cylinder([5.84, 0], 0.63, 2.31, 4.69, 16),
  cylinder([0.74, 0], 0.78, 2.61, 3.9, 16),
]);
const island = box(-7.12, 192.05, 38.94, 45.46, BASE, 0.9);
// Verbreed spoorbed op de hartlijn. De sporen van het reguliere
// treinverkeer en de doorgang bij de entree blijven vrij.
const track = (u, v, endU, endV) => {
  const d = Math.hypot(endU - u, endV - v);
  return at(
    profileX(
      [
        [-1.28, BASE],
        [1.28, BASE],
        [1.28, 0.19],
        [0.94, 0.58],
        [-0.94, 0.58],
        [-1.28, 0.19],
      ],
      0,
      d,
    ),
    u,
    v,
    (Math.atan2(endV - v, endU - u) * 180) / Math.PI,
  );
};
const rollingStock = union([
  track(-5, 36.41, 188.4, 36.41),
  track(-56.81, 31.26, -14.5, 36.76),
  track(101, 31.98, 166, 31.98),
  track(91.4, 3.72, 124.4, 3.72),
  track(93, 8, 134, 12.02),
  track(93, -11.07, 157, 3.85),
  island,
  ...[11, 36, 61, 91, 116, 146, 171].map((x) => at(coach(23.62), x, 36.41)),
  at(coach(21.3), -46.01, 32.65, 7.4),
  at(engine, -26.48, 35.22, 7.4),
  at(coach(22.84), 121.61, 31.98),
  at(coach(19.73), 144.38, 31.98),
  at(engine, 102.2, 3.72),
  at(coach(22.48), 113.44, 10, 5.6),
  at(coach(22.44), 113.53, -6.29, 13.12),
  at(coach(22.44), 136.61, -0.95, 13.12),
]);

const nodes = [
  ["building:maliebaanstation", headhouse],
  ["building:museumhal", shed],
  ["building:draaischijf-en-woning", union([table, house])],
  ["building:waaiergebouw", fan],
  ["building:dienstgebouwen", outbuildings],
  ["building:seinhuis", signal],
  ["building:eilandperron-en-materieel", rollingStock],
];
const all = union(nodes.map(([, s]) => s));

const META = {
  name: "Het Spoorwegmuseum",
  origin: ORIGIN,
  xAxis: X_AXIS,
  groundOffsetMetres: 0,
  groundSamplePoints: GROUND_SAMPLES,
  replacesBuildings: ["0344100000128112", "0344100000028153", "0344100000139683", "0344100000016317", "0344100000131710", "0344100000101995", "0344100000109056", "0344100000041469"],

  description:
    "Het Maliebaanstation met rondboogvensters, klok, gedragen luifel en perronkap, de grote museumhal met lichtstraat en spoorkap, eilandperron met museummaterieel, draaischijf met woning, seinhuis, waaiergebouw en dienstgebouwen. De watertoren blijft een apart landmark. Afmetingen en oriëntatie in meters langs de as van het emplacement.",
  realWorld: {"hallM": [208, 94], "hallRoofM": [5.0, 11.6], "stationM": [86, 26], "platformRoofM": [130.2, 13.64], "stationRoofM": [6.8, 16.05], "groundNapM": 2.9, "baseM": -0.5},
  sources: [
      "https://commons.wikimedia.org/wiki/File:The_Spoorwegmuseum_(Railway_Museum)_main_building.jpg",
      "https://commons.wikimedia.org/wiki/File:Voorgevel_-_Utrecht_-_20212474_-_RCE.jpg",
      "https://www.spoorwegmuseum.nl/ontdek/nu-in-het-museum/werkterrein-utrecht-maliebaan/",
      "https://www.spoorwegmuseum.nl/ontdek/nu-in-het-museum/draaischijf/",
      "PDOK BAG WFS v2_0 en AHN DSM 0,5 m, uitsnede RD 137340,455300 – 137640,455750, 14 december 2026",
      "https://nl.wikipedia.org/wiki/Spoorwegmuseum_%28Utrecht%29",
      "PDOK BAG panden 0344100000128112 en 0344100000028153, EPSG:28992",
      "PDOK AHN DSM/DTM 0,25 en 0,5 m via WCS: de dakvlakken, nok- en goothoogtes en het maaiveld",
      "PDOK luchtfoto (Actueel_orthoHR)"
  ],
};

// ---------- controles ----------
const parts = nodes;
for (const [name, solid] of parts) if (solid.status() !== "NoError") throw new Error(`${name}: ${solid.status()}`);
for (const [name, solid] of parts) {
  // Geen vlak boven de onderkant mag vlakker dan 45 graden naar beneden wijzen.
  const mesh = solid.getMesh();
  const v = mesh.vertProperties;
  const s = mesh.numProp;
  let worst = 0;
  let steep = 0;
  for (let t = 0; t < mesh.triVerts.length; t += 3) {
    const p = [0, 1, 2].map((k) => [0, 1, 2].map((ax) => v[mesh.triVerts[t + k] * s + ax]));
    if (Math.max(...p.map((q) => q[2])) < BASE + 1e-6) continue;
    const e1 = p[1].map((c, i) => c - p[0][i]);
    const e2 = p[2].map((c, i) => c - p[0][i]);
    const nv = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const len = Math.hypot(...nv);
    if (len > 1e-9 && nv[2] < -Math.SQRT1_2 * len - 1e-9 && len / 2 > 1e-4) {
      const z = Math.min(...p.map((q) => q[2]));
      if (!steep) console.warn(`${name}: ondervlak op z ${z.toFixed(2)} bij ${p[0].map((c) => c.toFixed(1))} (${(len / 2).toFixed(2)} m2)`);
      worst = Math.max(worst, len / 2);
      steep++;
    }
  }
  if (steep) {
    console.warn(`${name}: ${steep} driehoeken hangen steiler dan 45 graden (grootste ${worst.toFixed(2)} m2)`);
    throw new Error(`${name}: ondervlakken onder 45 graden`);
  }
  const bb = solid.boundingBox();
  if (Math.abs(bb.min[2] - BASE) > 1e-6) throw new Error(`${name}: onderkant op ${bb.min[2]}`);
  // Rondgang via Float32 (zoals een slicer of de export de mesh inleest): moet gesloten blijven.
  const count = mesh.vertProperties.length / s;
  const flat = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) for (let a = 0; a < 3; a++) flat[i * 3 + a] = v[i * s + a];
  const round = new Manifold(new wasm.Mesh({ numProp: 3, vertProperties: flat, triVerts: mesh.triVerts }));
  const dv = Math.abs(round.volume() - solid.volume()) / solid.volume();
  if (round.status() !== "NoError" || round.genus() !== solid.genus() || dv > 0.002) {
    throw new Error(`${name}: rondgang via Float32: status ${round.status()}, genus ${round.genus()} tegenover ${solid.genus()}, volume ${(dv * 100).toFixed(2)}% anders`);
  }
}

// Losse delen van het model (genus onder 0 betekent meer dan ��n stuk).
if (argv.includes("--components")) {
  for (const [name, solid] of parts) {
    for (const piece of solid.decompose()) {
      const b = piece.boundingBox();
      console.log(name, "stuk", piece.volume().toFixed(1), "m3", b.min.map((c) => c.toFixed(1)), b.max.map((c) => c.toFixed(1)));
    }
  }
}

// ---------- STL-export ----------
function toStl(manifold, label) {
  const mesh = manifold.getMesh();
  const v = mesh.vertProperties;
  const tri = mesh.triVerts;
  const stride = mesh.numProp;
  const count = tri.length / 3;
  const buffer = Buffer.alloc(84 + count * 50);
  buffer.write(label.slice(0, 79), 0, 80, "ascii");
  buffer.writeUInt32LE(count, 80);
  let offset = 84;
  for (let t = 0; t < count; t++) {
    const p = [0, 1, 2].map((k) => {
      const i = tri[t * 3 + k] * stride;
      return [v[i] * mmPerMetre, v[i + 1] * mmPerMetre, v[i + 2] * mmPerMetre];
    });
    const u = p[1].map((c, i) => c - p[0][i]);
    const w = p[2].map((c, i) => c - p[0][i]);
    const n = [
      u[1] * w[2] - u[2] * w[1],
      u[2] * w[0] - u[0] * w[2],
      u[0] * w[1] - u[1] * w[0],
    ];
    const len = Math.hypot(...n) || 1;
    for (const value of [...n.map((c) => c / len), ...p[0], ...p[1], ...p[2]]) {
      buffer.writeFloatLE(value, offset);
      offset += 4;
    }
    buffer.writeUInt16LE(0, offset);
    offset += 2;
  }
  return { buffer, triangles: count };
}

// ---------- GLB-export (glTF 2.0, meters, Y omhoog) ----------
function toGlb(namedParts, generator) {
  const chunks = [];
  let byteLength = 0;
  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const gltfNodes = [];
  const pushView = (typedArray, target) => {
    const bytes = Buffer.from(
      typedArray.buffer,
      typedArray.byteOffset,
      typedArray.byteLength,
    );
    const padded = Buffer.concat([bytes, Buffer.alloc((4 - (bytes.length % 4)) % 4)]);
    bufferViews.push({
      buffer: 0,
      byteOffset: byteLength,
      byteLength: bytes.length,
      target,
    });
    chunks.push(padded);
    byteLength += padded.length;
    return bufferViews.length - 1;
  };
  for (const [name, solid] of namedParts) {
    // Vertexnormalen met scherpe randen boven 40 graden; getMesh() levert ze
    // als properties 3..5, al meegedraaid met de toegepaste transformaties.
    const mesh = solid.calculateNormals(0, 40).getMesh();
    const stride = mesh.numProp;
    const count = mesh.vertProperties.length / stride;
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < count; i++) {
      const v = mesh.vertProperties;
      // Z omhoog (model) naar Y omhoog (glTF): (x, y, z) -> (x, z, -y).
      const p = [v[i * stride], v[i * stride + 2], -v[i * stride + 1]];
      const n =
        stride >= 6
          ? [v[i * stride + 3], v[i * stride + 5], -v[i * stride + 4]]
          : [0, 1, 0];
      for (let a = 0; a < 3; a++) {
        positions[i * 3 + a] = p[a];
        normals[i * 3 + a] = n[a];
        min[a] = Math.min(min[a], p[a]);
        max[a] = Math.max(max[a], p[a]);
      }
    }
    const indices = Uint32Array.from(mesh.triVerts);
    const positionView = pushView(positions, 34962);
    const normalView = pushView(normals, 34962);
    const indexView = pushView(indices, 34963);
    accessors.push(
      { bufferView: positionView, componentType: 5126, count, type: "VEC3", min, max },
      { bufferView: normalView, componentType: 5126, count, type: "VEC3" },
      { bufferView: indexView, componentType: 5125, count: indices.length, type: "SCALAR" },
    );
    const base = accessors.length - 3;
    meshes.push({
      name,
      primitives: [
        { attributes: { POSITION: base, NORMAL: base + 1 }, indices: base + 2, mode: 4 },
      ],
    });
    gltfNodes.push({ name, mesh: meshes.length - 1 });
  }
  const json = Buffer.from(
    JSON.stringify({
      asset: { version: "2.0", generator },
      scene: 0,
      scenes: [{ nodes: gltfNodes.map((_, i) => i) }],
      nodes: gltfNodes,
      meshes,
      buffers: [{ byteLength }],
      bufferViews,
      accessors,
    }),
  );
  const jsonPadded = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(chunks);
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + 8 + jsonPadded.length + 8 + bin.length, 8);
  const chunkHeader = (length, type) => {
    const b = Buffer.alloc(8);
    b.writeUInt32LE(length, 0);
    b.writeUInt32LE(type, 4);
    return b;
  };
  return Buffer.concat([
    header,
    chunkHeader(jsonPadded.length, 0x4e4f534a),
    jsonPadded,
    chunkHeader(bin.length, 0x004e4942),
    bin,
  ]);
}

await mkdir(outDir, { recursive: true });
const report = {};
for (const [name, solid] of parts) {
  const bb = solid.boundingBox();
  report[name] = {
    status: solid.status(),
    genus: solid.genus(),
    triangles: solid.numTri(),
    volumeM3: +solid.volume().toFixed(1),
    sizeM: [0, 1, 2].map((i) => +(bb.max[i] - bb.min[i]).toFixed(2)),
    xRange: [+bb.min[0].toFixed(2), +bb.max[0].toFixed(2)],
    yRange: [+bb.min[1].toFixed(2), +bb.max[1].toFixed(2)],
    zRange: [+bb.min[2].toFixed(2), +bb.max[2].toFixed(2)],
  };
}
const glbFile = path.join(outDir, `${SLUG}.glb`);
await writeFile(glbFile, toGlb(parts, `NederPrint generate-${SLUG}.mjs (manifold-3d)`));
report.glb = { file: glbFile, parts: parts.map(([name]) => name) };

// Splits alleen de losse print in twee bestanden voor een bed van 256 mm.
const printFiles = [];
for (const [suffix, group] of [
  ["", nodes.slice(0, 4)],
  ["-emplacement", nodes.slice(4)],
]) {
  const file = SLUG + suffix + "-1-" + scale + ".stl";
  const printSolid = union(group.map(([, s]) => s)).translate([0, 0, -BASE]);
  const { buffer, triangles } = toStl(printSolid, "NederPrint Utrecht 1:" + scale + " mm Z-up");
  const b = printSolid.boundingBox();
  report[file] = { triangles, sizeMm: b.max.map((v, i) => +((v - b.min[i]) * mmPerMetre).toFixed(2)) };
  await writeFile(path.join(outDir, file), buffer);
  printFiles.push(file);
}

const abb = all.boundingBox();
await writeFile(
  path.join(outDir, `${SLUG}.json`),
  JSON.stringify(
    {
      name: META.name,
      file: `${SLUG}.glb`,
      unitsPerMetre: 1,
      className: "building",
      crs: "EPSG:28992",
      origin: META.origin,
      xAxis: META.xAxis,
      groundOffsetMetres: META.groundOffsetMetres ?? 0,
      ...(META.groundSamplePoints ? { groundSamplePoints: META.groundSamplePoints } : {}),
      ...(META.replacesBuildings?.length ? { replacesBuildings: META.replacesBuildings.map((id) => `NL.IMBAG.Pand.${id}`) } : {}),
      description: META.description,
      printFiles,
      realWorld: {
        lengthM: +(abb.max[0] - abb.min[0]).toFixed(2),
        widthM: +(abb.max[1] - abb.min[1]).toFixed(2),
        highestPointM: +abb.max[2].toFixed(2),
        ...META.realWorld,
      },
      sources: META.sources,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify(report, null, 2));
