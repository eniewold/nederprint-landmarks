// Georgiuskerk Stitswerd (Stitswerderweg 8, rijksmonument sinds 1972), aan de rand van de deels afgegraven
// dorpswierde. Rechthoekige, recht gesloten zaalkerk uit de dertiende eeuw, in het begin van de vijftiende eeuw
// en in 1848 ingrijpend verbouwd en rondom gepleisterd (blokpleister). Een schilddak over het hele schip met een
// witte, geprofileerde kroonlijst; aan de westzijde een houten dakruiter (waarschijnlijk 1656) met een vierkante
// witte onderbouw met uurwerk en galmgaten, een uitzwenkend voetdak en een ingesnoerde achtkante spits. In elke
// langsgevel drie grote spitsboogvensters, één per travee; aan de zuidzijde in de westelijke travee een deur. In
// de oostgevel de ingang van 1848 met een eclectische omlijsting en daarboven een spitsboogvenster.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 3,87 graden ten zuiden van oost (BAG-langsgevels;
// de vlakfit van beide dakvlakken in AHN dsm_05m wijkt minder dan 0,6 graden af), +Y (v) naar het noorden.
// z = 0 op NAP +3,4 m, het maaiveld rond de kerk (AHN dtm_05m 3,2 tot 3,6).
//
// Contour uit de BAG, dakvlakken, goot, nok en de onderbouw van de dakruiter uit AHN dsm_05m (vlakfit per dakvlak,
// 3D BAG LoD2.2 ter controle); spits, voetdak, kroonlijst en de gevelindeling geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-georgiuskerk-stitswerd";
const B = -0.3;
const GROUND_NAP = 3.4;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van de BAG-contour, op de nok.
const ORIGIN = [235650.39, 597873.67];
const AXIS_DEG = -3.87;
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
const square = (cx, cy, h, z) => [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]];
const octagon = (cx, cy, r, z) => Array.from({ length: 8 }, (_, k) => {
  const a = Math.PI / 8 + (k * Math.PI) / 4;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
});

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const U = 8.72, V = 4.13; // halve lengte en breedte van de muren (BAG 17,45 bij 8,27 m)
const EAVE = nap(9.28); // goot op de muurlijn (vlakfit: zijvlakken 9,26, oostschild 9,30)
const SIDE = 1.37; // zijvlakken 53,9 graden (vlakfit 1,39 zuid en 1,35 noord)
const RIDGE = +(EAVE + SIDE * V).toFixed(3); // nok NAP +14,94 (vlakfit 14,92, 3D BAG 14,87)
const HIP = 1.68; // schilden 59,2 graden (vlakfit oost 1,66, west 1,72; 3D BAG 59 en 60 graden)
const CORNICE = 0.35; // uitsteek van de kroonlijst (AHN: dakrand tot 0,4 m buiten de BAG-contour)
// Dakruiter op het westelijke eind van de nok (AHN: onderbouw van u -6,7 tot -4,2).
const R = { u: -5.4, v: 0, box: 1.25, skirt: 1.45 };
const BOX_TOP = nap(16.3), SPIRE_BASE = nap(17.6), NECK = nap(19.0), APEX = nap(23.3);

// ---------- schip ----------
const parts = [];
parts.push(roofed(rect(-U, -V, U, V), [
  [0, SIDE, RIDGE], // zuidvlak
  [0, -SIDE, RIDGE], // noordvlak
  [-HIP, 0, EAVE + HIP * U], // oostschild
  [HIP, 0, EAVE + HIP * U], // westschild
]));
// Kroonlijst rondom: een rand van 0,35 m tot net boven de goot op een kraag van 45 graden.
{
  const o = CORNICE;
  const wall = [[-U, -V], [U, -V], [U, V], [-U, V]];
  const out = [[-U - o, -V - o], [U + o, -V - o], [U + o, V + o], [-U - o, V + o]];
  parts.push(hull([...wall.map(([x, y]) => [x, y, EAVE - 2 * o]), ...out.map(([x, y]) => [x, y, EAVE - o])]));
  parts.push(prism(out, EAVE - o - 0.01, EAVE + 0.05));
}

// ---------- dakruiter ----------
{
  const { u, v, box, skirt } = R;
  // Witte onderbouw, van binnen het dak tot de voet van het voetdak.
  parts.push(prism(rect(u - box, v - box, u + box, v + box), EAVE + 3, BOX_TOP));
  // Uitstekende rand van het voetdak op een kraag van 45 graden, daarboven het voetdak tot de spits.
  parts.push(hull([...square(u, v, box, BOX_TOP - (skirt - box)), ...square(u, v, skirt, BOX_TOP)]));
  parts.push(hull([...square(u, v, skirt, BOX_TOP - 0.01), ...octagon(u, v, 0.85, SPIRE_BASE)]));
  // Ingesnoerde achtkante spits: eerst van 1,6 naar 1,0 m breed, dan recht naar de top.
  parts.push(hull([...octagon(u, v, 0.85, SPIRE_BASE - 0.01), ...octagon(u, v, 0.55, NECK)]));
  parts.push(hull([...octagon(u, v, 0.55, NECK - 0.01), [u, v, APEX]]));
}

let solid = union(parts);

// ---------- vensters en deuren als blinde nissen ----------
const cuts = [];
const SILL = 1.8, TOP = 4.95; // spitsboogvensters in de langsgevels
for (const u of [5.4, -0.3, -5.8]) cuts.push(niche([u, -V], [0, -1], 1.5, SILL, TOP));
cuts.push(niche([-7.4, -V], [0, -1], 1.0, B + 0.3, 2.4, 0.3)); // zijdeur in de westelijke travee
cuts.push(niche([4.2, V], [0, 1], 1.8, SILL - 0.2, TOP + 0.05)); // groter oostelijk venster in de noordgevel
for (const u of [-1.5, -6.3]) cuts.push(niche([u, V], [0, 1], 1.5, SILL, TOP));
// Oostgevel: ingang van 1848 met daarboven een spitsboogvenster.
cuts.push(niche([U, 0], [1, 0], 1.2, B + 0.3, 2.5, 0.3));
cuts.push(niche([U, 0], [1, 0], 1.55, 3.0, 5.1));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Georgiuskerk Stitswerd",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-6, -4.9], [0, -4.9], [6, -4.9], [-6, 4.9], [0, 4.9], [6, 4.9],
      [9.5, -2], [9.5, 2], [-9.5, -2], [-9.5, 2],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.1651100000012708"],
    description: "Oorsprong in het midden van de BAG-contour, X langs de nok naar het oosten (3,87 graden ten zuiden van oost); gepleisterde, recht gesloten zaalkerk onder een schilddak met kroonlijst, drie spitsboogvensters per langsgevel, de ingang met venster in de oostgevel en een houten dakruiter met voetdak en ingesnoerde achtkante spits op het westelijke eind van de nok.",
    realWorld: {
      groundNapM: GROUND_NAP, eaveNapM: 9.28, ridgeNapM: 14.94, roofPitchDeg: 53.9, hipPitchDeg: 59.2,
      turretBaseTopNapM: 16.3, spireBaseNapM: 17.6, spireApexNapM: 23.3,
      lengthM: 17.45, widthM: 8.27, turretBaseM: 2.5,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Georgiuskerk_(Stitswerd)",
      "https://commons.wikimedia.org/wiki/Category:Sint-Joriskerk,_Stitswerd",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1651100000012708",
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
