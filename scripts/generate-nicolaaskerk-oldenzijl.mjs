// Nicolaaskerk Oldenzijl (Kloosterweg, rijksmonument 21321), hervormde kerk op het omheinde kerkhof op de
// wierde, eigendom van de Stichting Oude Groninger Kerken. Romanogotisch bakstenen zaalkerkje uit de eerste
// helft van de dertiende eeuw met een steil zadeldak tussen twee topgevels en aan de oostzijde een
// inspringende halfronde apsis onder een kegeldak. De apsis is rijk versierd: een rondboogfries onder de goot,
// vijf grote blinde rondbogen met twee vensters, en een tweede rondboogfries op een derde van de hoogte. In
// beide langsgevels vier hooggeplaatste rondboogvensters, een spitsboogportaal onder het tweede venster van
// west en een rond (vierpas)venster vlak bij de oostgevel. De vrijstaande toren is in 1829 gesloopt; sinds
// 1683 hangt de klok in een houten dakruiter op de westelijke nok: een vierkante voet, een open achtkante
// lantaarn en een achtkante naaldspits.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 4,3 graden ten noorden van oost (de
// nok in AHN dsm_05m ligt over 14 m binnen 0,2 m op deze lijn), +Y (v) naar het noorden. z = 0 op NAP
// +2,35 m, het maaiveld van het kerkhof rondom (AHN dtm_05m, 2,32 tot 2,43 binnen 6 m van de muren).
//
// Contouren uit de BAG (langsgevels, westgevel, apsis) en het AHN; nok, dakhelling en de knik bij de goot,
// het kegeldak van de apsis en de hoogtes van de dakruiter uit AHN dsm_05m; gevelindeling, vensters,
// portalen, bogen, schouderstukken en de verdeling van de dakruiter over voet, lantaarn en spits geschat uit
// RCE-foto's en recente foto's op Wikimedia Commons.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "nicolaaskerk-oldenzijl";
const B = -0.3; // vlakke onderkant
const GROUND_NAP = 2.35;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de nok van het schip, halverwege tussen westgevel en oostgevel.
const ORIGIN = [243193.0, 601581.0];
const AXIS_DEG = 4.3;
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
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Rond venster als nis: een veelhoek met een spitse bovenkant (45 tot 51 graden), middelpunt op hoogte zc.
const roundel = ([x, y], [ox, oy], d, zc, depth = 0.3) => {
  const r = d / 2, pts = [];
  for (const [a, z] of [[0, -r], [0.7 * r, -0.7 * r], [r, 0], [0.6 * r, 0.5 * r], [0, 1.1 * r], [-0.6 * r, 0.5 * r], [-r, 0], [-0.7 * r, -0.7 * r]]) for (const e of [-depth, 0.6]) pts.push([a, e, zc + z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const ring = (poly, z) => poly.map(([x, y]) => [x, y, z]);
const raise = (planes, dz) => planes.map(([a, b, c]) => [a, b, c + dz]);
// Regelmatige veelhoek met `n` zijden en afstand `f` van het midden tot de zijden (vlak naar de assen).
const flats = (c, f, n = 8) => circle(c, f / Math.cos(Math.PI / n), n, Math.PI / n);

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
// Schip: BAG-contour; de westgevel staat 2 graden scheef op de as (zuid u = -10,64, noord -10,34).
const NAVE = { uSW: -10.64, uNW: -10.34, u1: 8.5, s: -4.3, n: 4.5 };
const navePoly = [[NAVE.uSW, NAVE.s], [NAVE.u1, NAVE.s], [NAVE.u1, NAVE.n], [NAVE.uNW, NAVE.n]];
const westU = (v) => NAVE.uSW + ((v - NAVE.s) / (NAVE.n - NAVE.s)) * (NAVE.uNW - NAVE.uSW);
// Dak: nok NAP +15,12 op v = 0, dakvlakken 49,2 graden (1,16 m per m, vlakfit beide zijden); vanaf 3,9 m uit
// de nok knikt het dak naar 0,65 m per m (opschieter), tot de goot 0,5 m buiten de muren op NAP +9,9.
const RIDGE = nap(15.12), SLOPE = 1.16, KNEE = 3.9, KICK = 0.65, OVER = 0.5;
const roofAt = (v) => (Math.abs(v) <= KNEE ? RIDGE - SLOPE * Math.abs(v) : RIDGE - SLOPE * KNEE - KICK * (Math.abs(v) - KNEE));
const mainPlanes = [[0, SLOPE, RIDGE], [0, -SLOPE, RIDGE]];
const kickC = RIDGE - SLOPE * KNEE + KICK * KNEE;
const kickN = [[0, -KICK, kickC]], kickS = [[0, KICK, kickC]];
// Apsis: middelpunt en straal van de muur uit de BAG-hoekpunten (4,0 m), goot 0,45 m daarbuiten op NAP +8,65;
// kegeldak 45 graden (DSM-fit: 1,0 m per m) met de top tegen de oostgevel op NAP +13,1.
const APSE = { c: [8.4, 0.2], r: 4.0, rEave: 4.45, eave: nap(8.65), apex: nap(13.1) };
// Dakruiter op de westelijke nok (DSM): vierkante voet van 2,0 m tot NAP +16,35, lantaarn tot NAP +18,0,
// lijst tot NAP +18,2 (3D BAG: plat vlak van 4,7 m² op NAP +18,14), naaldspits tot NAP +22,6.
const DR = { c: [-8.45, 0], half: 1.0, boxTop: nap(16.35), lantern: 1.7, lanternTop: nap(18.0), cornice: 2.25, corniceTop: nap(18.2), spire: 1.9, tip: nap(22.6) };

const parts = [];
// ---------- schip ----------
parts.push(roofed(navePoly, mainPlanes));
// Knik bij de goot en dakoverstek met een gootlijst op een kraag van 45 graden.
parts.push(roofed(rect(Math.min(NAVE.uSW, NAVE.uNW), KNEE, NAVE.u1, NAVE.n), kickN).intersect(prism(navePoly, B, 40)));
parts.push(roofed(rect(Math.min(NAVE.uSW, NAVE.uNW), NAVE.s, NAVE.u1, -KNEE), kickS).intersect(prism(navePoly, B, 40)));
const eave = (vw, ve) => {
  const zw = roofAt(vw), ze = roofAt(ve), d = Math.abs(ve - vw), pts = [];
  const vi = vw - 0.1 * Math.sign(ve - vw); // 0,1 m de muur in, zodat de lijst met de muur versmelt
  for (const u of [westU(vw) + 0.05, NAVE.u1 - 0.05]) pts.push([u, vi, zw], [u, vi, ze - 0.15 - d], [u, vw, zw], [u, vw, ze - 0.15 - d], [u, ve, ze], [u, ve, ze - 0.15]);
  return hull(pts);
};
parts.push(eave(NAVE.s, NAVE.s - OVER));
parts.push(eave(NAVE.n, NAVE.n + OVER));
// Topgevels: 0,3 m boven het dakvlak; de westgevel volgt de scheve BAG-lijn.
const gableRoof = (dz) => [...raise(mainPlanes, dz)];
const gable = (poly) => union([
  roofed(poly, gableRoof(0.3)).intersect(prism(rect(-30, -KNEE, 30, KNEE), B, 40)),
  roofed(poly, raise(kickN, 0.3)).intersect(prism(rect(-30, KNEE, 30, NAVE.n), B, 40)),
  roofed(poly, raise(kickS, 0.3)).intersect(prism(rect(-30, NAVE.s, 30, -KNEE), B, 40)),
]);
parts.push(gable([[NAVE.uSW, NAVE.s], [NAVE.uSW + 0.6, NAVE.s], [NAVE.uNW + 0.6, NAVE.n], [NAVE.uNW, NAVE.n]]));
parts.push(gable(rect(NAVE.u1 - 0.6, NAVE.s, NAVE.u1, NAVE.n)));
// Schouderstukken: de hoeklisenen van de oostgevel lopen 1 m boven de goot door (RCE-foto's).
for (const [v0, v1] of [[NAVE.s, NAVE.s + 1.0], [NAVE.n - 1.0, NAVE.n]]) parts.push(prism(rect(NAVE.u1 - 0.9, v0, NAVE.u1, v1), B, nap(11.1)));

// ---------- apsis ----------
{
  const keep = prism(rect(NAVE.u1 - 0.4, -10, 20, 10), B, 40); // alleen het deel oost van de gevel (de rest zit in het schip)
  const wall = prism(circle(APSE.c, APSE.r, 48), B, APSE.eave - 0.15);
  const kraag = hull([...ring(circle(APSE.c, APSE.r, 48), APSE.eave - 0.15 - (APSE.rEave - APSE.r)), ...ring(circle(APSE.c, APSE.rEave, 48), APSE.eave - 0.15)]);
  const roof = hull([...ring(circle(APSE.c, APSE.rEave, 48), APSE.eave - 0.15), ...ring(circle(APSE.c, APSE.rEave, 48), APSE.eave), [APSE.c[0], APSE.c[1], APSE.apex]]);
  parts.push(union([wall, kraag, roof]).intersect(keep));
}

// ---------- dakruiter ----------
{
  const [cx, cy] = DR.c;
  const box = rect(cx - DR.half, cy - DR.half, cx + DR.half, cy + DR.half);
  const wide = rect(cx - DR.half - 0.15, cy - DR.half - 0.15, cx + DR.half + 0.15, cy + DR.half + 0.15);
  parts.push(prism(box, RIDGE - 2.0, DR.boxTop - 0.15));
  // Lijst van de voet op een kraag van 45 graden.
  parts.push(hull([...ring(box, DR.boxTop - 0.3), ...ring(wide, DR.boxTop - 0.15), ...ring(wide, DR.boxTop)]));
  // Lantaarn (open met acht stijlen; op 1:1000 dicht) met een lijst op een kraag van 45 graden.
  const lan = flats(DR.c, DR.lantern / 2), cor = flats(DR.c, DR.cornice / 2);
  parts.push(prism(lan, DR.boxTop - 0.05, DR.lanternTop));
  const k = (DR.cornice - DR.lantern) / 2;
  parts.push(hull([...ring(lan, DR.lanternTop - k), ...ring(cor, DR.lanternTop), ...ring(cor, DR.corniceTop)]));
  // Achtkante naaldspits.
  parts.push(hull([...ring(flats(DR.c, DR.spire / 2), DR.corniceTop - 0.05), [cx, cy, DR.tip]]));
}

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
// Langsgevels: vier hooggeplaatste rondboogvensters in een verdiepte omlijsting, een spitsboogportaal onder
// het tweede venster van west en een rond venster bij de oostgevel (foto's van beide kanten).
for (const [v, n] of [[NAVE.s, [0, -1]], [NAVE.n, [0, 1]]]) {
  for (const u of [-7.5, -3.1, 2.3, 6.8]) cuts.push(niche([u, v], n, 1.3, 4.2, 6.6));
  cuts.push(niche([-3.0, v], n, 1.8, B + 0.3, 3.2, 0.4));
  cuts.push(roundel([7.4, v], n, 1.0, 1.35));
}
// Westgevel: een klein venster midden in de gevel.
cuts.push(niche([westU(0.1), 0.1], [-1, 0], 0.9, 5.0, 6.8));
// Apsis: vijf grote blinde bogen (spits gemaakt om printbaar te zijn) met vensters in de tweede en vierde.
for (const deg of [-72, -36, 0, 36, 72]) {
  const t = rad(deg), n = [Math.cos(t), Math.sin(t)];
  const p = [APSE.c[0] + APSE.r * n[0], APSE.c[1] + APSE.r * n[1]];
  cuts.push(niche(p, n, 1.9, 2.4, 5.5, 0.35));
  if (Math.abs(deg) === 36) cuts.push(niche(p, n, 0.9, 3.2, 5.0, 0.65));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nicolaaskerk Oldenzijl",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.5, // export-check: met -0,3 lag de voet maar 0,37 m (mediaan) onder het PDOK-maaiveld
    groundSamplePoints: [
      [-9, -5.0], [-5, -5.0], [-1, -5.0], [3, -5.0], [7, -5.0],
      [-9, 5.2], [-5, 5.2], [-1, 5.2], [3, 5.2], [7, 5.2],
      [-11.4, 0], [13.1, 0.2],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.1651100000011753"],
    description: "Oorsprong op de nok van het schip, X langs de nok naar het oosten (4,3 graden ten noorden van oost); romanogotisch zaalkerkje met steil zadeldak en topgevels, inspringende halfronde apsis met kegeldak en blinde bogen, en een houten dakruiter met lantaarn en achtkante spits op de westelijke nok.",
    realWorld: {
      groundNapM: GROUND_NAP, naveRidgeNapM: 15.12, roofPitchDeg: 49.2, naveEaveNapM: 9.9,
      naveLengthM: 19.0, naveWidthM: 8.8, apseRadiusM: 4.0, apseEaveNapM: 8.65, apseApexNapM: 13.1,
      roofTurretBaseM: 2.0, roofTurretBoxTopNapM: 16.35, roofTurretLanternTopNapM: 18.2, roofTurretTipNapM: 22.6,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Nicolaaskerk_(Oldenzijl)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21321",
      "https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_Oldenzijl",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1651100000011753",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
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
