// Helperkerk, Coendersweg 58 in Helpman (Groningen), gemeentelijk monument 100891, BAG-pand
// 0014100010907537 (BAG-bouwjaar 1885). Gebouwd in 1900 als Nederduitsch Hervormde kerk in
// laat-eclectische stijl, ingewijd op 23 december 1900, ter vervanging van een kerk uit 1875 aan de
// Helperkerkstraat. In 1938 is de kerk naar het oosten verlengd en verbreed (Nijhuis & Reker); sinds
// 1991 is ze van de Evangelische Gemeente Groningen.
//
// Opbouw: een bakstenen zaal met zadeldak en een topgevel naar de Coendersweg (west), met witte
// hoekpijlers, een rondboogfries langs de dakrand en twee spitsboogvensters; middenvoor een
// vierkante toren met rondboogdeur, een hoge rondboognis, een rondboogvenster, wijzerplaat en
// galmgaten, een witte kroonlijst en een achtkante leien spits met een klokvormige voet. Aan de
// oostkant de bredere vleugel van 1938 onder een schilddak waar de nok van het schip in uitloopt,
// met aan weerszijden een laag portaal met plat dak.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 17,5 graden ten noorden van
// oost (BAG-gevels en vlakfit van de dakvlakken in het AHN-DSM), +Y naar het noorden; de toren en de
// voorgevel liggen op -X, de vleugel van 1938 op +X en sluit daar aan op het buurpand. z = 0 op het
// maaiveld rond de kerk, NAP +5,90 m (AHN dtm_05m 5,8 tot 6,05).
//
// Contour uit de BAG; dakvlakken, nok, goten, de schilden van de vleugel, de torenkroonlijst en de
// spits uit AHN dsm_05m; gevelindeling, pijlers, vensters, torengeledingen en de vorm van de spits
// geschat uit foto's (Wikimedia Commons, Reliwiki) en de PDOK-luchtfoto.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "helperkerk-groningen";
const B = -0.4;
const GROUND_NAP = 5.9;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de noklijn van het schip, halverwege de BAG-contour in lengterichting.
const ORIGIN = [234928.88, 579820.79];
const AXIS_DEG = 17.5;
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

// ---------- schip (1900, verlengd 1938) ----------
// BAG: voorgevel op u = -12,87, langsgevels op y = ±4,88 (9,76 m breed). AHN-vlakfit (u -12..-1):
// beide dakvlakken 0,703 m per m (35,1 graden), nok op y = 0 en NAP +16,51 m, horizontaal tot in
// het schilddak van de vleugel (u = 7,64). Overstek van 0,35 m met een witte boeiboord op een
// schuine kraag.
const RIDGE = nap(16.51);
const K = 0.703;
const HV = 4.88;
const WEST = -12.87;
const WING_W = 2.4; // westgevel van de vleugel van 1938 (dakrand AHN en luchtfoto op u ≈ 2,1)
const APEX_U = 7.64;
const OVER = 0.35;
const navePlanes = [[0, K, RIDGE], [0, -K, RIDGE]];
const FASCIA = RIDGE - K * (HV + OVER) - 0.25; // onderkant van de dakrand
const naveWalls = prism(rect(WEST, -HV, WING_W + 0.5, HV), B, FASCIA + 0.3);
const naveRoof = roofed(rect(WEST, -HV - OVER, APEX_U, HV + OVER), navePlanes).trimByPlane([0, 0, 1], FASCIA);
const naveKraag = hull([...ring(rect(WEST, -HV, WING_W, HV), FASCIA - OVER), ...ring(rect(WEST, -HV - OVER, WING_W, HV + OVER), FASCIA + 0.01)]);

// Voorgevel: topgevel van 0,9 m dik met een witte afdekking 0,4 m boven het dakvlak (DSM 9,3 tot
// 9,7 boven het AHN-maaiveld op de gevel), witte hoekpijlers van 1,0 m die 0,3 m voor de gevel en
// buiten de langsgevels staan, tot de goot met een afgeschuinde kop.
const COPING = 0.4;
const gable = roofed(rect(WEST, -HV, WEST + 0.9, HV), navePlanes.map(([a, b, c]) => [a, b, c + COPING]));
const PIER_TOP = nap(13.3);
const piers = [-1, 1].map((s) => {
  const box = [WEST - 0.3, Math.min(s * (HV - 0.7), s * (HV + 0.3)), WEST + 0.7, Math.max(s * (HV - 0.7), s * (HV + 0.3))];
  const shaft = prism(rect(...box), B, PIER_TOP);
  const cap = hull([...ring(rect(...box), PIER_TOP - 0.01), ...ring(grow(box, -0.25), PIER_TOP + 0.25)]);
  return union([shaft, cap]);
});

// Langsgevels: lisenen van 0,9 m breed en 0,3 m voor de muur tot onder de kraag, met daartussen
// hoge spitsboogvensters (foto vanuit het zuidwesten; noordgevel gelijk aangenomen).
const LISENE_U = [-9.1, -6.1, -3.1, -0.1];
const lisenes = LISENE_U.flatMap((u) => [-1, 1].map((s) =>
  prism(rect(u - 0.45, Math.min(s * (HV - 0.1), s * (HV + 0.3)), u + 0.45, Math.max(s * (HV - 0.1), s * (HV + 0.3))), B, FASCIA - OVER + 0.02),
));

// ---------- vleugel van 1938 ----------
// BAG: u 2,4..12,78 (oostgevel tegen het buurpand), y -7,18..6,99. Schilddak, AHN-vlakfit: oost-
// en westschild 0,634 m per m (32,4 graden), noord- en zuidschild 0,733 m per m (36,2 graden); korte
// nok dwars op het schip op u = 7,64 van y = -2,03 tot 2,27, even hoog als de nok van het schip.
const WE = 12.78, WN = 6.99, WS = -7.18;
const KE = 0.634, KN = 0.733;
const wingPlanes = [
  [-KE, 0, RIDGE + KE * APEX_U],
  [KE, 0, RIDGE - KE * APEX_U],
  [0, -KN, RIDGE + KN * 2.27],
  [0, KN, RIDGE + KN * 2.03],
];
// Onderkant van de dakrand op het laagste punt (zuidschild); de andere randen krijgen een hogere boeiboord.
const WING_FASCIA = RIDGE - KN * (2.03 - (WS - OVER)) - 0.25;
const wingBox = [WING_W, WS, WE, WN];
const wingWalls = prism(rect(...wingBox), B, WING_FASCIA + 0.3);
const wingRoof = roofed(rect(WING_W - OVER, WS - OVER, WE, WN + OVER), wingPlanes).trimByPlane([0, 0, 1], WING_FASCIA);
const wingKraag = hull([...ring(rect(...wingBox), WING_FASCIA - OVER), ...ring(rect(WING_W - OVER, WS - OVER, WE, WN + OVER), WING_FASCIA + 0.01)]);

// Lage portalen met plat dak in de hoeken tussen schip en vleugel (AHN 2,5 m boven het maaiveld).
const PORCH_TOP = nap(8.18);
const porches = [
  prism(rect(0.1, HV - 0.2, WING_W + 0.2, WN), B, PORCH_TOP),
  prism(rect(0.24, WS, WING_W + 0.2, -HV + 0.2), B, PORCH_TOP),
];

// ---------- toren ----------
// BAG: 2,73 bij 2,64 m voor het midden van de voorgevel. Witte kroonlijst met 0,3 m overstek op een
// schuine kraag, bovenkant NAP +21,2 m (DSM 15,3 tot 15,6 boven het AHN-maaiveld). Achtkante leien
// spits met een klokvormige voet: van 2,9 m over de vlakken op de kroonlijst naar 1,7 en 1,2 m, de
// top (zonder makelaar en haan) op NAP +26,1 m (hoogste DSM-punt NAP 25,98).
const T0 = WEST - 2.73, T1 = WEST, TH = 1.32;
const towerBox = [T0, -TH, T1, TH];
const TC = (T0 + T1) / 2;
const CORNICE_TOP = nap(21.2);
const shaft = prism(rect(...towerBox), B, CORNICE_TOP - 0.6);
const cornice = union([
  hull([...ring(rect(...towerBox), CORNICE_TOP - 0.9), ...ring(grow(towerBox, 0.3), CORNICE_TOP - 0.6)]),
  prism(grow(towerBox, 0.3), CORNICE_TOP - 0.61, CORNICE_TOP),
]);
const oct = (w, z) => ring(circle([TC, 0], w / 2 / Math.cos(Math.PI / 8), 8, Math.PI / 8), z);
const SPIRE_TOP = nap(26.1);
const spire = union([
  hull([...oct(2.9, CORNICE_TOP - 0.01), ...oct(1.7, CORNICE_TOP + 0.7)]),
  hull([...oct(1.7, CORNICE_TOP + 0.7), ...oct(1.2, CORNICE_TOP + 1.4)]),
  hull([...oct(1.2, CORNICE_TOP + 1.4), [TC, 0, SPIRE_TOP]]),
]);

let church = union([naveWalls, naveRoof, naveKraag, gable, ...piers, ...lisenes, wingWalls, wingRoof, wingKraag, ...porches, shaft, cornice, spire]);

// ---------- gevelopeningen ----------
const N = [0, 1], S = [0, -1], Wd = [-1, 0], E = [1, 0];
const cuts = [];
// Langsgevels van het schip: vier spitsboogvensters per kant tussen de lisenen.
for (const u of [-10.6, -7.6, -4.6, -1.6]) for (const [s, nrm] of [[1, N], [-1, S]]) cuts.push(niche([u, s * HV], nrm, 1.0, 2.1, 6.1));
// Voorgevel: twee brede spitsboogvensters naast de toren.
for (const v of [-2.65, 2.65]) cuts.push(niche([WEST, v], Wd, 1.8, 2.8, 6.6));
// Toren: rondboogdeur in een witte omlijsting, daarboven de hoge nis tot 9,7 m (voorkant), het
// rondboogvenster, de wijzerplaat en twee galmgaten per kant.
cuts.push(niche([T0, 0], Wd, 1.4, 0, 3.2, 0.45));
cuts.push(niche([T0, 0], Wd, 1.7, 5.3, 9.7, 0.3));
for (const [p, nrm] of [[[T0, 0], Wd], [[TC, TH], N], [[TC, -TH], S]]) cuts.push(niche(p, nrm, 0.9, 10.4, 12.1, 0.3));
for (const [p, nrm, t] of [[[T0, 0], Wd, [0, 1]], [[TC, TH], N, [1, 0]], [[TC, -TH], S, [1, 0]], [[T1, 0], E, [0, 1]]]) {
  cuts.push(niche(p, nrm, 0.9, 12.9, 13.75, 0.3));
  for (const d of [-0.42, 0.42]) cuts.push(niche([p[0] + t[0] * d, p[1] + t[1] * d], nrm, 0.45, 13.95, 14.65, 0.3));
}
church = church.subtract(union(cuts));

{
  const parts = church.decompose();
  if (parts.length !== 1) throw new Error(`kerk: ${parts.length} delen`);
  if (church.genus() !== 0) console.warn(`kerk: genus ${church.genus()}`);
}

// Maaiveldpunten 0,8 tot 1 m buiten de gevels: langs beide langsgevels van schip en vleugel en voor
// de toren en de voorgevel; de oostgevel staat tegen het buurpand. AHN-maaiveld NAP +5,8 tot 6,05.
const groundSamplePoints = [
  [-11, 5.8], [-6, 5.8], [-1.5, 5.8], [4, 8.0], [9, 8.0],
  [-11, -5.8], [-6, -5.8], [-1.5, -5.8], [4, -8.2], [9, -8.2],
  [-16.4, -1.8], [-16.4, 1.8], [-13.8, 3.6], [-13.8, -3.6],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Helperkerk Groningen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.4,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0014100010907537"],
    description:
      "Oorsprong op de nok van het schip op het maaiveld (NAP +5,90 m), +X langs de nok naar het oosten, toren en voorgevel aan de Coendersweg op -X; zaalkerk van 1900 met topgevel, witte hoekpijlers, lisenen en spitsboogvensters, middentoren met kroonlijst en achtkante spits met klokvormige voet, en de bredere vleugel van 1938 onder een schilddak; dakvlakken en hoogtes uit het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveWidthM: 2 * HV,
      lengthM: +(WE - T0).toFixed(2),
      ridgeNapM: 16.51,
      navePitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      naveEaveNapM: +(RIDGE - K * HV + GROUND_NAP).toFixed(2),
      wingM: [+(WE - WING_W).toFixed(2), +(WN - WS).toFixed(2)],
      towerM: [2.73, 2.64],
      towerCorniceNapM: 21.2,
      spireTopNapM: 26.1,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010907537",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://nl.wikipedia.org/wiki/Helperkerk",
      "https://reliwiki.nl/index.php/Groningen,_Coendersweg_58_-_Helperkerk",
      "https://commons.wikimedia.org/wiki/File:20120610_Helperkerk_Helpman_Groningen_NL.jpg",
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
