// Hervormde kerk Visvliet (Gangulfuskerk, rijksmonument 18799), Stichting Oude Groninger Kerken. Gepleisterde
// laatgotische zaalkerk: volgens een gedenksteen in de westgevel gebouwd in 1427, kort daarna naar het oosten
// verlengd en driezijdig gesloten. Dat verlengde deel staat ruim vier graden anders dan het westelijke deel: BAG-
// contour en dakvlakken knikken allebei bij de aansluiting, 11 m uit de westgevel. Eén doorlopende nok onder
// een zadeldak; het koor heeft een driezijdig schilddak. De westgevel is een kale topgevel die als borstwering
// boven het dak uitsteekt; direct daarachter een vierkante, met leien beklede dakruiter (vernieuwd in 1768) met
// galmgaten, een uitstekend voetdak en een achtkante naaldspits. Aan de zuidzijde van het westelijke deel twee
// zware getrapte steunberen met daartussen een spitsboogvenster, en de rondboogingang; in het verlengde deel aan
// beide kanten twee kleine en twee grote rondboogvensters (rond 1700), aan de noordzijde een spitsboogdeur. Het
// koor heeft getrapte steunberen op de hoeken van de oostzijde en grote rondboogvensters in de schuine zijden.
//
// Modelstelsel: +X (u) langs de nok van het oostelijke deel, 5,0 graden ten noorden van oost (BAG-langsgevels 4,96
// en 5,12 graden, vlakfit van beide dakvlakken in AHN dsm_05m 4,8 tot 5,0); +Y (v) naar het noorden. Het
// westelijke deel staat in een eigen stelsel op 9,0 graden (BAG 8,6 en 9,4 graden, vlakfit 9,1). z = 0 op NAP
// +2,3 m, het maaiveld rond de kerk (AHN dtm_05m 2,0 aan de westkant tot 2,6 aan de noordoostkant).
//
// Contour uit de BAG (vereenvoudigd tot twee convexe delen, afwijking hoogstens 9 cm), nok, dakhellingen en het
// koorschild uit AHN dsm_05m (vlakfit per dakvlak, 3D BAG LoD2.2 ter controle), omvang van de dakruiter uit het
// DSM; spits, voetdak, steunberen, borstwering en de gevelindeling geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "hervormde-kerk-visvliet";
const B = -0.3;
const GROUND_NAP = 2.3;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
const rad = (d) => (d * Math.PI) / 180;
// Midden van de BAG-contour.
const ORIGIN = [212588.4, 586965.7];
const AXIS_DEG = 5.0;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];
const WEST_DEG = 9.0 - AXIS_DEG; // westelijk deel t.o.v. het modelstelsel

// RD naar het modelstelsel.
const L = ([x, y]) => {
  const dx = x - ORIGIN[0], dy = y - ORIGIN[1], c = Math.cos(rad(AXIS_DEG)), s = Math.sin(rad(AXIS_DEG));
  return [+(dx * c + dy * s).toFixed(3), +(-dx * s + dy * c).toFixed(3)];
};
// BAG-pand 0056100000001881, vereenvoudigd: knik bij KS/KN tussen het westelijke deel en de verlenging.
const NW = L([212572.96, 586968.391]), SW = L([212573.86, 586959.549]);
const KS = L([212584.561, 586961.169]), KN = L([212584.464, 586970.292]);
const CS = L([212601.748, 586962.661]), E1 = L([212603.832, 586965.797]), E2 = L([212603.351, 586969.356]), CN = L([212600.887, 586971.763]);
const WEST = [SW, KS, KN, NW];
const EAST = [KS, CS, E1, E2, CN, KN];

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const unit = (a) => mul(a, 1 / Math.hypot(...a));
const lerp = (a, b, t) => add(a, mul(sub(b, a), t));
// Buitennormaal van rand a→b van een linksom lopende veelhoek.
const outward = (a, b) => { const d = unit(sub(b, a)); return [d[1], -d[0]]; };
// Convexe veelhoek (linksom) naar buiten verschoven met o (verstek).
const offset = (poly, o) => poly.map((p, i) => {
  const prev = poly[(i + poly.length - 1) % poly.length], next = poly[(i + 1) % poly.length];
  const n1 = outward(prev, p), n2 = outward(p, next), bis = unit(add(n1, n2));
  return add(p, mul(bis, o / dot(bis, n1)));
});
// Prisma onder een stel vlakken z <= a x + b y + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Zadeldak: twee vlakken met helling s vanaf een nok door R in richting deg, op hoogte zr.
const gable = (R, deg, zr, s) => {
  const n = [-Math.sin(rad(deg)), Math.cos(rad(deg))], k = dot(n, R);
  return [[-s * n[0], -s * n[1], zr + s * k], [s * n[0], s * n[1], zr - s * k]];
};
// Schilddakvlak boven rand a→b: op hoogte z0 boven de rand en stijgend met s naar binnen.
const hip = (a, b, z0, s) => { const m = mul(outward(a, b), -1); return [s * m[0], s * m[1], z0 - s * dot(m, a)]; };
// Halve ruimte achter de lijn a→b (links ervan) als vlak voor trimByPlane.
const keepLeft = (solid, a, b) => { const m = mul(outward(a, b), -1); return solid.trimByPlane([m[0], m[1], 0], dot(m, a)); };

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const RIDGE = nap(13.95); // nok, vlakfit 13,87 (west) en 14,0 (oost), 3D BAG 13,85
const SLOPE_W = 1.387, SLOPE_E = 1.38; // dakvlakken 54,2 en 54,1 graden (vlakfit 1,40/1,37 en 1,43/1,33)
const CHOIR_SLOPE = 1.71; // koorschild 59,7 graden (vlakfit oostvlak 1,71; 3D BAG 57 tot 59 graden)
const RIDGE_PT = lerp(KS, KN, 0.5); // beide nokken lopen door het midden van de knik
// Halve breedte tot de nok, loodrecht op een nok in richting deg (graden t.o.v. het modelstelsel).
const halfWidth = (p, deg) => Math.abs(dot(sub(p, RIDGE_PT), [-Math.sin(rad(deg)), Math.cos(rad(deg))]));
const EAVE_E = +(RIDGE - SLOPE_E * halfWidth(CS, 0)).toFixed(3); // goot verlengd deel, NAP +7,66
const CHOIR_EAVE = +(EAVE_E + 0.25).toFixed(3); // koorvlakken net boven de goot (vlakfit oostvlak 8,3 op de muur)
const O = 0.3; // overstek van de goten (AHN: dakrand 0,3 m buiten de BAG-muur aan de zuidkant)
const PARAPET = 0.35, GABLE_T = 0.6; // borstwering van de westgevel boven het dak, dikte van de gevel

const westPlanes = gable(RIDGE_PT, WEST_DEG, RIDGE, SLOPE_W);
const eastPlanes = [...gable(RIDGE_PT, 0, RIDGE, SLOPE_E), hip(CS, E1, CHOIR_EAVE, CHOIR_SLOPE), hip(E1, E2, CHOIR_EAVE, CHOIR_SLOPE), hip(E2, CN, CHOIR_EAVE, CHOIR_SLOPE)];

const parts = [];
// ---------- schip en koor ----------
parts.push(roofed(WEST, westPlanes));
parts.push(roofed(EAST, eastPlanes));
// Overstek met een kraag van 45 graden eronder; aan de westgevel geen overstek.
for (const [poly, planes, slope, west] of [[WEST, westPlanes, SLOPE_W, true], [EAST, eastPlanes, SLOPE_E, false]]) {
  const out = offset(poly, O);
  const eave = RIDGE - slope * halfWidth(poly[0], west ? WEST_DEG : 0);
  const zl = +(Math.min(eave, CHOIR_EAVE) - slope * O - 0.2).toFixed(3);
  let rim = roofed(out, planes, zl - 0.01);
  let collar = hull([...poly.map(([x, y]) => [x, y, zl - O]), ...out.map(([x, y]) => [x, y, zl])]);
  if (west) { rim = keepLeft(rim, NW, SW); collar = keepLeft(collar, NW, SW); }
  parts.push(rim, collar);
}
// Topgevel aan de westzijde: borstwering 0,35 m boven het dak.
{
  const tIn = unit(sub(KS, SW)), tIn2 = unit(sub(KN, NW));
  const strip = [SW, add(SW, mul(tIn, GABLE_T)), add(NW, mul(tIn2, GABLE_T)), NW];
  parts.push(roofed(strip, westPlanes.map(([a, b, c]) => [a, b, c + PARAPET])));
}

// ---------- dakruiter ----------
// Midden 1,6 m achter de westgevel op de nok; onderbouw 2,1 m in het vierkant (AHN: 2,0 bij 2,4 m, bovenkant +16,2).
const T = (() => { const w = lerp(SW, NW, 0.5), d = unit(sub(lerp(KS, KN, 0.5), w)); return add(w, mul(d, 1.6)); })();
const turret = (h, z) => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => {
  const c = Math.cos(rad(WEST_DEG)), s = Math.sin(rad(WEST_DEG));
  return [T[0] + a * c - b * s, T[1] + a * s + b * c, z];
});
const octagon = (r, z) => Array.from({ length: 8 }, (_, k) => {
  const a = rad(WEST_DEG) + Math.PI / 8 + (k * Math.PI) / 4;
  return [T[0] + r * Math.cos(a), T[1] + r * Math.sin(a), z];
});
const BOX_TOP = nap(16.3), SKIRT = 1.25, SPIRE_BASE = nap(16.75), APEX = nap(20.5);
{
  const box = 1.05;
  parts.push(hull([...turret(box, RIDGE - 2.5), ...turret(box, BOX_TOP - (SKIRT - box))]));
  // Voetdak: uitstekende rand op een kraag van 45 graden, dan schuin naar de voet van de spits.
  parts.push(hull([...turret(box, BOX_TOP - (SKIRT - box) - 0.01), ...turret(SKIRT, BOX_TOP)]));
  parts.push(hull([...turret(SKIRT, BOX_TOP - 0.01), ...octagon(0.8, SPIRE_BASE)]));
  // Achtkante naaldspits (bol, staaf en windvaan smaller dan 0,9 m weggelaten).
  parts.push(hull([...octagon(0.8, SPIRE_BASE - 0.01), [T[0], T[1], APEX]]));
}

// ---------- steunberen ----------
// Getrapte steunbeer op punt p van de muur met buitennormaal n: onderste trap diep d1 tot h1, bovenste d2 tot h2,
// met afzaten van 50 graden.
const buttress = (p, n, w, d1, h1, d2, h2) => {
  const t = [-n[1], n[0]], k = 1.2;
  const stage = (d, h) => {
    const pts = [];
    for (const a of [-w / 2, w / 2]) {
      for (const [dd, z] of [[-0.4, B], [-0.4, h], [d, B], [d, h - d * k]]) {
        const q = add(add(p, mul(t, a)), mul(n, dd));
        pts.push([q[0], q[1], z]);
      }
    }
    return hull(pts);
  };
  return union([stage(d1, h1), stage(d2, h2)]);
};
{
  const nS = outward(SW, KS), along = unit(sub(KS, SW));
  for (const s of [1.5, 6.8]) parts.push(buttress(add(SW, mul(along, s)), nS, 1.0, 1.0, 3.8, 0.55, 5.2));
  // Koor: steunberen op de hoeken van de oostzijde, naar buiten langs de bissectrice.
  for (const [a, p, b] of [[CS, E1, E2], [E1, E2, CN]]) {
    const n = unit(add(outward(a, p), outward(p, b)));
    parts.push(buttress(p, n, 0.95, 0.9, 3.4, 0.5, 4.8));
  }
}

let solid = union(parts);

// ---------- vensters en deuren als blinde nissen ----------
// Nis met een spitse top (50 graden, printbaar), `depth` diep de muur in; p op het geveloppervlak, n de buitennormaal.
// De rondboogvensters zijn zo ook als spitse nis gemaakt.
const niche = (p, n, w, z0, z1, depth = 0.35) => {
  const r = w / 2, t = [-n[1], n[0]], pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]])
    for (const d of [-depth, 0.6]) { const q = add(add(p, mul(t, a)), mul(n, d)); pts.push([q[0], q[1], z]); }
  return hull(pts);
};
const cuts = [];
const onWall = (a, b, s) => [add(a, mul(unit(sub(b, a)), s)), outward(a, b)];
{
  // Westelijk deel, zuid: spitsboogvenster tussen de steunberen en de rondboogingang.
  let [p, n] = onWall(SW, KS, 4.15); cuts.push(niche(p, n, 1.3, 1.1, 5.0));
  [p, n] = onWall(SW, KS, 8.8); cuts.push(niche(p, n, 1.5, B + 0.3, 2.9, 0.3));
  // Westelijk deel, noord: klein venster hoog in de muur.
  [p, n] = onWall(KN, NW, 4.5); cuts.push(niche(p, n, 0.9, 3.0, 4.7));
  // Verlengd deel: twee kleine en twee grote rondboogvensters aan beide kanten.
  for (const [a, b, rev] of [[KS, CS, false], [CN, KN, true]]) {
    const len = Math.hypot(...sub(b, a));
    for (const [s, w, z0, z1] of [[2.8, 1.0, 2.6, 4.9], [5.6, 1.0, 2.6, 4.9], [9.8, 1.6, 2.0, 5.0], [13.6, 1.6, 2.0, 5.0]]) {
      const [q, m] = onWall(a, b, rev ? len - s : s);
      cuts.push(niche(q, m, w, z0, z1));
    }
  }
  // Spitsboogdeur in de noordgevel net oostelijk van de knik.
  [p, n] = onWall(CN, KN, Math.hypot(...sub(KN, CN)) - 1.2); cuts.push(niche(p, n, 1.1, B + 0.3, 2.7, 0.3));
  // Koor: grote rondboogvensters in de schuine zijden.
  for (const [a, b] of [[CS, E1], [E2, CN]]) { const q = lerp(a, b, 0.5); cuts.push(niche(q, outward(a, b), 1.5, 2.0, 5.0)); }
  // Westgevel: gedenksteen van 1427 en een klein venster als ondiepe nissen.
  [p, n] = onWall(NW, SW, 4.45); cuts.push(niche(p, n, 1.0, 2.2, 3.6, 0.3));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

const groundSamplePoints = [
  ...[0.15, 0.5, 0.85].map((t) => add(lerp(SW, KS, t), mul(outward(SW, KS), 0.8))),
  ...[0.35, 0.8].map((t) => add(lerp(KS, CS, t), mul(outward(KS, CS), 0.8))),
  ...[0.15, 0.5, 0.85].map((t) => add(lerp(CN, KN, t), mul(outward(CN, KN), 0.8))),
  ...[0.3, 0.75].map((t) => add(lerp(KN, NW, t), mul(outward(KN, NW), 0.8))),
  add(lerp(SW, NW, 0.5), mul(outward(NW, SW), 0.8)),
  add(lerp(E1, E2, 0.5), mul(outward(E1, E2), 1.0)),
].map(([x, y]) => [+x.toFixed(2), +y.toFixed(2)]);

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Hervormde kerk Visvliet",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0056100000001881"],
    description: "Oorsprong in het midden van de BAG-contour, X langs de nok van het oostelijke deel (5,0 graden ten noorden van oost); gepleisterde laatgotische zaalkerk met een knik van 4 graden waar de verlenging aansluit, zadeldak met driezijdig koorschild en overstek, westelijke topgevel met borstwering en daarachter een leien dakruiter met voetdak en achtkante naaldspits, twee getrapte steunberen aan de zuidzijde, steunberen op de koorhoeken en vensters en deuren als blinde nissen.",
    realWorld: {
      groundNapM: GROUND_NAP, ridgeNapM: 13.95, eaveNapM: +(EAVE_E + GROUND_NAP).toFixed(2), roofPitchDeg: 54.1, choirPitchDeg: 59.7,
      turretBaseTopNapM: 16.3, spireBaseNapM: 16.75, spireApexNapM: 20.5,
      lengthM: 30.8, widthM: 9.1, kinkDeg: 4.0, turretBaseM: 2.1,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Kerk_van_Visvliet",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Visvliet)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18799",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000001881",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit de geschreven STL.
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
