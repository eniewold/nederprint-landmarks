// Christelijke Gereformeerde Kerk Poederoijen (Maasdijk): eenvoudige
// schuurkerk van de afgescheiden gemeente aan de binnenkant van de Maasdijk,
// gemeentelijk monument. Een zaal onder een zadeldak van 44 graden met
// bakstenen topgevels, gepleisterde zijmuren met lisenen en rondboogvensters,
// en aan de zuidoostkant een lager deel (uitbreiding van 1998) met een nok
// 0,74 m lager en een eigen bakstenen topgevel. Op de drie topgevels staat een
// gemetseld blok op de top en een opgetrokken gevelrand met schouderstukken.
// Eén BAG-pand (0297100000000817, BAG-bouwjaar 1900; Wikipedia noemt 1835).
//
// Gebouwstelsel: u loopt langs de as van de noordwestgevel (met de deur) naar
// de zuidoostgevel, -49,3 graden van RD-oost (BAG-gevels -49,4, nok in de
// 3D BAG -48,9); v naar het noordoosten, weg van de dijk. Hoogtes in meters
// boven NAP +4,3 (AHN dtm_05m aan de noordwest- en noordoostkant 4,2-4,5; de
// dijkberm aan de zuidwestkant ligt op 5,1-5,4, de dijkweg op 5,6).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "christelijke-gereformeerde-kerk-poederoijen";
const B = -0.3;
const GROUND_NAP = 4.3;
const O = [133351.6, 421627.0];
const DEG = -49.3;
const axis = [+Math.cos((DEG * Math.PI) / 180).toFixed(5), +Math.sin((DEG * Math.PI) / 180).toFixed(5)];

// Prisma onder een of meer dakvlakken z = a u + b v + c.
const roofed = (poly, planes, z = 30) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, z0, u1, v1, z1) => prism(rect(u0, v0, u1, v1), z0, z1);

// ---------- plattegrond (BAG / 3D BAG) ----------
// Gevels: noordwest u = -9,21, zuidoost u = 9,30, zuidwest v = -3,23,
// noordoost v = 3,27; de nokstap ligt op u = 4,0.
const UW = -9.21, UE = 9.3, US = 4.0, VS = -3.23, VN = 3.27, VR = 0.02;
// Dakhelling 0,975 (44,3 graden, 3D BAG 43,5-44,9) voor beide delen.
const SLOPE = 0.975;
// Zaal: nok NAP +11,86 (3D BAG 11,88, AHN 11,6-12,0), goten +8,69.
const RIDGE = 11.86 - GROUND_NAP;
// Lager deel: nok NAP +11,12 (3D BAG 11,13, AHN 10,9-11,1), goten +7,95.
const RIDGE_LOW = 11.12 - GROUND_NAP;
const halfW = (VN - VS) / 2;
const EAVE = RIDGE - SLOPE * halfW;
const EAVE_LOW = RIDGE_LOW - SLOPE * halfW;
const planes = (ridge, lift = 0) => [
  [0, SLOPE, ridge + lift - SLOPE * VR],
  [0, -SLOPE, ridge + lift + SLOPE * VR],
];

const hall = roofed(rect(UW, VS, US, VN), planes(RIDGE));
const lower = roofed(rect(US - 0.1, VS, UE, VN), planes(RIDGE_LOW));

// ---------- gootlijsten ----------
// Dakvoet 0,25 m over de gevel (AHN-DSM 0,3 m buiten de muren nog 8 m), met
// een boeiboord van 0,1 m en een schuine onderkant van 45 graden naar de muur.
const OVER = 0.25;
const cornice = (u0, u1, ridge) => {
  const eave = ridge - SLOPE * halfW;
  const zEdge = eave - SLOPE * OVER - 0.1;
  const out = [];
  for (const [vWall, sgn] of [[VS, -1], [VN, 1]]) {
    const vEdge = vWall + sgn * OVER;
    let s = roofed(rect(u0, Math.min(vEdge, vWall - sgn * 0.6), u1, Math.max(vEdge, vWall - sgn * 0.6)), planes(ridge));
    // houd z - sgn*v >= zEdge - sgn*vEdge (45 graden onder de overstek)
    const n = Math.SQRT2;
    s = s.trimByPlane([0, -sgn / n, 1 / n], (zEdge - sgn * vEdge) / n);
    out.push(s);
  }
  return union(out);
};
const cornices = [cornice(UW + 0.5, US, RIDGE), cornice(US, UE - 0.5, RIDGE_LOW)];

// ---------- topgevels ----------
// Gevelrand (bakstenen boord) 0,2 m boven de pannen, 0,5 m dik, tot 0,1 m
// buiten de zijmuren; schouderstukken op de hoeken 0,3 m buiten de muur tot
// 0,45 m boven de goot; op de top een gemetseld blok van 0,9 bij 0,7 m dat
// 0,9 m boven de nok uitsteekt (foto's van noordwest en zuidoost).
const verge = (u0, u1, ridge, side = 0.1) => roofed(rect(u0, VS - side, u1, VN + side), planes(ridge, 0.2));
const apex = (u0, u1, ridge) => box(u0, VR - 0.45, ridge - 1.0, u1, VR + 0.45, ridge + 0.9);
// Schouderstuk; `toGround` laat het als bakstenen hoekpijler tot de voet lopen,
// anders rust het met een schuine onderkant van 45 graden op de muur.
const kneeler = (u0, u1, eave, toGround) => {
  const out = [];
  for (const [vWall, sgn] of [[VS, -1], [VN, 1]]) {
    const vOut = vWall + sgn * 0.3, vIn = vWall - sgn * 0.6, zTop = eave + 0.45;
    if (toGround) out.push(box(u0, Math.min(vOut, vIn), B, u1, Math.max(vOut, vIn), zTop));
    else {
      const zb = eave - 0.35;
      const pts = [];
      for (const u of [u0, u1]) pts.push([u, vOut, zb], [u, vWall, zb - 0.3], [u, vIn, zb - 0.3], [u, vOut, zTop], [u, vIn, zTop]);
      out.push(hull(pts));
    }
  }
  return union(out);
};
const gables = [
  // Noordwestgevel van de zaal (met de deur).
  verge(UW - 0.05, UW + 0.5, RIDGE), apex(UW - 0.05, UW + 0.65, RIDGE), kneeler(UW - 0.05, UW + 0.6, EAVE, true),
  // Zuidoostgevel van de zaal, boven het lagere dak (foto van het zuiden).
  verge(US - 0.5, US, RIDGE, 0), apex(US - 0.7, US, RIDGE), kneeler(US - 0.6, US, EAVE, false),
  // Zuidoostgevel van het lagere deel, metselwerk tot de grond.
  verge(UE - 0.5, UE + 0.05, RIDGE_LOW), apex(UE - 0.65, UE + 0.05, RIDGE_LOW), kneeler(UE - 0.6, UE + 0.05, EAVE_LOW, true),
];

// ---------- lisenen ----------
// Gepleisterde lisenen van 0,45 m breed en 0,2 m diep tussen de vensters,
// tot onder de gootlijst.
const BAY = (US - (UW + 0.6)) / 4;
const pilasterU = [1, 2, 3].map((k) => UW + 0.6 + k * BAY);
const lowerPilasterU = [US + (UE - 0.6 - US) / 2];
const pilasters = [];
for (const [vWall, sgn] of [[VS, -1], [VN, 1]]) {
  for (const u of pilasterU) pilasters.push(box(u - 0.225, Math.min(vWall, vWall + sgn * 0.2), B, u + 0.225, Math.max(vWall, vWall + sgn * 0.2), EAVE - 0.4));
  for (const u of lowerPilasterU) pilasters.push(box(u - 0.225, Math.min(vWall, vWall + sgn * 0.2), B, u + 0.225, Math.max(vWall, vWall + sgn * 0.2), EAVE_LOW - 0.4));
}

let solid = union([hall, lower, ...cornices, ...gables, ...pilasters]);

// ---------- vensters en deuren als blinde nissen (0,3 m) ----------
// Rondboog benaderd met een spitse top, zodat het plafond printbaar is.
// `out` is de richting van de buitennormaal in graden in het gebouwstelsel
// (zuidwest -90, noordoost 90, zuidoost 0, noordwest 180).
const niche = ([cu, cv], w, z0, z1, out, depth = 0.3) => {
  const r = w / 2, prof = [[-r, z0], [r, z0], [r, z1 - r * 0.9], [0, z1], [-r, z1 - r * 0.9]];
  const local = [];
  for (const [a, z] of prof) for (const d of [-0.3, depth]) local.push([a, d, z]);
  return hull(local).rotate([0, 0, out + 90]).translate([cu, cv, 0]);
};
const cuts = [];
// Zaal: vier rondboogvensters per zijgevel, midden tussen de lisenen
// (zuidwestgevel op foto's; de noordoostgevel is gelijk aangenomen).
const bayCentres = [0, 1, 2, 3].map((k) => UW + 0.6 + (k + 0.5) * BAY);
for (const u of bayCentres) cuts.push(niche([u, VS], 1.2, 1.65, 3.75, -90), niche([u, VN], 1.2, 1.65, 3.75, 90));
// Lager deel: twee kleinere rondboogvensters per zijgevel.
for (const u of [US + (lowerPilasterU[0] - US) / 2, lowerPilasterU[0] + (UE - 0.6 - lowerPilasterU[0]) / 2]) {
  cuts.push(niche([u, VS], 0.95, 1.5, EAVE_LOW - 0.65, -90), niche([u, VN], 0.95, 1.5, EAVE_LOW - 0.65, 90));
}
// Noordwestgevel: deur in een gemetselde rondboog.
cuts.push(niche([UW, 0.3], 1.3, B, 2.2, 180));
// Zuidoostgevel: groot rondboogvenster rechts en een deur links (foto van het zuiden).
cuts.push(niche([UE, 1.3], 1.0, 1.4, 2.9, 0), niche([UE, -1.1], 1.0, B, 2.1, 0));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Christelijke Gereformeerde Kerk Poederoijen",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-7, 4.0], [-3, 4.0], [1, 4.0], [6, 4.0], [-7, -3.9], [-2, -3.9], [3, -3.9], [7.5, -3.9], [-9.9, -1.5], [-9.9, 1.8], [9.9, -1.5], [9.9, 1.8]],
    replacesBuildings: ["NL.IMBAG.Pand.0297100000000817"],
    description: "Schuurkerk aan de Maasdijk: zaal met zadeldak en bakstenen topgevels met gevelrand, schouderstukken en topblok, gepleisterde zijgevels met lisenen en rondboogvensters, en een lager zuidoostelijk deel; X langs de as van de noordwestgevel naar de zuidoostgevel (-49,3 graden van RD-oost), oorsprong in het midden van de plattegrond.",
    realWorld: {
      groundNapM: GROUND_NAP,
      ridgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      eaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      lowerRidgeNapM: +(GROUND_NAP + RIDGE_LOW).toFixed(2),
      lowerEaveNapM: +(GROUND_NAP + EAVE_LOW).toFixed(2),
      lengthM: +(UE - UW).toFixed(2),
      widthM: +(VN - VS).toFixed(2),
      hallLengthM: +(US - UW).toFixed(2),
      roofPitchDeg: +((Math.atan(SLOPE) * 180) / Math.PI).toFixed(1),
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Christelijke_Gereformeerde_Kerk_(Poederoijen)",
      "https://www.openstreetmap.org/way/270732139",
      "https://www.wikidata.org/wiki/Q42268000",
      "https://commons.wikimedia.org/wiki/File:Poederoijen_Chr._Geref._Kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:C-G-K_Christelijke-Gereformeerde-Kerk_Poederoijen.jpg",
      "https://commons.wikimedia.org/wiki/File:C-G-K_Christelijke-Gereformeerde-Kerk_Poederoijen_3.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000000817",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit dezelfde geometrie.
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
