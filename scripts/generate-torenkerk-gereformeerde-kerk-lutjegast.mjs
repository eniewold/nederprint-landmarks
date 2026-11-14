// Torenkerk Lutjegast (Abel Tasmanweg 75), de voormalige hervormde kerk van 1877 naar ontwerp van A. Schotanus,
// rijksmonument 18777: een zaalkerk van 19,4 x 9,5 m met schilddak, in het midden van de zuidgevel een dwarsvleugel
// met zadeldak en een zuidelijke topgevel, en daarvoor de toren van drie geledingen met hoeklisenen, galmgaten, een
// kroonlijst en een slanke achtkante naaldspits. Zaal en dwarsvleugel hebben lisenen en een brede goot op een kraag;
// in de oost- en westgevel ronde vensters hoog in de buitenste velden, in de langsgevels hoge rondboogvensters.
// Alles is BAG-pand 0015100000005725.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de langsgevels naar het oosten, 9,58 graden ten noorden van oost
// (BAG-gevels), +Y (v) naar het noorden; de toren staat op -Y. (u, v) = (0, 0) is RD 213283,22 / 583594,21, het midden
// van de zaal. z = 0 op NAP +3,6 m, het kerkhof rond de kerk (AHN dtm_05m 3,5 tot 3,8).
//
// Contouren uit de BAG; dakvlakken als planvergelijkingen uit de 3D BAG (LoD2.2), gecontroleerd tegen AHN dsm_05m
// (goot NAP +10,72, nokken NAP +15,02, torenkroonlijst NAP +18,45, spits tot ongeveer NAP +26,85); lisenen, vensters,
// galmgaten, hoekpijlers en de maten van de spits geschat uit foto's op Wikimedia Commons (RCE 1970) en Reliwiki.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "torenkerk-gereformeerde-kerk-lutjegast";
const B = -0.3;
const G = 3.6;
const A = Math.atan2(3.23, 19.14);
const axis = [+Math.cos(A).toFixed(6), +Math.sin(A).toFixed(6)];
const O = [213283.22, 583594.21];
const nap = (z) => +(z - G).toFixed(3);
// Prisma op een veelhoek, afgesneden door dakvlakken z = a u + b v + c (c al in modelhoogte).
const roofed = (poly, planes, z0 = B, z1 = 30) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, u1, v1, z1, z0 = B) => prism(rect(u0, v0, u1, v1), z0, z1);
const grow = ([u0, v0, u1, v1], d) => rect(u0 - d, v0 - d, u1 + d, v1 + d);
// Kraag onder een goot: van de gevel op z0 schuin (45 graden) naar de overstek d op z0 + d.
const kraag = (r, d, z0, sides = [1, 1, 1, 1]) => {
  const [u0, v0, u1, v1] = r;
  const o = rect(u0 - d * sides[0], v0 - d * sides[1], u1 + d * sides[2], v1 + d * sides[3]);
  return hull([...rect(u0, v0, u1, v1).map(([u, v]) => [u, v, z0]), ...o.map(([u, v]) => [u, v, z0 + d])]);
};

// Zaal: muren u -9,7..9,7 en v -4,77..4,77 (BAG). Goot NAP +10,72 (z 7,12), nok NAP +15,02 (z 11,42) van u -5,4 tot 5,4.
// Langsschilden 42 graden (4,3 m over 4,77 m), schilden aan de kopse kanten 45 graden (3D BAG 44,8 en 45,4).
const HU = 9.7, HV = 4.77, EAVE = nap(10.72), RIDGE = nap(15.02);
const KV = (RIDGE - EAVE) / HV, KU = 1.0;
const hallRect = [-HU, -HV, HU, HV];
const hallPlanes = [[0, KV, RIDGE], [0, -KV, RIDGE], [KU, 0, EAVE + KU * HU], [-KU, 0, EAVE + KU * HU]];
// Goot: 0,6 m overstek op een kraag van 45 graden (witte kroonlijst op de foto's), de dakvlakken lopen door tot de
// rand van de overstek.
const OV = 0.6, KZ = EAVE - 1.42;
const hall = union([
  box(-HU, -HV, HU, HV, KZ + 0.01),
  kraag(hallRect, OV, KZ),
  roofed(grow(hallRect, OV), hallPlanes, KZ + OV - 0.02),
]);

// Dwarsvleugel: u -4,55..4,86, tot v -7,05 voor de zuidgevel (BAG -7,16 west, -6,93 oost). Zadeldak met nok noord-zuid
// op de hoogte van de zaalnok (3D BAG), goot op dezelfde hoogte als de zaal; zuidelijk een topgevel waar de toren voor
// staat, met schouders van de goot tot de toren.
const PU0 = -4.55, PU1 = 4.86, PS = -7.05, PC = (PU0 + PU1) / 2, PH = (PU1 - PU0) / 2, KP = (RIDGE - EAVE) / PH;
const projRect = [PU0, PS, PU1, 0];
const projPlanes = [[KP, 0, RIDGE - KP * PC], [-KP, 0, RIDGE + KP * PC]];
const projection = union([
  box(PU0, PS, PU1, -HV + 0.5, KZ + 0.01),
  kraag([PU0, PS, PU1, -HV + 0.5], OV, KZ, [1, 0, 1, 0]),
  roofed([[PU0 - OV, PS], [PU1 + OV, PS], [PU1 + OV, 0], [PU0 - OV, 0]], projPlanes, KZ + OV - 0.02),
  roofed(rect(PU0, PS, PU1, 0), projPlanes, KZ),
]);
// Hoekpijlers op de zuidhoeken van de dwarsvleugel (foto's zuidoost en zuid): 0,8 m in het vierkant, tot NAP +11,6 met
// een piramidekapje tot NAP +12,3, net boven de schouder van de topgevel.
const pier = (cu, cv, su, sv, top, cap) => {
  const u0 = su < 0 ? cu - 0.25 : cu - 0.55, v0 = sv < 0 ? cv - 0.25 : cv - 0.55;
  const r = rect(u0, v0, u0 + 0.8, v0 + 0.8);
  return union([prism(r, B, top), hull([...r.map(([u, v]) => [u, v, top]), [u0 + 0.4, v0 + 0.4, cap]])]);
};
const projPiers = [pier(PU0, PS, -1, -1, nap(11.6), nap(12.3)), pier(PU1, PS, 1, -1, nap(11.6), nap(12.3))];

// Lisenen van 0,7 m breed en 0,25 m diep tot onder de kraag: op de hoeken van de zaal, in de noordgevel op de
// traveegrenzen (vier traveeën van 4,85 m) en in de kopse gevels op v -2,3 en 2,3 (drie velden, foto's RCE).
const LZ = KZ + 0.25;
const lis = [];
for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
  const u0 = su < 0 ? -HU - 0.25 : HU - 0.45, v0 = sv < 0 ? -HV - 0.25 : HV - 0.45;
  lis.push(box(u0, v0, u0 + 0.7, v0 + 0.7, LZ));
}
for (const u of [-4.85, 0, 4.85]) lis.push(box(u - 0.35, HV - 0.1, u + 0.35, HV + 0.25, LZ));
for (const v of [-2.3, 2.3]) lis.push(box(-HU - 0.25, v - 0.35, -HU + 0.1, v + 0.35, LZ), box(HU - 0.1, v - 0.35, HU + 0.25, v + 0.35, LZ));

// Toren: u -1,9..2,04 en v -8,84..-4,9 (BAG, achterkant in de dwarsvleugel), kroonlijst tot NAP +18,45 (3D BAG en AHN).
// Hoeklisenen van 0,8 m tot NAP +15,9 met een kapje tot NAP +16,6 (naast de galmgaten), kroonlijst van 0,85 m hoog met
// 0,4 m overstek op een kraag. Achtkante naaldspits van 2,3 m over de platte kanten tot NAP +26,85 (AHN-DSM 24,8 op
// 0,25 m van de as; foto's).
const TU0 = -1.9, TU1 = 2.04, TV0 = -8.84, TV1 = -4.9, TC = [(TU0 + TU1) / 2, (TV0 + TV1) / 2];
const towerRect = [TU0, TV0, TU1, TV1];
const TTOP = nap(18.45), CORN = TTOP - 0.85, SPIRE = nap(26.85);
const towerPiers = [];
for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
  const cu = su < 0 ? TU0 : TU1, cv = sv < 0 ? TV0 : TV1;
  const u0 = su < 0 ? cu - 0.2 : cu - 0.6, v0 = sv < 0 ? cv - 0.2 : cv - 0.6;
  const r = rect(u0, v0, u0 + 0.8, v0 + 0.8);
  towerPiers.push(union([prism(r, B, nap(15.9)), hull([...r.map(([u, v]) => [u, v, nap(15.9)]), [u0 + 0.4, v0 + 0.4, nap(16.6)]])]));
}
const R8 = 1.15 / Math.cos(Math.PI / 8);
const tower = union([
  box(TU0, TV0, TU1, TV1, CORN - 0.4 + 0.01),
  kraag(towerRect, 0.4, CORN - 0.4),
  prism(grow(towerRect, 0.4), CORN, TTOP),
  hull([...circle(TC, R8, 8, Math.PI / 8).map(([u, v]) => [u, v, TTOP - 0.05]), [TC[0], TC[1], SPIRE]]),
  ...towerPiers,
]);

let solid = union([hall, projection, ...projPiers, ...lis, tower]);

// Blinde nissen, 0,35 m diep: p = punt op de gevel, n = normaal naar buiten. 'point' = spitse top van 45 graden,
// 'round' = rond venster met een spitse top van 45 graden (zodat de nis zonder steun print).
const niche = (p, n, w, z0, z1, shape = "point", depth = 0.35) => {
  const t = [-n[1], n[0]], r = w / 2;
  let prof;
  if (shape === "round") {
    const zc = (z0 + z1) / 2, rr = (z1 - z0) / 2;
    prof = circle([0, zc], rr, 16).filter(([, z]) => z <= zc + rr * 0.7).concat([[0, zc + rr * Math.SQRT2]]);
  } else prof = [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]];
  const q = [];
  for (const [a, z] of prof) for (const d of [-0.1, depth]) q.push([p[0] + t[0] * a - n[0] * d, p[1] + t[1] * a - n[1] * d, z]);
  return hull(q);
};
const cuts = [];
// Langsgevels: hoge rondboogvensters NAP +5,4..9,0, 1,1 m breed; noord vier (midden van elke travee), zuid één in elk
// gevelstuk naast de dwarsvleugel, en één in elk zuidgeveldeel van de dwarsvleugel naast de toren (foto's zuid en
// zuidoost). De zijgevels van de dwarsvleugel zijn dicht.
for (const u of [-7.28, -2.43, 2.43, 7.28]) cuts.push(niche([u, HV], [0, 1], 1.1, nap(5.4), nap(9.0)));
for (const u of [-7.13, 7.28]) cuts.push(niche([u, -HV], [0, -1], 1.1, nap(5.4), nap(9.0)));
for (const u of [-2.95, 3.18]) cuts.push(niche([u, PS], [0, -1], 1.0, nap(5.4), nap(9.0)));
// Kopse gevels: ronde vensters van 1,4 m in de buitenste velden (v -3,5 en 3,5), midden NAP +8,3; in de westgevel
// daaronder een rondboogvenster NAP +5,5..7,1 (foto's zuidwest), in de oostgevel alleen ruitvormig metselwerk.
for (const v of [-3.5, 3.5]) {
  cuts.push(niche([HU, v], [1, 0], 1.4, nap(7.6), nap(9.0), "round"), niche([-HU, v], [-1, 0], 1.4, nap(7.6), nap(9.0), "round"));
  cuts.push(niche([-HU, v], [-1, 0], 1.0, nap(5.5), nap(7.1)));
}
// Toren: deur in de zuidgevel (1,2 m, tot NAP +6,5), daarboven een hoog rondboogvenster NAP +7,8..12,0; galmgaten als
// twee spitsboognissen van 0,75 m per gevel, NAP +14,6..16,5 (aan de noordkant vanaf NAP +15,2, boven het dak).
cuts.push(niche([TC[0], TV0], [0, -1], 1.2, nap(3.6), nap(6.5)), niche([TC[0], TV0], [0, -1], 1.0, nap(7.8), nap(12.0)));
for (const s of [-0.55, 0.55]) {
  cuts.push(niche([TC[0] + s, TV0], [0, -1], 0.75, nap(14.6), nap(16.5)));
  cuts.push(niche([TC[0] + s, TV1], [0, 1], 0.75, nap(15.2), nap(16.5)));
  cuts.push(niche([TU0, TC[1] + s], [-1, 0], 0.75, nap(14.6), nap(16.5)));
  cuts.push(niche([TU1, TC[1] + s], [1, 0], 0.75, nap(14.6), nap(16.5)));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

// Maaiveldpunten 0,75 m buiten de gevels: langs beide langsgevels, voor beide kopse gevels en voor de toren. Het kerkhof
// ligt vlak op NAP 3,5..3,8; met een offset van -0,4 ligt de voet in de export 0,57 m (mediaan) onder het PDOK-maaiveld.
const gs = [[-7, 5.55], [-2.4, 5.55], [2.4, 5.55], [7, 5.55], [-7, -5.55], [7, -5.55], [TC[0], -9.6], [-3.2, -7.8], [3.4, -7.8], [10.45, -2.5], [10.45, 2.5], [-10.45, -2.5], [-10.45, 2.5]];
await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Torenkerk Lutjegast",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.4,
    groundSamplePoints: gs,
    replacesBuildings: ["NL.IMBAG.Pand.0015100000005725"],
    description:
      "Zaalkerk van 1877 (A. Schotanus) met schilddak, een dwarsvleugel met zadeldak midden tegen de zuidgevel en daarvoor de toren met hoeklisenen, kroonlijst en achtkante naaldspits; oorsprong midden in de zaal, +X langs de langsgevels naar het oosten (9,6 graden noord van oost), +Y noord, de toren op -Y.",
    realWorld: {
      groundNapM: G,
      hallSizeM: [19.4, 9.54],
      eavesNapM: 10.72,
      ridgeNapM: 15.02,
      roofPitchDeg: [42, 45],
      transeptSizeM: [9.41, 2.28],
      towerSizeM: [3.94, 3.94],
      towerCorniceNapM: 18.45,
      spireTopNapM: 26.85,
      builtYear: 1877,
      rijksmonument: 18777,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Kerk_van_Lutjegast",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18777",
      "https://reliwiki.nl/index.php/Lutjegast,_Abel_Tasmanweg_75_-_Hervormde_Kerk",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Lutjegast)",
      "https://www.openstreetmap.org/way/278972033",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0015100000005725",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL op 1:100 en 1:1000 uit dezelfde geometrie (writeLandmark schrijft alleen de schaal van --scale).
const i = process.argv.indexOf("--out");
const root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models");
const dir = path.join(root, slug);
const input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`));
const n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) {
    const off = 84 + t * 50 + 12 + k * 4;
    result.writeFloatLE(input.readFloatLE(off) * scale / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`);
const j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
