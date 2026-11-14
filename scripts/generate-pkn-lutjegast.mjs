// PKN Lutjegast (Abel Tasmanweg 99), de voormalige gereformeerde kerk uit 1921-1922 naar ontwerp van J. de Haan:
// een torenloze kruiskerk in expressionistische trant. Op een bijna vierkante zaal liggen twee even hoge zadeldaken
// kruiselings over elkaar (nok noord-zuid en nok oost-west, kilgoten op de diagonalen), met een brede topgevel met
// roosvenster naar de straat (zuid) en hogere dwarsgevels met een grote vensterpartij naar west en oost; de dwarsgevels
// hebben hun eigen dakvoet, 1,5 m boven die van de zaal. Voor de zuidgevel een ingangsportaal: twee pijlers met een
// zadeldakje en getrapte kopgevel en daartussen een lessenaarsdak boven de rondboogingang. Tegen de noord- en oostzijde
// liggen de platte zalen van 'de Kandelaar'. Alles is BAG-pand 0015100000006101.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de voorgevel naar het oosten, 2,4 graden ten noorden van oost (BAG-gevels),
// +Y (v) naar het noorden; de voorgevel met het portaal staat op -Y. (u, v) = (0, 0) is RD 213053,3 / 583522,5, het
// midden van de zaal. z = 0 op NAP +1,25 m, het maaiveld rond de kerk (AHN dtm_05m 1,2 tot 1,4).
//
// Contouren uit de BAG; dakvlakken als planvergelijkingen uit de 3D BAG (LoD2.2), gecontroleerd tegen AHN dsm_05m;
// gevelindeling, roosvenster, vensters en het portaal geschat uit foto's op Wikimedia Commons en Reliwiki.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "pkn-lutjegast";
const B = -0.3;
const G = 1.25;
const A = (2.4 * Math.PI) / 180;
const axis = [+Math.cos(A).toFixed(6), +Math.sin(A).toFixed(6)];
const O = [213053.3, 583522.5];
// Vlak z = a u + b v + c met c in NAP omzetten naar modelhoogtes.
const P = (a, b, c) => [a, b, c - G];
const nap = (z) => +(z - G).toFixed(3);
const roofed = (poly, planes, z = 20) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, u1, v1, z1, z0 = B) => prism(rect(u0, v0, u1, v1), z0, z1);

// Zaal: muren u -7,77..7,38 en v -8,85..10,1 (BAG). Beide kappen hebben hun nok op NAP +12,5 en hellen 42,5 graden
// (3D BAG: 0,917 in u, 0,91 in v). Noord-zuidkap met nok op u -0,25; dakvoet op NAP +5,5 langs de zijgevels.
const W = -7.77, E = 7.38, S = -8.85, N = 10.1, U0 = -0.25, V0 = 0.5, RIDGE = 12.5, KU = 0.917, KV = 0.91;
const nave = roofed(rect(W, S, E, N), [P(KU, 0, RIDGE - KU * U0), P(-KU, 0, RIDGE + KU * U0)]);
// Dwarskap: nok oost-west op v 0,5, dakvoet NAP +7,0 op v -5,55 en 6,55; de dwarsgevels staan in het vlak van de
// zijgevels (BAG en luchtfoto), dus de kap loopt over de volle breedte en geeft in de zijgevels een hogere topgevel.
const TS = V0 - 6.05, TN = V0 + 6.05;
const transept = roofed(rect(W, TS, E, TN), [P(0, KV, RIDGE - KV * V0), P(0, -KV, RIDGE + KV * V0)]);

// Ingangsportaal: u -3,53..3,04, v -10,34..de voorgevel. Pijlers van 1,7 m breed met een zadeldakje (nok NAP +6,6,
// 50 graden) dwars op de gevel; daartussen een lessenaarsdak van 27 graden van NAP +4,54 aan de voorkant (3D BAG).
const PF = -10.34;
const pier = (u0, u1) => {
  const m = (u0 + u1) / 2;
  return roofed(rect(u0, PF, u1, S + 0.4), [P(1.2, 0, 6.6 - 1.2 * m), P(-1.2, 0, 6.6 + 1.2 * m)]);
};
const pierW = pier(-3.53, -1.85), pierE = pier(1.35, 3.04);
const leanTo = roofed(rect(-1.9, PF, 1.4, S + 0.4), [P(0, 0.516, 9.88)]);
// Getrapte kopgevel van elke pijler: een middentrede van 1,3 m breed tot NAP +6,3 en een top van 0,9 m tot NAP +6,9,
// 0,85 m diep aan de voorkant (de kleinere treden en de leien afdekking vallen onder 0,9 m).
const steps = (u0, u1) => {
  const m = (u0 + u1) / 2;
  return union([box(m - 0.65, PF - 0.05, m + 0.65, PF + 0.8, nap(6.3)), box(m - 0.45, PF - 0.05, m + 0.45, PF + 0.8, nap(6.9))]);
};

// De Kandelaar: platte zalen tegen noord en oost (BAG-contour); dak NAP +4,7 tot u 14,5, daarachter NAP +4,35, en een
// hoger blok tot NAP +5,4 (u 17,15..27,8, v 4,11..12,05).
const annexPoly = [[7.0, 2.07], [7.38, 2.07], [13.88, 3.71], [13.88, 5.6], [17.63, 5.6], [17.63, 4.11], [27.8, 4.12], [27.8, 11.54],
  [29.39, 11.55], [29.38, 16.0], [2.95, 15.98], [2.95, 14.15], [-7.28, 14.15], [-7.28, 9.5], [7.0, 9.5]];
const annexLow = prism(annexPoly, B, nap(4.35));
const annexHigh = union([
  prism(annexPoly, B, nap(4.7)).intersect(box(-7.5, 1.5, 14.5, 16.5, nap(4.7))),
  box(17.15, 4.11, 27.8, 12.05, nap(5.4)),
]);

let solid = union([nave, transept, pierW, pierE, leanTo, steps(-3.53, -1.85), steps(1.35, 3.04), annexLow, annexHigh]);

// Vensters en deuren als blinde nissen van 0,35 m met een spitse bovenkant van 45 graden (rondbogen) of een rechte
// bovenkant die 45 graden naar binnen loopt. face 'u-'/'u+'/'v-'/'v+' = buitenkant van een gevel op u = c of v = c;
// s = midden langs de gevel; z in m boven het maaiveld.
const niche = (face, c, s, w, z0, z1, depth = 0.35, top = "arch") => {
  const r = w / 2, o = 0.1, p = [];
  const prof = top === "arch" ? [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]] : [[-r, z0], [r, z0], [r, z1], [-r, z1]];
  const sg = face[1] === "-" ? 1 : -1, d0 = c - sg * o, d1 = c + sg * depth;
  for (const [a, b] of prof)
    for (const d of [d0, d1]) {
      const bz = top === "flat" && b === z1 && d === d1 ? z1 - depth - o : b;
      p.push(face[0] === "u" ? [d, s + a, bz] : [s + a, d, bz]);
    }
  return hull(p);
};
// Roosvenster: ronde nis met een spitse bovenkant van 45 graden (printbaar), 0,35 m diep in de voorgevel.
const rose = (u, z, r, depth = 0.35) => {
  const ring = circle([u, z], r, 24, -Math.PI / 2).filter(([, y]) => y <= z + r * Math.SQRT1_2 + 1e-6);
  ring.push([u, z + r * Math.SQRT2]);
  return hull(ring.flatMap(([x, y]) => [[x, S - 0.1, y], [x, S + depth, y]]));
};
const cuts = [];
// Voorgevel (zuid): roosvenster boven het portaal, aan weerszijden twee lage en één hoge vensterpaar.
cuts.push(rose(U0, 6.6, 1.45));
for (const u of [-6.6, -4.7, 4.2, 6.2]) cuts.push(niche("v-", S, u, 1.2, 1.7, 3.5));
for (const u of [-4.7, 4.2]) cuts.push(niche("v-", S, u, 1.2, 5.0, 6.1));
// Portaal: rondboogingang en een vensterpaar in elke pijler.
cuts.push(niche("v-", PF, U0, 2.0, 0, 3.0, 1.0));
for (const u of [-2.69, 2.2]) cuts.push(niche("v-", PF, u, 0.8, 1.8, 2.9));
// Dwarsgevels west en oost: grote rondboogpartij in de top (zeven lichten onder één boog), daaronder vensterparen;
// in de westgevel twee deuren. Zuidelijke travee van de zijgevels: één laag vensterpaar.
for (const [f, c] of [["u-", W], ["u+", E]]) {
  cuts.push(niche(f, c, V0, 2.6, 4.4, 8.6));
  cuts.push(niche(f, c, -3.2, 1.2, 1.7, 3.5), niche(f, c, -7.2, 1.2, 1.7, 3.5));
}
cuts.push(niche("u-", W, 4.2, 1.2, 1.7, 3.5));
for (const v of [-1.3, 2.3]) cuts.push(niche("u-", W, v, 1.0, 0, 2.3, 0.35, "flat"));
// Noordgevel boven de Kandelaar: een vensterpaar in de top (geschat).
cuts.push(niche("v+", N, U0, 1.4, 5.0, 7.0));
// De Kandelaar: glazen ingangspartij in het vooruitspringende deel en vensters in de zuidgevel (foto Commons).
cuts.push(niche("v-", 5.6, 15.75, 2.4, 0, 2.6, 0.35, "flat"));
for (const u of [19.5, 22.5, 25.5]) cuts.push(niche("v-", 4.11, u, 1.4, 0.9, 2.3, 0.35, "flat"));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const gs = [[-8.5, -7], [-8.5, 0], [-8.5, 7], [-5.5, -9.7], [5.5, -9.7], [U0, -11.2], [8.2, -7], [8.2, -2], [12, 2.0], [22, 3.3], [30.2, 6], [30.2, 10]];
await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "PKN Lutjegast",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.45,
    groundSamplePoints: gs,
    replacesBuildings: ["NL.IMBAG.Pand.0015100000006101"],
    description:
      "Torenloze kruiskerk uit 1922 (J. de Haan) met twee gekruiste zadeldaken, roosvenster in de topgevel naar de straat, ingangsportaal met getrapte pijlers en de platte zalen van de Kandelaar; oorsprong in het midden van de zaal, +X langs de voorgevel (oost), voorgevel naar -Y (zuid).",
    realWorld: { groundNapM: G, ridgeNapM: RIDGE, naveEavesNapM: 5.5, transeptEavesNapM: 7.0, roofPitchDeg: 42.5, hallSizeM: [15.15, 18.95], porchRidgeNapM: 6.6, annexRoofNapM: [4.35, 4.7, 5.4], builtYear: 1922, architect: "J. de Haan" },
    sources: [
      "https://reliwiki.nl/index.php/Lutjegast,_Abel_Tasmanweg_99_-_Gereformeerde_Kerk",
      "https://www.dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0063.php",
      "https://commons.wikimedia.org/wiki/File:Lutjegast_-_gereformeerde_kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Lytsegast_(Grinsl%C3%A2n),_grifformearde_tsjerke.jpg",
      "https://www.openstreetmap.org/way/278972342",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0015100000006101",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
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
