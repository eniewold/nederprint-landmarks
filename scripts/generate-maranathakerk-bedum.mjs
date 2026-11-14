// Maranathakerk (Bedum, Grotestraat 33): voormalige Gereformeerde Kerk (Oosterkerk), in 1878 in
// gebruik genomen, ontwerp H. Wind, in neostijl. Een breed schip onder een zadeldak van 37 graden
// met aan de noordkant een vierkante geveltoren met wimbergen, hoekpinakels en een slanke
// achtkante naaldspits. Halverwege het schip een dwarsschip met een lagere nok (kruiskerk): aan
// de oostkant een volwaardige dwarsvleugel met hoge rondboogvensters, aan de westkant een
// ondiepe dwarsarm. De gevelhoeken hebben hoekpilasters die boven de goot uitsteken. Latere
// uitbreidingen (1916, 1966, 2000): aan de zuidkant een ronde zaal met een metalen kegeldak, die
// via een dak met dezelfde helling tegen de zuidgevel van het schip aansluit, een plat aanbouw-
// complex aan de westkant en een lage tweelaagse aanbouw met lessenaarsdak voor de oostvleugel.
//
// Gebouwstelsel: +X (u) dwars op het schip naar het oosten, 9,5 graden ten noorden van oost
// (gemeten langs de gevels van de BAG-contour en de nokken in de 3D BAG), +Y (v) langs het schip
// naar het noorden, naar de toren. Het model wordt aan het eind verschoven zodat de oorsprong op
// de kruising van schip en dwarsschip ligt. z = 0 op het maaiveld NAP -0,22 m (laagste punt van
// de maaiveldpunten, het plein aan de zuidkant); alle hoogtes staan hieronder in NAP.
// Contour uit BAG-pand 0005100000005908, dakvlakken uit de 3D BAG (LoD2.2) en AHN dsm_05m;
// toren, pilasters, vensters en aanbouwen uit foto's (Reliwiki, gereformeerdekerken.info).
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "maranathakerk-bedum";
const B = -0.3;
const GROUND_NAP = -0.22;
const Z = (nap) => nap - GROUND_NAP;
// Kruising van schip en dwarsschip; het gebouwstelsel begint 1,3 m west en 5,05 m zuid daarvan.
const CROSS = [1.3, 5.05];
const AXIS_DEG = 9.5;
const ca = Math.cos((AXIS_DEG * Math.PI) / 180), sa = Math.sin((AXIS_DEG * Math.PI) / 180);
const FRAME0 = [236090, 591163];
const ORIGIN = [+(FRAME0[0] + CROSS[0] * ca - CROSS[1] * sa).toFixed(2), +(FRAME0[1] + CROSS[0] * sa + CROSS[1] * ca).toFixed(2)];
const X_AXIS = [+ca.toFixed(6), +sa.toFixed(6)];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 40) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Zadeldak over een rechthoek met de nok langs u (op v = vc) of langs v (op u = uc), met
// overstek `over` aan de gootkanten en een schuine kraag (55 graden) eronder.
const gableBody = ({ u0, u1, v0, v1, eave, ridge, along, over = 0.3 }) => {
  const parts = [];
  if (along === "v") {
    const uc = (u0 + u1) / 2, k = (ridge - eave) / ((u1 - u0) / 2);
    const planes = [[k, 0, ridge - k * uc], [-k, 0, ridge + k * uc]];
    const fascia = ridge - k * ((u1 - u0) / 2 + over) - 0.2;
    parts.push(prism(rect(u0, v0, u1, v1), B, eave));
    parts.push(roofed(rect(u0 - over, v0, u1 + over, v1), planes).trimByPlane([0, 0, 1], fascia));
    for (const [ua, ub] of [[u0, u0 - over], [u1, u1 + over]])
      parts.push(hull([[ua, v0, fascia - 1.4 * over], [ua, v1, fascia - 1.4 * over], [ub, v0, fascia + 0.01], [ub, v1, fascia + 0.01], [ua, v0, fascia + 0.01], [ua, v1, fascia + 0.01]]));
  } else {
    const vc = (v0 + v1) / 2, k = (ridge - eave) / ((v1 - v0) / 2);
    const planes = [[0, k, ridge - k * vc], [0, -k, ridge + k * vc]];
    const fascia = ridge - k * ((v1 - v0) / 2 + over) - 0.2;
    parts.push(prism(rect(u0, v0, u1, v1), B, eave));
    parts.push(roofed(rect(u0, v0 - over, u1, v1 + over), planes).trimByPlane([0, 0, 1], fascia));
    for (const [va, vb] of [[v0, v0 - over], [v1, v1 + over]])
      parts.push(hull([[u0, va, fascia - 1.4 * over], [u1, va, fascia - 1.4 * over], [u0, vb, fascia + 0.01], [u1, vb, fascia + 0.01], [u0, va, fascia + 0.01], [u1, va, fascia + 0.01]]));
  }
  return union(parts);
};

// ---------- schip: 13,8 x 26,2 m, goot NAP +10,9, nok NAP +16,15 (37 graden) ----------
const NAVE = { u0: -5.6, u1: 8.2, v0: -7.5, v1: 18.7, eave: Z(10.9), ridge: Z(16.15) };
const nave = gableBody({ ...NAVE, along: "v" });

// ---------- dwarsschip: nok NAP +13,75 op v = 5,05, goten NAP +10,95 ----------
// Oostvleugel 6,3 m uit het schip (v -0,6 tot 10,7), westarm 1,0 m (v 0,1 tot 9,9); beide met
// een topgevel. De daken lopen door tot ze het schipdak snijden.
const TR_RIDGE = Z(13.75), TR_EAVE = Z(10.95);
const eastWing = gableBody({ u0: 4.0, u1: 14.47, v0: -0.6, v1: 10.7, eave: TR_EAVE, ridge: TR_RIDGE, along: "u" });
const westArm = gableBody({ u0: -6.6, u1: -1.4, v0: 0.1, v1: 9.9, eave: TR_EAVE, ridge: TR_RIDGE, along: "u" });

// ---------- geveltoren: 4,37 x 4,52 m, romp tot NAP +17,8, spits tot NAP +33,0 ----------
const TW = { u0: -1.1, u1: 3.27, v0: 16.14, v1: 20.66 };
const TC = [(TW.u0 + TW.u1) / 2, (TW.v0 + TW.v1) / 2];
const T_TOP = Z(17.8), T_GABLE = Z(19.8), SPIRE_TIP = Z(33.0);
const tower = [];
tower.push(prism(rect(TW.u0, TW.v0, TW.u1, TW.v1), B, T_TOP));
// Kroonlijst: 0,25 m uitkraging op een kraag van 55 graden.
{
  const o = 0.25, inner = rect(TW.u0, TW.v0, TW.u1, TW.v1), outer = rect(TW.u0 - o, TW.v0 - o, TW.u1 + o, TW.v1 + o);
  tower.push(hull([...inner.map(([u, v]) => [u, v, T_TOP - 0.35 - 1.4 * o]), ...outer.map(([u, v]) => [u, v, T_TOP - 0.35]), ...outer.map(([u, v]) => [u, v, T_TOP])]));
}
// Vier wimbergen: twee zadeldakjes die elkaar kruisen.
tower.push(hull([[TW.u0, TW.v0, T_TOP], [TW.u1, TW.v0, T_TOP], [TW.u1, TW.v1, T_TOP], [TW.u0, TW.v1, T_TOP], [TW.u0, TC[1], T_GABLE], [TW.u1, TC[1], T_GABLE]]));
tower.push(hull([[TW.u0, TW.v0, T_TOP], [TW.u1, TW.v0, T_TOP], [TW.u1, TW.v1, T_TOP], [TW.u0, TW.v1, T_TOP], [TC[0], TW.v0, T_GABLE], [TC[0], TW.v1, T_GABLE]]));
// Achtkante naaldspits, vlakken evenwijdig aan de torenzijden.
tower.push(hull([...circle(TC, 1.75, 8, Math.PI / 8).map(([u, v]) => [u, v, T_TOP]), [TC[0], TC[1], SPIRE_TIP]]));
// Hoekpinakels: blokje van 0,9 m met een piramide tot NAP +19,7.
for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
  const cu = su < 0 ? TW.u0 + 0.45 : TW.u1 - 0.45, cv = sv < 0 ? TW.v0 + 0.45 : TW.v1 - 0.45;
  tower.push(prism(rect(cu - 0.45, cv - 0.45, cu + 0.45, cv + 0.45), T_TOP - 0.5, T_TOP + 0.5));
  tower.push(hull([[cu - 0.45, cv - 0.45, T_TOP + 0.5], [cu + 0.45, cv - 0.45, T_TOP + 0.5], [cu + 0.45, cv + 0.45, T_TOP + 0.5], [cu - 0.45, cv + 0.45, T_TOP + 0.5], [cu, cv, Z(19.9)]]));
}
// Hoekberen aan de voorkant van de toren (BAG), boven met een afzaat van 45 graden.
for (const [a, b] of [[-1.54, -0.44], [2.56, 3.78]]) {
  const zt = Z(15.2);
  tower.push(prism(rect(a, 19.96, b, 21.1), B, zt));
  tower.push(hull([[a, 19.96, zt], [b, 19.96, zt], [a, 21.1, zt], [b, 21.1, zt], [a, 19.96, zt + 1.14], [b, 19.96, zt + 1.14], [a, 20.66, zt + 0.44], [b, 20.66, zt + 0.44]]));
}

// ---------- hoekpilasters die boven de goot uitsteken, met een piramidekapje ----------
const pilaster = (u0, v0, u1, v1, top) =>
  union([
    prism(rect(u0, v0, u1, v1), B, top),
    hull([[u0, v0, top], [u1, v0, top], [u1, v1, top], [u0, v1, top], [(u0 + u1) / 2, (v0 + v1) / 2, top + 0.6]]),
  ]);
const PIL_TOP = Z(12.0);
const pilasters = [
  pilaster(-6.18, 17.75, -4.87, 19.03, PIL_TOP), // schip noordwest (voorgevel)
  pilaster(7.24, 18.38, 8.67, 19.19, PIL_TOP), // schip noordoost (voorgevel)
  pilaster(8.0, -7.75, 8.9, -6.8, PIL_TOP), // schip zuidoost
  pilaster(-6.3, -7.75, -5.4, -6.8, PIL_TOP), // schip zuidwest, boven de westaanbouw
  pilaster(14.3, -0.95, 15.0, 0.34, PIL_TOP), // oostvleugel zuidoost
  pilaster(13.9, 10.2, 14.85, 11.15, PIL_TOP), // oostvleugel noordoost
];
// Steunbeer tegen de westgevel van het schip (BAG), afzaat van 45 graden.
pilasters.push(prism(rect(-6.05, 12.62, -5.4, 13.89), B, Z(8.5)));
pilasters.push(hull([[-6.05, 12.62, Z(8.5)], [-6.05, 13.89, Z(8.5)], [-5.4, 12.62, Z(8.5)], [-5.4, 13.89, Z(8.5)], [-5.4, 12.62, Z(9.2)], [-5.4, 13.89, Z(9.2)]]));
// Twee schoorstenen op de nok (AHN-pieken, 0,9 m).
const chimneys = [prism(rect(0.95, 4.3, 1.85, 5.2), Z(14.5), Z(17.0)), prism(rect(1.95, -1.45, 2.85, -0.55), Z(14.5), Z(16.7))];

// ---------- ronde zaal (2000) met kegeldak, en het aansluitende dak naar het schip ----------
// BAG: cirkel met middelpunt (1,70, -11,89) en straal 6,53 m. AHN: kegeltop NAP +12,45, helling
// 0,80 (39 graden), goot met metalen boeiboord op circa NAP +7,0.
const RC = [1.7, -11.89], R = 6.53, RIM = 6.78;
const W_TOP = Z(6.5), RIM_TOP = Z(7.0), APEX = Z(12.45), CK = (APEX - RIM_TOP) / RIM;
const ring = (r, z) => circle(RC, r, 48).map(([u, v]) => [u, v, z]);
const roundHall = union([
  prism(circle(RC, R, 48), B, W_TOP),
  hull([...ring(R, W_TOP - 0.35), ...ring(RIM, W_TOP), ...ring(R, W_TOP)]),
  prism(circle(RC, RIM, 48), W_TOP, RIM_TOP),
  hull([...ring(RIM, RIM_TOP), [RC[0], RC[1], APEX]]),
]);
// Tussen de kegel en de zuidgevel van het schip: twee dakvlakken met de kegelhelling.
const link = roofed(rect(-4.6, RC[1], 8.2, NAVE.v0 + 0.1), [
  [CK, 0, APEX - CK * RC[0]],
  [-CK, 0, APEX + CK * RC[0]],
]);

// ---------- aanbouwen ----------
// Westaanbouw met platte daken (NAP +3,8 en +3,3), contour uit BAG en 3D BAG; de oostrand loopt
// door tot de westgevel van het schip.
const westAnnex = prism([[-5.5, -7.3], [-5.5, 3.0], [-13.9, 2.9], [-13.4, -11.0], [-13.1, -11.0], [-13.0, -18.8], [-12.7, -18.8], [-12.7, -18.0], [-8.1, -16.1], [-8.2, -13.0], [-4.4, -12.6], [-4.4, -10.6], [-4.0, -7.3]], B, Z(3.8));
const westAnnexLow = prism(rect(-16.3, -11.0, -13.5, 2.9), B, Z(3.3));
// Lage aanbouw voor de oostvleugel: lessenaarsdak van NAP +9,0 naar +7,4 (29 graden), met
// schilden aan beide kopse kanten.
const LK = 0.55;
const eastLow = roofed(rect(8.1, -3.5, 14.6, -0.5), [
  [0, LK, Z(9.0) + LK * 0.6],
  [-LK, 0, Z(7.4) + LK * 14.6],
  [LK, 0, Z(7.4) - LK * 8.2],
]);

let solid = union([nave, eastWing, westArm, ...tower, ...pilasters, ...chimneys, roundHall, link, westAnnex, westAnnexLow, eastLow]);

// ---------- vensters, deuren en wijzerplaat als blinde nissen ----------
// Spitse bovenkant (51 graden) voor rondboogvensters; `flat` geeft een plafond van 52 graden
// naar achteren voor rechte vensters en puien. Lokale +y is naar buiten.
const ang = ([ox, oy]) => (Math.atan2(-ox, oy) * 180) / Math.PI;
const niche = ([x, y], out, w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.25 * r], [0, z1], [-r, z1 - 1.25 * r]]) for (const d of [-depth, 0.1]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, ang(out)]).translate([x, y, 0]);
};
const flatNiche = ([x, y], out, w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const d of [-depth, 0.1]) for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.3 * (0.1 - d)], [-r, z1 - 1.3 * (0.1 - d)]]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, ang(out)]).translate([x, y, 0]);
};
const diamond = ([x, y], out, d, zc, depth = 0.3) => {
  const r = d / 2, pts = [];
  for (const [a, z] of [[-r, zc], [r, zc], [0, zc - 1.3 * r], [0, zc + 1.3 * r]]) for (const e of [-depth, 0.1]) pts.push([a, e, z]);
  return hull(pts).rotate([0, 0, ang(out)]).translate([x, y, 0]);
};
const cuts = [];
// Schip: hoge rondboogvensters in de zijgevels noordelijk van het dwarsschip en in de voorgevel.
for (const v of [11.3, 15.8]) cuts.push(niche([NAVE.u0, v], [-1, 0], 1.3, 2.5, 9.4));
for (const v of [12.3, 16.0]) cuts.push(niche([NAVE.u1, v], [1, 0], 1.3, 2.5, 9.4));
for (const u of [-3.0, 5.6]) cuts.push(niche([u, NAVE.v1], [0, 1], 1.4, 2.0, 9.6));
// Toren: deur, venster, wijzerplaat (ruit) en galmgaten.
cuts.push(niche([TC[0], TW.v1], [0, 1], 1.6, 0, 3.8, 0.4));
cuts.push(niche([TC[0], TW.v1], [0, 1], 1.2, 5.0, 8.8));
cuts.push(diamond([TC[0], TW.v1], [0, 1], 1.6, 11.0));
cuts.push(niche([TC[0], TW.v1], [0, 1], 1.0, 13.4, 16.6));
for (const [u, o] of [[TW.u0, -1], [TW.u1, 1]]) cuts.push(niche([u, TC[1]], [o, 0], 1.0, Z(15.2), Z(17.3)));
// Oostvleugel: twee rijen vensters in de kopgevel (onder en boven de galerij).
for (const v of [1.9, 5.05, 8.2]) {
  cuts.push(niche([14.47, v], [1, 0], 1.2, 1.0, 4.4));
  cuts.push(niche([14.47, v], [1, 0], 1.4, 5.4, 9.9));
}
// Westarm: twee vensters boven de westaanbouw.
for (const v of [5.0, 8.0]) cuts.push(niche([-6.6, v], [-1, 0], 1.3, 4.6, 9.9));
// Ronde zaal: zes hoge vensters rondom de zuidkant.
for (const deg of [-165, -135, -105, -75, -45, -15]) {
  const t = (deg * Math.PI) / 180, o = [Math.cos(t), Math.sin(t)];
  cuts.push(niche([RC[0] + R * o[0], RC[1] + R * o[1]], o, 1.3, 0.6, 6.0, 0.3));
}
// Glazen strook met ingang tussen ronde zaal en schip (oostkant).
cuts.push(niche([8.2, -9.6], [1, 0], 2.6, 0.3, 6.6, 0.3));
// Lage oostaanbouw: glazen pui op de begane grond en drie vensters erboven.
cuts.push(flatNiche([11.5, -3.5], [0, -1], 5.0, 0.4, 3.0, 0.3));
for (const u of [9.6, 11.5, 13.4]) cuts.push(flatNiche([u, -3.5], [0, -1], 1.0, 4.0, 5.6, 0.3));
solid = solid.subtract(union(cuts));

// Naar het modelstelsel: oorsprong op de kruising.
solid = solid.translate([-CROSS[0], -CROSS[1], 0]);
if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const pieces = solid.decompose();
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,5-1 m buiten de gevels (in het modelstelsel): voorgevel, beide langszijden,
// en het plein voor de ronde zaal (laagste punt, NAP -0,22). Het maaiveld loopt naar de voorgevel
// 0,85 m op; daarom zakt het model maar 0,2 m (groundOffsetMetres) onder het laagste punt.
const groundSamplePoints = [
  [-3.5, 22.0], [5.5, 22.0], // voor de voorgevel
  [-6.9, 11.5], [-7.3, 6.5], [-17.0, 1.0], [-17.0, -5.0], // westkant
  [15.4, 8.0], [15.4, 2.0], // oostkant
  [5.5, -19.0], [1.9, -19.2], [-2.5, -19.0], // zuidkant, voor de ronde zaal
].map(([u, v]) => [+(u - CROSS[0]).toFixed(2), +(v - CROSS[1]).toFixed(2)]);

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Maranathakerk Bedum",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.2,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0005100000005908"],
    description:
      "Kruiskerk uit 1878 (H. Wind) met geveltoren en achtkante naaldspits aan de noordkant, ronde zaal met kegeldak aan de zuidkant en latere aanbouwen; oorsprong op de kruising van schip en dwarsschip, +X dwars op het schip naar het oosten (9,5 graden ten noorden van oost).",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveEaveNapM: 10.9,
      naveRidgeNapM: 16.15,
      transeptRidgeNapM: 13.75,
      towerCorniceNapM: 17.8,
      spireTipNapM: 33.0,
      roundHallApexNapM: 12.45,
      roundHallRadiusM: R,
      naveWidthM: +(NAVE.u1 - NAVE.u0).toFixed(2),
      naveLengthM: +(NAVE.v1 - NAVE.v0).toFixed(2),
      roofPitchDeg: 37,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000005908",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://reliwiki.nl/index.php/Bedum,_Grotestraat_33_-_Maranathakerk",
      "https://gereformeerdekerken.info/2025/09/02/verbouwplannen-voor-maranathakerk-bedum/",
      "https://www.openstreetmap.org/way/270480254",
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
