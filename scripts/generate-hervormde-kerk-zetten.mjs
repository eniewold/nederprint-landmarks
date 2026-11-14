// Hervormde Kerk Zetten (Kerkstraat 11, rijksmonument 36761): veertiende-eeuwse
// westtoren met leien achtkante spits op een vierkante voet, het vijftiende-eeuwse
// koor met driezijdige sluiting onder één doorgaand zadeldak met het schip, en de
// zuidelijke uitbreiding van 1911-1912: een brede dwarsvleugel met een eigen
// nok haaks op het schip, een schild naar het zuiden met twee topgevels ervoor,
// een lager oostdeel met de ingangsgevel aan de Kerkstraat, plus de lage aanbouw
// met schilddak tegen de zuidkant van de toren en een platte aanbouw aan de noordzijde.
//
// Gebouwstelsel: +X (u) langs de nok van het schip naar het koor (6,6 graden ten
// noorden van oost, gemeten langs de noordgevel), +Y (v) naar het noorden; z = 0
// op het maaiveld NAP +9,10 m. Maten uit BAG-pand 1734101000027725 (contour) en de
// 3D BAG (LoD2.2-dakvlakken), gecontroleerd tegen AHN dsm_05m; toren- en
// gevelopeningen uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale, Manifold, CrossSection, ccw } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "hervormde-kerk-zetten";
const B = -0.3;
const GROUND_NAP = 9.1;
const ORIGIN = [177620.0, 437900.0];
const AXIS_DEG = 6.6;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 40) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Dakvlak dat vanaf de gootlijn p0→p1 (veelhoek linksom, binnenkant links) met helling s oploopt.
const eavePlane = ([x0, y0], [x1, y1], zEave, s) => {
  const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  return [s * nx, s * ny, zEave - s * (x0 * nx + y0 * ny)];
};

// ---------- hoofdmaten (m boven maaiveld) ----------
const EAVE = 7.7; // goot schip, koor en dwarsvleugel (NAP +16,8)
const RIDGE = 13.8; // nok schip en dwarsvleugel (NAP +22,9)
const NAVE_S = 1.452; // 55,4 graden: (RIDGE - EAVE) / 4,2
const WING_S = 1.143; // 48,8 graden: (RIDGE - EAVE) / 5,34
const HIP_S = 1.446; // zuidschild van de dwarsvleugel
const TOWER = { u0: -9.2, u1: -3.2, v0: 1.78, v1: 7.78, eave: 17.8, octTop: 19.5, tip: 26.8 };

// ---------- schip en koor: één zadeldak, driezijdige koorsluiting ----------
const naveChoirPoly = [[-4.2, 0], [17.2, 0], [20.3, 2.25], [20.3, 6.15], [17.2, 8.4], [-4.2, 8.4]];
const naveChoir = roofed(naveChoirPoly, naveChoirPoly.slice(0, 5).map((p, i) => eavePlane(p, naveChoirPoly[i + 1], EAVE, NAVE_S)));

// ---------- dwarsvleugel 1911: nok op u = 1,5, schild naar het zuiden, lager oostdeel ----------
const Pw = [WING_S, 0, EAVE + WING_S * 3.84]; // westdakvlak, goot op u = -3,84
const Pe = [-WING_S, 0, EAVE + WING_S * 6.84]; // oostdakvlak, goot op u = 6,84, loopt door tot de oostgevel
const hip = [0, HIP_S, RIDGE + HIP_S * 1.9]; // schild vanaf het nokeinde op v = -1,9
const wing = roofed(rect(-3.84, -6.4, 10.05, 4.2), [Pw, Pe, hip]);
// Twee topgevels aan de zuidgevel, elk 5,34 m breed met de helling van de vleugel.
const gable1 = roofed(rect(-3.84, -6.4, 1.5, -1.9), [[WING_S, 0, EAVE + WING_S * 3.84 - 0.02], [-WING_S, 0, EAVE + WING_S * 1.5]]);
const gable2 = roofed(rect(1.5, -6.4, 6.84, -1.9), [[WING_S, 0, EAVE - WING_S * 1.5], [-WING_S, 0, EAVE + WING_S * 6.84 - 0.02]]);
// Ingangsgevel aan de Kerkstraat: dwars zadeldak (nok v = -3,2, NAP +17,5) tegen het oostdakvlak.
const eastGable = roofed(rect(6.0, -5.56, 10.05, -0.93), [[0, 1.5, 8.4 + 1.5 * 3.2], [0, -1.5, 8.4 - 1.5 * 3.2]]);

// ---------- toren met vierkante voet en achtkante naald ----------
const tc = [(TOWER.u0 + TOWER.u1) / 2, (TOWER.v0 + TOWER.v1) / 2];
const tHalf = (TOWER.u1 - TOWER.u0) / 2;
const shaft = prism(rect(TOWER.u0, TOWER.v0, TOWER.u1, TOWER.v1), B, TOWER.eave);
const oct = (rc, z) => Array.from({ length: 8 }, (_, k) => [tc[0] + rc * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), tc[1] + rc * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z]);
const square = (h, z) => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => [tc[0] + a, tc[1] + b, z]);
const skirt = hull([...square(tHalf, TOWER.eave - 0.05), ...oct(2.0, TOWER.octTop)]);
const needle = hull([...oct(2.0, TOWER.octTop - 0.05), [tc[0], tc[1], TOWER.tip]]);

// ---------- aanbouwen ----------
// Lage aanbouw zuid van de toren: schilddak (45 graden) met goot NAP +11,9, nok NAP +15,0.
const annex = roofed(rect(-8.3, -4.7, -3.7, 1.78), [[0, 1, 2.8 + 4.7], [0, -1, 2.8 + 1.5], [1, 0, 2.8 + 8.3]]);
// Platte aanbouw tegen de noordgevel (dak NAP +11,65).
const northAnnex = prism(rect(5.87, 8.3, 10.15, 10.73), B, 2.55);

// ---------- steunberen: twee geledingen met schuine afdekkingen van 45 graden ----------
const buttress = ([x, y], [dx, dy], w, d, h1, h2) => {
  const prof = [[-0.3, B], [d, B], [d, h1], [0.5 * d, h1 + 0.5 * d], [0.5 * d, h2], [-0.3, h2 + 0.5 * d + 0.3]];
  const m = Manifold.extrude(new CrossSection([ccw(prof)]), w).translate([0, 0, -w / 2]).rotate([90, 0, 0]);
  return m.rotate([0, 0, (Math.atan2(dy, dx) * 180) / Math.PI]).translate([x, y, 0]);
};
const unit = (a, b) => { const l = Math.hypot(a, b); return [a / l, b / l]; };
const SE = unit(0.587 + 0, -0.809 - 1), E_SE = unit(0.587 + 1, -0.809), E_NE = unit(0.587 + 1, 0.809), NE = unit(0.587, 0.809 + 1);
const braces = [
  // zuidgevel dwarsvleugel
  buttress([-3.63, -6.4], [0, -1], 0.75, 0.95, 3.0, 6.4),
  buttress([1.52, -6.4], [0, -1], 0.76, 0.95, 3.0, 6.4),
  buttress([6.55, -6.4], [0, -1], 0.77, 0.95, 3.0, 6.4),
  buttress([9.61, -6.4], [0, -1], 0.75, 0.9, 2.0, 3.4),
  buttress([-3.84, -6.07], [-1, 0], 0.76, 1.08, 3.0, 6.0),
  // oostgevel van de vleugel, naast de ingangsgevel
  buttress([10.05, -5.85], [1, 0], 0.75, 0.7, 2.2, 3.6),
  buttress([10.05, -0.5], [1, 0], 0.85, 0.7, 2.2, 4.0),
  // koor zuid en sluiting
  buttress([13.97, 0], [0, -1], 0.75, 0.8, 2.6, 6.4),
  buttress([17.2, 0], SE, 0.8, 0.95, 2.6, 6.4),
  buttress([20.3, 2.25], E_SE, 0.8, 0.95, 2.6, 6.4),
  buttress([20.3, 6.15], E_NE, 0.8, 0.95, 2.6, 6.4),
  buttress([17.2, 8.4], NE, 0.8, 0.95, 2.6, 6.4),
  // noordgevel
  ...[-1.4, 1.4, 5.63, 10.45, 13.8].map((u) => buttress([u, 8.4], [0, 1], 0.75, 1.07, 2.6, 6.4)),
];

let solid = union([naveChoir, wing, gable1, gable2, eastGable, shaft, skirt, needle, annex, northAnnex, ...braces]);

// ---------- vensters, galmgaten, deuren en wijzerplaten als blinde nissen ----------
// Spitsboognis op een gevelpunt met de normaal naar buiten; 0,4 m diep, 0,1 m buiten de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.4) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]]) for (const d of [-depth, 0.1]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Ruitvormige wijzerplaat (hoek boven: geen vrije overhang).
const clock = ([x, y], [ox, oy], z, r = 0.6) =>
  Manifold.cylinder(0.5, r, r, 4).rotate([90, 0, 0]).translate([0, 0.1, z]).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
const along = ([x0, y0], [x1, y1], t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
const outward = ([x0, y0], [x1, y1]) => unit(y1 - y0, -(x1 - x0));
const cuts = [];
// Zuidgevel: twee topgevels met elk een onder- en bovenvenster, oostdeel met één venster.
for (const u of [-1.17, 4.17]) cuts.push(niche([u, -6.4], [0, -1], 1.2, 2.0, 4.7), niche([u, -6.4], [0, -1], 1.2, 6.6, 9.1));
cuts.push(niche([8.1, -6.4], [0, -1], 1.0, 2.4, 5.4));
// Koor zuid en de drie vlakken van de sluiting.
for (const u of [12.3, 15.6]) cuts.push(niche([u, 0], [0, -1], 1.3, 3.0, 6.5));
for (const [p, q] of [[[17.2, 0], [20.3, 2.25]], [[20.3, 2.25], [20.3, 6.15]], [[20.3, 6.15], [17.2, 8.4]]]) cuts.push(niche(along(p, q, 0.5), outward(p, q), 1.3, 3.0, 6.6));
// Noordgevel tussen de steunberen.
for (const u of [0, 3.5, 8.0, 12.1, 15.5]) cuts.push(niche([u, 8.4], [0, 1], 1.3, u === 8.0 ? 3.4 : 3.0, 6.6));
// Ingangsgevel met spitsboogportaal aan de Kerkstraat.
cuts.push(niche([10.05, -3.2], [1, 0], 1.8, 0, 4.2), niche([10.05, -3.2], [1, 0], 0.9, 5.2, 7.0));
// Toren: westportaal, gekoppelde galmgaten en wijzerplaten.
cuts.push(niche([TOWER.u0, tc[1]], [-1, 0], 1.4, 0, 3.2));
for (const [p, o, axis] of [[[TOWER.u0, tc[1]], [-1, 0], [0, 1]], [[tc[0], TOWER.v0], [0, -1], [1, 0]], [[tc[0], TOWER.v1], [0, 1], [1, 0]]]) {
  for (const s of [-0.65, 0.65]) cuts.push(niche([p[0] + axis[0] * s, p[1] + axis[1] * s], o, 0.72, 13.0, 15.6, 0.35));
  cuts.push(clock(p, o, 16.75));
}
cuts.push(clock([TOWER.u1, tc[1]], [1, 0], 16.75));
cuts.push(niche([TOWER.u0, tc[1]], [-1, 0], 0.5, 7.0, 8.4, 0.3));
// Aanbouw bij de toren: vensters in west- en zuidgevel.
for (const v of [-3.2, -1.9, -0.6]) cuts.push(niche([-8.3, v], [-1, 0], 0.9, 0.8, 2.4, 0.35));
for (const u of [-6.7, -5.7]) cuts.push(niche([u, -4.7], [0, -1], 0.8, 0.8, 2.4, 0.35));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const pieces = solid.decompose();
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,5-1 m buiten de gevels (noord, zuid, west, oost).
const groundSamplePoints = [[-3, 9.2], [3.5, 9.3], [12.1, 9.3], [16, 9.3], [-1.2, -7.1], [4.2, -7.1], [8.1, -7.1], [-9.9, 4.8], [-9.0, -1.6], [21.0, 4.2], [10.9, -3.2], [14.8, -0.8]];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Hervormde Kerk Zetten",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.1734101000027725"],
    description:
      "Westtoren met achtkante leien spits, schip en driezijdig gesloten koor onder één zadeldak, zuidelijke dwarsvleugel van 1911 met schild en twee topgevels, ingangsgevel aan de Kerkstraat; oorsprong RD (177620, 437900), +X langs de schipnok naar het koor.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      naveRidgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      towerEaveNapM: +(GROUND_NAP + TOWER.eave).toFixed(2),
      spireTipNapM: +(GROUND_NAP + TOWER.tip).toFixed(2),
      lengthM: 30.4,
      widthM: 17.1,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1734101000027725",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/36761",
      "https://nl.wikipedia.org/wiki/Hervormde_kerk_(Zetten)",
      "https://commons.wikimedia.org/wiki/File:Zetten,_de_Dorpskerk_RM36761_foto4_2014-11-24_10.38.jpg",
      "https://commons.wikimedia.org/wiki/File:Zetten_Rijksmonument_36761_NH_kerk_achterkant.JPG",
      "https://commons.wikimedia.org/wiki/File:Zetten_Rijksmonument_36762_toren_NH_kerk_kerkstraat_11.JPG",
    ],
  },
});

// STL op 1:1000 en 1:100 uit dezelfde mesh.
const i = process.argv.indexOf("--out"),
  root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"),
  dir = path.join(root, slug),
  input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)),
  n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE((input.readFloatLE(off) * scale) / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
