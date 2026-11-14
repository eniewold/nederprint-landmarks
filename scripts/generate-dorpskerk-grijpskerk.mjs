// Dorpskerk (hervormde kerk) van Grijpskerk, Kerkstraat, rijksmonument 18789, BAG-pand
// 0056100000000508. Eenbeukige zaalkerk, in 1605 herbouwd op de resten van de kerk die in 1582
// was verwoest; in 1612 kwam er een houten dakruiter op de westkant. In 1856 is de kerk
// gepleisterd, naar het oosten verlengd en kreeg zij de classicistische oostgevel met hoekpilasters,
// kroonlijsten, een verhoogd middendeel (halsgevel) en de ingang onder het jaartal 1856. De spits
// van de dakruiter werd in 1872 afgebroken; sinds december 2000 staat er weer een zeskante spits
// met een klokvormige voet, naar het voorbeeld van de spits van voor 1871.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 5,0 graden ten noorden van
// oost (vlakfit van beide dakvlakken in het AHN-DSM en de BAG-langsgevels), +Y (v) naar het noorden;
// de westgevel met de dakruiter ligt op -X, de oostgevel van 1856 op +X. z = 0 op het maaiveld rond
// de kerk, NAP +2,40 m (AHN dtm_05m 2,2 tot 2,6).
//
// Contour uit de BAG; dakhelling, nok, goot, dakruiter en de kap van de oostgevel uit AHN dsm_05m;
// gevelindeling, steunberen, pilasters, de dakruiter en de vorm van de spits geschat uit foto's op
// Wikimedia Commons en de PDOK-luchtfoto.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "dorpskerk-grijpskerk";
const B = -0.4;
const GROUND_NAP = 2.4;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van de BAG-contour, op de nok.
const ORIGIN = [216239.03, 586745.69];
const AXIS_DEG = 5.0;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);
const grow = ([x0, y0, x1, y1], d) => rect(x0 - d, y0 - d, x1 + d, y1 + d);

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- schip: 37,3 x 8,94 m (BAG) ----------
// AHN-vlakfit (u -12..15, 1 < |v| < 4): beide dakvlakken 1,236 m per m (51,0 graden), nok op
// v = 0,02 en NAP +14,57 m, horizontaal over de hele lengte. Dakvlak op de muurlijn NAP +9,05 m
// (3D BAG: goot 9,0 tot 9,2). Zware kroonlijst onder de goot: 0,35 m overstek op een schuine kraag.
const HL = 18.66;
const HV = 4.47;
const RIDGE = nap(14.57);
const K = 1.236;
const EAVE = RIDGE - K * HV;
const OVER = 0.35;
const FASCIA = EAVE - K * OVER - 0.3; // onderkant van de goot
const planes = [[0, K, RIDGE], [0, -K, RIDGE]];
const walls = prism(rect(-HL, -HV, HL, HV), B, FASCIA + 0.5);
const roof = roofed(rect(-HL, -HV - OVER, HL, HV + OVER), planes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...ring(rect(-HL, -HV, HL, HV), FASCIA - OVER), ...ring(rect(-HL, -HV - OVER, HL, HV + OVER), FASCIA + 0.01)]);

// ---------- westgevel (1605/1612): eenvoudige topgevel, 0,35 m boven het dak, 0,9 m dik ----------
const COPING = 0.35;
const WEST = -HL;
const westGable = roofed(rect(WEST, -HV, WEST + 0.9, HV), planes.map(([a, b, c]) => [a, b, c + COPING]));

// ---------- oostgevel (1856) ----------
// Hoekpilasters van 1,3 m die 0,3 m voor de gevel en 0,25 m buiten de langsgevels staan, tot NAP
// +10,5 m (DSM 10,4 tot 10,5 op de hoeken) met een kroonlijst; daartussen de gevel met een
// geprofileerde rand 0,35 m boven het dak en een verhoogd middendeel van 3,2 m breed tot net boven
// de nok, met een blok voor de windvaan.
const EAST = HL;
const PIL_W = 1.3;
const PIL_TOP = nap(10.5);
const NECK_HW = 1.6;
const NECK_TOP = RIDGE + 0.1;
const eastWall = roofed(rect(EAST - 0.9, -HV, EAST, HV), planes.map(([a, b, c]) => [a, b, c + COPING]));
const neck = prism(rect(EAST - 0.9, -NECK_HW, EAST, NECK_HW), B, NECK_TOP);
const neckCap = hull([...ring(rect(EAST - 0.9, -NECK_HW, EAST, NECK_HW), NECK_TOP - 0.25), ...ring(rect(EAST - 0.9, -NECK_HW - 0.2, EAST + 0.2, NECK_HW + 0.2), NECK_TOP + 0.0), ...ring(rect(EAST - 0.9, -NECK_HW - 0.2, EAST + 0.2, NECK_HW + 0.2), NECK_TOP + 0.2)]);
const vaneBlock = prism(rect(EAST - 0.9, -0.45, EAST, 0.45), NECK_TOP, NECK_TOP + 0.7);
const pilasters = [-1, 1].map((s) => {
  const box = [EAST - PIL_W, Math.min(s * (HV - PIL_W), s * (HV + 0.25)), EAST + 0.3, Math.max(s * (HV - PIL_W), s * (HV + 0.25))];
  const shaft = prism(rect(...box), B, PIL_TOP - 0.6);
  const cap = hull([...ring(rect(...box), PIL_TOP - 0.6), ...ring(grow(box, 0.3), PIL_TOP - 0.3), ...ring(grow(box, 0.3), PIL_TOP)]);
  return union([shaft, cap]);
});

// ---------- steunberen ----------
// Brede steunberen in pilastervorm, 1,2 m breed en 0,35 m voor de muur, met een uitlopende voet
// (0,65 m voor de muur op het maaiveld), tot onder de kraag van de kroonlijst. Plaats uit de
// lichtvlakken op de PDOK-luchtfoto (zuidgevel), op de noordgevel aangenomen gelijk; ook op beide
// westhoeken.
const BUTTRESS_U = [-HL + 0.6, -12.2, -3.8, 4.1, 11.6];
const buttress = (u, s) => {
  const y = (d) => s * (HV + d);
  const top = FASCIA - OVER;
  const foot = hull([...[[u - 0.6, y(0)], [u + 0.6, y(0)], [u + 0.6, y(0.65)], [u - 0.6, y(0.65)]].flatMap(([a, b]) => [[a, b, B], [a, b, 0.3]]), ...ring(rect(u - 0.6, Math.min(y(0), y(0.35)), u + 0.6, Math.max(y(0), y(0.35))), 0.9)]);
  const shaft = prism(rect(u - 0.6, Math.min(y(-0.1), y(0.35)), u + 0.6, Math.max(y(-0.1), y(0.35))), B, top + 0.02);
  return union([foot, shaft]);
};
const buttresses = BUTTRESS_U.flatMap((u) => [-1, 1].map((s) => buttress(u, s)));

// ---------- dakruiter (1612, spits 2000) ----------
// Vierkante houten romp van 2,8 m op de westkant van het dak, tot 1,1 m boven de nok een dichte
// onderbouw met de wijzerplaat, daarboven de open klokkenstoel (als vier spitse nissen) en een
// lijst; zeskante spits met een klokvormige voet van 3,5 m (Wikipedia) en de top op NAP +33,0 m
// (hoogste DSM-punt, u -16,9, v 0). Midden uit DSM en luchtfoto.
const TU = -16.6;
const T_HALF = 1.4;
const T_EAVE = 15.5;
const SPIRE_TOP = nap(33.0);
const body = prism(rect(TU - T_HALF, -T_HALF, TU + T_HALF, T_HALF), EAVE, T_EAVE - 0.4);
const hexAt = (r, z) => ring(circle([TU, 0], r, 6, 0), z);
const spireKraag = hull([...ring(rect(TU - T_HALF, -T_HALF, TU + T_HALF, T_HALF), T_EAVE - 0.4), ...hexAt(1.75, T_EAVE)]);
const spireFoot = hull([...hexAt(1.75, T_EAVE), ...hexAt(0.75, T_EAVE + 2.3)]);
const needle = hull([...hexAt(0.75, T_EAVE + 2.3), [TU, 0, SPIRE_TOP]]);
const belfry = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([ox, oy]) =>
  niche([TU + ox * T_HALF, oy * T_HALF], [ox, oy], 1.5, 12.9, 14.85, 0.35),
);

let church = union([walls, roof, kraag, westGable, eastWall, neck, neckCap, vaneBlock, ...pilasters, ...buttresses, body, spireKraag, spireFoot, needle]);

// ---------- gevelopeningen ----------
const cuts = [...belfry];
const S = [0, -1], N = [0, 1];
// Langsgevels: per travee twee rondboogvensters; in de oostelijke travee van de zuidgevel een
// dichtgezette, bredere boog (foto's RCE 20364168 en Commons 2019).
const bays = [[-HL + 1.2, -12.8], [-11.6, -4.4], [-3.2, 3.5], [4.7, 11.0], [12.2, EAST - PIL_W]];
for (const [a, b] of bays) {
  const c = (a + b) / 2, d = (b - a) / 4;
  for (const [s, nrm] of [[-1, S], [1, N]]) {
    for (const u of [c - d, c + d]) {
      const blind = s === -1 && a === 12.2 && u > c;
      cuts.push(niche([u, s * HV], nrm, blind ? 1.9 : 1.4, blind ? 1.8 : 2.2, 5.3));
    }
  }
}
// Oostgevel: drie hoge rondboogvensters, het middelste boven de ingang, en de ingang zelf.
for (const v of [-2.0, 2.0]) cuts.push(niche([EAST, v], [1, 0], 1.4, 3.4, 8.0));
cuts.push(niche([EAST, 0], [1, 0], 1.4, 4.9, 8.7));
cuts.push(niche([EAST, 0], [1, 0], 1.3, 0, 3.5, 0.45));
// Westgevel: rondboogdeur in het midden, twee kleine vensters en een venstertje in de top.
cuts.push(niche([WEST, 0], [-1, 0], 1.3, 0, 2.9, 0.45));
for (const v of [-1.3, 1.3]) cuts.push(niche([WEST, v], [-1, 0], 0.8, 6.8, 8.3));
cuts.push(niche([WEST, 0], [-1, 0], 0.8, 9.0, 10.4));
church = church.subtract(union(cuts));

{
  const parts = church.decompose();
  if (parts.length !== 1) throw new Error(`kerk: ${parts.length} delen`);
  if (church.genus() !== 0) console.warn(`kerk: genus ${church.genus()}`);
}

// Maaiveldpunten 0,8 m buiten de gevels (buiten de steunberen) en voor beide kopse kanten
// (oost naast het bordes); AHN-maaiveld NAP +2,2 tot 2,6.
const groundSamplePoints = [
  [-14, -5.6], [-8, -5.6], [0, -5.6], [8, -5.6], [15, -5.6],
  [-14, 5.6], [-8, 5.6], [0, 5.6], [8, 5.6], [15, 5.6],
  [-19.5, -2.5], [-19.5, 2.5], [19.8, -3.0], [19.8, 3.0],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Dorpskerk Grijpskerk",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0056100000000508"],
    description:
      "Oorsprong in het midden van de kerk op het maaiveld (NAP +2,40 m), +X langs de nok naar het oosten, westgevel met dakruiter op -X; zaalkerk van 1605 met steunberen, de dakruiter van 1612 met de zeskante spits van 2000 en de classicistische oostgevel van 1856; dakvlakken en hoogtes uit het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      baseM: [37.32, 8.94],
      ridgeNapM: 14.57,
      roofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      eaveNapM: +(EAVE + GROUND_NAP).toFixed(2),
      eastPilasterNapM: 10.5,
      turretBaseM: [2.8, 2.8],
      spireBaseM: 3.5,
      spireTopNapM: 33.0,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000508",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18789",
      "https://nl.wikipedia.org/wiki/Kerk_van_Grijpskerk",
      "https://commons.wikimedia.org/wiki/File:NH_Kerk_Grijpskerk_-_voorzijde_(2007).jpg",
      "https://commons.wikimedia.org/wiki/File:NH_Kerk_Grijpskerk_-_zijzijde_(2007).jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_Grijpskerk_-_achterzijde.jpg",
      "https://commons.wikimedia.org/wiki/File:Hervormde_kerk_Grijpskerk.jpg",
      "https://commons.wikimedia.org/wiki/File:De_hervormde_kerk_van_Grijpskerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Grypskerk,_herfoarme_tsjerke.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_-_Grijpskerk_-_20364168_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_zuidoosten_-_Grijpskerk_-_20410460_-_RCE.jpg",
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
