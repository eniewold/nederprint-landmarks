// Genereert een vereenvoudigd, gesloten 3D-model van Gateway B, C en D op het
// Media Park in Hilversum (Koos Postemalaan 2, 4 en 6), waarin MBO College
// Hilversum zit: twee kantoortorens van vijf lagen (Gateway C in het westen,
// Gateway B in het oosten) met daartussen de hal (Gateway D) met twee hoge
// dakstroken en drie ruimtelijke vakwerken op de lage daken. Alle maten zijn
// meters op ware grootte.
//
//   node scripts/generate-mbo-college-media-park-hilversum.mjs            # 1:1000 (standaard)
//   node scripts/generate-mbo-college-media-park-hilversum.mjs --scale 2000
//
// Gebouwstelsel = modelstelsel (u, v): oorsprong op RD (140150, 472597), midden
// in de hal, u langs de lange noord- en zuidgevel naar het oosten, naar
// Gateway A (15,40 graden in RD, lengtegewogen over alle BAG-randen van meer
// dan 8 m), v haaks daarop naar het noorden, naar de Koos Postemalaan. Hoogtes
// in NAP; z = 0 op het maaiveld (+8,15).
//
// Bronnen: BAG-pand 0402100001618019 en de BGT (voetafdruk), AHN DSM/DTM 0,5 m
// (PDOK WCS) in het gebouwstelsel uitgelezen voor alle dakniveaus, opbouwen,
// dakstroken en de vakwerken, de 3D BAG (LoD2.2 op AHN5 2023, TU Delft/3D
// geoinformatie, CC BY 4.0) als controle van dezelfde niveaus en voor de inham
// in de zuidgevel, en de PDOK-luchtfoto's van 2016 tot en met 2026 voor de
// vakwerken (knopen om de 4,9 m), de dakunit van na de AHN-opname en de vorm
// van de opbouwen. De gevelindeling van toren C (west- en zuidgevel) is
// afgelezen van twee foto's uit 2009 op tgooi.info (alleen als referentie); de
// andere gevels hebben hetzelfde systeem gekregen en zijn dus geschat.
import { Manifold, box, union, writeLandmark, downFaces } from "./efteling-kit.mjs";

const slug = "mbo-college-media-park-hilversum";
const ORIGIN = [140150, 472597]; // midden in de hal (RD)
const AXIS_DEG = 15.4;
const X_AXIS = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)].map((c) => +c.toFixed(5));

// ---------- hoogtes (NAP) en hulpfuncties ----------
const GROUND_NAP = 8.15; // AHN-DTM 8,1 tot 8,3 langs de zuid- en westkant; het laagste maaiveldpunt in het PDOK-terrein komt hiermee overeen
// Onderkant onder de twee verdiepte tuinen: ten westen van toren C (AHN-DTM tot
// +2,8 langs de gevel) en ten zuiden van toren B (+3,9 tot +5). De gevels lopen
// daar in het echt ook door tot het souterrain.
const BASE_NAP = 2.4;
const Z = (nap) => nap - GROUND_NAP;
const BASE = Z(BASE_NAP);
const blk = (u0, v0, u1, v1, nap0, nap1) => box(u0, v0, Z(nap0), u1, v1, Z(nap1));
// Dakopbouw: blok van 0,5 m onder het dak tot zijn bovenkant.
const onRoof = ({ u, v, top }, roof) => blk(u[0], v[0], u[1], v[1], roof - 0.5, top);

// Gevels: vijf lagen van 3,9 m (+8,33 tot het dak op +27,83), met losse
// vensters als blinde nissen van NICHE diep. Travee 4,045 m: de lange gevels
// (40,45 m) hebben tien traveeën.
const FLOOR0 = 8.33;
const STOREY = 3.9;
const floor = (k) => FLOOR0 + k * STOREY;
const NICHE = 0.35;
const BAY = 4.045;
const WINDOW = { width: 2.4, sill: 1.0, head: 2.8 };
const ALL = [0, 1, 2, 3, 4];
const ABOVE_HALL = [2, 3, 4]; // lagen boven de daken van de hal
const span = (pos, out) => [Math.min(pos - out * NICHE, pos + out), Math.max(pos - out * NICHE, pos + out)];
// Nis in een gevel langs u (op v = pos) of langs v (op u = pos); `out` is de buitenrichting (+1 of -1).
const nicheU = (pos, out, u0, u1, nap0, nap1) => blk(u0, span(pos, out)[0], u1, span(pos, out)[1], nap0, nap1);
const nicheV = (pos, out, v0, v1, nap0, nap1) => blk(span(pos, out)[0], v0, span(pos, out)[1], v1, nap0, nap1);
// Vensterkolommen: het gevelstuk a0..a1 in gelijke traveeën van ongeveer BAY, een venster midden in elke travee.
const columns = (a0, a1) => {
  const n = Math.max(1, Math.round((a1 - a0) / BAY));
  const pitch = (a1 - a0) / n;
  return Array.from({ length: n }, (_, i) => [a0 + (i + 0.5) * pitch - WINDOW.width / 2, a0 + (i + 0.5) * pitch + WINDOW.width / 2]);
};
const windows = (niche, pos, out, a0, a1, floors) =>
  floors.flatMap((k) => columns(a0, a1).map(([c0, c1]) => niche(pos, out, c0, c1, floor(k) + WINDOW.sill, floor(k) + WINDOW.head)));
const ribbon = (niche, pos, out, a0, a1, k) => niche(pos, out, a0, a1, floor(k) + WINDOW.sill, floor(k) + WINDOW.head);

// ---------- toren C (Gateway C, Koos Postemalaan 2) ----------
const C = { u: [-46.1, -23.4], v: [-20.2, 20.25], roof: 27.83 }; // BAG; AHN-dakranden op -46,1 en -23,4
// Verhoogd dak boven de zuidelijke helft (AHN 29,7 tot 29,8; 3D BAG 29,77), 2,3 m
// terug van de west- en 2,0 m van de zuidgevel, met een glazen lichtstrook eronder.
const C_RAISED = { u: [-43.8, -25.7], v: [-18.2, -1.3], top: 29.77, band: [28.45, 29.35] };
const C_PENT = { u: [-38.75, -30.85], v: [-13.1, 13.3], top: 32.32 }; // installatie-opbouw (AHN 32,2 tot 32,4)
// Laag blok met twee afvoerkappen aan de noordrand van het dak (AHN 28,5 tot 28,7; 3D BAG 28,55).
const C_COWLS = { u: [-36.8, -33.1], v: [17.1, 20.0], top: 28.55 };
const C_UNITS = [
  { u: [-38.4, -36.6], v: [10.6, 12.6], top: 33.45 },
  { u: [-33.6, -31.8], v: [-12.2, -9.1], top: 33.6 },
];
// Inham midden in de zuidgevel, open tot de dakrand, met drie balkons (3D BAG: bovenste balkon op +24,0).
const C_RECESS = { u: [-38.3, -31.5], depth: 2.2, balconies: [2, 3, 4], slab: 0.9 };
const C_ANNEX = { u: [-48.85, -46.0], v: [12.92, 15.17], top: 11.3 }; // aanbouwtje aan de westgevel (BAG; AHN 11,3)
// Glazen hoek aan de noordkant van de westgevel (foto); de terugkeer op de noordgevel is geschat.
const C_GLASS = { v: 13.6, u: -41.9, nap: [9.1, 26.9] };
const C_RIBBON = 2; // doorlopende vensterband op de derde laag van de westgevel en het westelijke deel van de zuidgevel

const towerC = (() => {
  const south = C.v[0];
  const recess = blk(C_RECESS.u[0], south - 1, C_RECESS.u[1], south + C_RECESS.depth, BASE_NAP - 1, 60);
  const punched = ALL.filter((k) => k !== C_RIBBON);
  const niches = [
    // westgevel: acht vensters per laag ten zuiden van de glazen hoek, met de band op de derde laag
    ...windows(nicheV, C.u[0], -1, C.v[0], C.v[0] + 8 * BAY, punched),
    ribbon(nicheV, C.u[0], -1, C.v[0] + 0.8, C.v[0] + 8 * BAY - 0.8, C_RIBBON),
    nicheV(C.u[0], -1, C_GLASS.v, C.v[1] + 1, ...C_GLASS.nap),
    nicheU(C.v[1], +1, C.u[0] - 1, C_GLASS.u, ...C_GLASS.nap),
    // noordgevel ten oosten van de glazen hoek
    ...windows(nicheU, C.v[1], +1, C_GLASS.u + 0.4, C.u[1], ALL),
    // zuidgevel aan weerszijden van de inham
    ...windows(nicheU, south, -1, C.u[0], C_RECESS.u[0], punched),
    ribbon(nicheU, south, -1, C.u[0] + 0.8, C_RECESS.u[0] - 0.8, C_RIBBON),
    ...windows(nicheU, south, -1, C_RECESS.u[1], C.u[1], ALL),
    // oostgevel boven de hal
    ...windows(nicheV, C.u[1], +1, C.v[0], C.v[1], ABOVE_HALL),
  ];
  const raised = blk(C_RAISED.u[0], C_RAISED.v[0], C_RAISED.u[1], C_RAISED.v[1], C.roof - 0.5, C_RAISED.top).subtract(
    union([
      nicheV(C_RAISED.u[0], -1, C_RAISED.v[0] + 1, C_RAISED.v[1] - 1, ...C_RAISED.band),
      nicheV(C_RAISED.u[1], +1, C_RAISED.v[0] + 1, C_RAISED.v[1] - 1, ...C_RAISED.band),
      nicheU(C_RAISED.v[0], -1, C_RAISED.u[0] + 1, C_RAISED.u[1] - 1, ...C_RAISED.band),
    ]),
  );
  return [
    blk(C.u[0], C.v[0], C.u[1], C.v[1], BASE_NAP, C.roof).subtract(union([recess, ...niches])),
    // balkons in de inham: platen van wand tot wand
    ...C_RECESS.balconies.map((k) => blk(C_RECESS.u[0] - 0.1, south, C_RECESS.u[1] + 0.1, south + C_RECESS.depth + 0.1, floor(k) - C_RECESS.slab, floor(k))),
    raised,
    onRoof(C_PENT, C.roof),
    ...C_UNITS.map((unit) => onRoof(unit, C_PENT.top)),
    onRoof(C_COWLS, C.roof),
    blk(C_ANNEX.u[0], C_ANNEX.v[0], C_ANNEX.u[1], C_ANNEX.v[1], BASE_NAP, C_ANNEX.top),
  ];
})();

// ---------- toren B (Gateway B, Koos Postemalaan 6) ----------
const B = { u: [22.2, 37.9], v: [-20.16, 20.29], roof: 27.83 }; // BAG 22,3 en 37,65 tot 37,93; AHN-dakranden op 22,1 en 37,9
const B_PENT = { u: [26.8, 33.1], v: [-16.5, 13.4], top: 32.3 }; // AHN 32,2 tot 32,4
// Rij droge koelers op een stalen onderstel boven op de opbouw (AHN 35,2 tot
// 35,3), in drie groepen. De spleet bij v = -7,2 is in het AHN 0,9 m, die bij
// v = 2,0 smaller (0,2 tot 0,5 m; hier ook 0,9 m).
const B_COOLERS = { u: [28.7, 31.0], top: 35.28, v: [[-16.2, -7.6], [-6.7, 1.55], [2.45, 9.75]] };
const B_UNIT = { u: [29.75, 31.75], v: [9.65, 12.4], top: 33.7 };
const B_COWLS = { u: [34.7, 37.6], v: [16.6, 20.0], top: 28.6 }; // laag blok aan de noordoosthoek van het dak (3D BAG 28,60)
const B_PORCH = { u: [30.15, 32.55], v: [20.19, 21.62], top: 11.34 }; // portaal aan de noordgevel (BAG; 3D BAG 11,34)

const towerB = [
  blk(B.u[0], B.v[0], B.u[1], B.v[1], BASE_NAP, B.roof).subtract(
    union([
      ...windows(nicheV, B.u[0], -1, B.v[0], B.v[1], ABOVE_HALL),
      ...windows(nicheV, B.u[1], +1, B.v[0], B.v[1], ALL),
      ...windows(nicheU, B.v[0], -1, B.u[0], B.u[1], ALL),
      ...windows(nicheU, B.v[1], +1, B.u[0], B.u[1], ALL),
    ]),
  ),
  onRoof(B_PENT, B.roof),
  ...B_COOLERS.v.map((v) => onRoof({ u: B_COOLERS.u, v, top: B_COOLERS.top }, B_PENT.top)),
  onRoof(B_UNIT, B_PENT.top),
  onRoof(B_COWLS, B.roof),
  blk(B_PORCH.u[0], B_PORCH.v[0], B_PORCH.u[1], B_PORCH.v[1], BASE_NAP, B_PORCH.top),
];

// ---------- hal (Gateway D, Koos Postemalaan 4) ----------
const HALL = { u: [C.u[1] - 0.1, B.u[0] + 0.1], v: [-20.2, 20.25] };
// Twee hoge dakstroken (AHN 16,08 tot 16,14; 3D BAG 16,14). De flanken hellen:
// het AHN-profiel dwars op de stroken (mediaan per halve meter over 34 m)
// daalt vanaf de dakrand 1,5 m per meter over 1,0 m (56 graden), tot +14,62;
// op de luchtfoto zijn die flanken als geribde banden van circa 0,9 m te zien.
// Aan beide gevels eindigen de stroken op een iets lagere kop (+15,85).
const STRIP = { tops: [[-13.7, -5.7], [0.75, 8.75]], flank: 1.0, drop: 1.5, top: 16.12, head: 15.85, v: [-19.2, 19.4] };
const stripOuter = ([u0, u1]) => [u0 - STRIP.flank, u1 + STRIP.flank];
// Lage daken (AHN 13,73 tot 13,95): west, midden en oost.
const LOW = [
  { u: [HALL.u[0], stripOuter(STRIP.tops[0])[0]], top: 13.8 },
  { u: [stripOuter(STRIP.tops[0])[1], stripOuter(STRIP.tops[1])[0]], top: 13.92 },
  { u: [stripOuter(STRIP.tops[1])[1], HALL.u[1]], top: 13.8 },
];
// Drie ruimtelijke vakwerken op de lage daken, van gevel tot gevel: een
// bovenrand (AHN-max 16,7 tot 16,9) met op elke knoop vier schoren naar het
// dak, 2,3 m aan weerszijden, tot tegen de voet van de strookflanken. Knopen
// om de 4,9 m (luchtfoto 2022 op 40 px/m: voeten op v = 0,4 + 4,9 k). De
// buizen zijn in het echt circa 0,3 m dik; hier 1,0 m (bovenrand) en 0,9 m
// (schoren), zodat ze op 1:1000 printbaar blijven.
const TRUSS = { centres: [-16.9, -2.45, 12.0], roofs: [13.8, 13.92, 13.8], half: 2.3, top: 16.8, pitch: 4.9, foot0: 0.4, feet: [-4, 4], chord: 1.0, strut: 0.9 };
const ENTRANCE = { u: [-5.72, 4.51], v: [-25.75, -20.1], top: 12.93, door: { u: [-4.3, 3.1], nap: [8.9, 11.9] } }; // entreeblok (BAG; AHN 12,9 tot 13,0)
// Luifel voor de entree: AHN 10,5 tot 11,2 over 1,2 m; de dikte is geschat.
const CANOPY = { u: [-6.5, 5.5], v: [-27.0, -25.65], top: 11.1, thick: 0.9 };
// Dakunit op het oostelijke lage dak: staat op de luchtfoto's van 2024, 2025 en 2026, niet in het AHN. Hoogte geschat uit de schaduw.
const NEW_UNIT = { u: [16.3, 18.0], v: [-2.4, 1.6], top: 15.3 };
// Vensterband in de halgevels (geschat), met penanten op de lijnen van de vakwerken.
const HALL_BAND = { nap: [9.7, 11.9], u: [[-22.4, -17.8], [-16.0, -3.3], [-1.5, 11.1], [12.9, 21.2]] };

// Schoor: omhulsel van twee kubussen met ribbe `s` rond de eindpunten.
const cubePoints = ([x, y, z], s) => [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [-1, 1].map((c) => [x + (a * s) / 2, y + (b * s) / 2, z + (c * s) / 2])));
const strut = (p, q, s) => Manifold.hull([...cubePoints(p, s), ...cubePoints(q, s)]);
const footV = (k) => TRUSS.foot0 + k * TRUSS.pitch;
const trusses = TRUSS.centres.flatMap((c, i) => {
  const chordZ = Z(TRUSS.top) - TRUSS.chord / 2;
  const footZ = Z(TRUSS.roofs[i]);
  // bovenrand van de eerste tot de laatste voet (op de luchtfoto loopt de buis door tot boven de gevels)
  const parts = [box(c - TRUSS.chord / 2, footV(TRUSS.feet[0]) - TRUSS.strut / 2, Z(TRUSS.top) - TRUSS.chord, c + TRUSS.chord / 2, footV(TRUSS.feet[1]) + TRUSS.strut / 2, Z(TRUSS.top))];
  for (let k = TRUSS.feet[0]; k < TRUSS.feet[1]; k++) {
    const node = footV(k + 0.5);
    for (const side of [-1, 1]) for (const end of [-0.5, 0.5]) parts.push(strut([c, node, chordZ], [c + side * TRUSS.half, node + end * TRUSS.pitch, footZ], TRUSS.strut));
  }
  return parts;
});

// Dak van een strook tussen v0 en v1: trapezium met hellende flanken, afgeknot op `top`.
const stripRoof = ([u0, u1], v0, v1, top) => {
  const [o0, o1] = stripOuter([u0, u1]);
  const eave = STRIP.top - STRIP.drop;
  const d = ((STRIP.top - top) / STRIP.drop) * STRIP.flank;
  const section = [[o0, eave - 0.6], [o0, eave], [u0 - d, top], [u1 + d, top], [o1, eave], [o1, eave - 0.6]];
  return Manifold.hull(section.flatMap(([u, nap]) => [[u, v0, Z(nap)], [u, v1, Z(nap)]]));
};
const hallBands = union(
  HALL_BAND.u.flatMap(([u0, u1]) => [nicheU(HALL.v[0], -1, u0, u1, ...HALL_BAND.nap), nicheU(HALL.v[1], +1, u0, u1, ...HALL_BAND.nap)]),
);
const hall = [
  union([
    ...LOW.map(({ u, top }) => blk(u[0], HALL.v[0], u[1], HALL.v[1], BASE_NAP, top)),
    ...STRIP.tops.map((top) => blk(stripOuter(top)[0], HALL.v[0], stripOuter(top)[1], HALL.v[1], BASE_NAP, STRIP.top - STRIP.drop)),
  ]).subtract(hallBands),
  ...STRIP.tops.flatMap((top) => [stripRoof(top, STRIP.v[0], STRIP.v[1], STRIP.top), stripRoof(top, HALL.v[0], HALL.v[1], STRIP.head)]),
  ...trusses,
  blk(ENTRANCE.u[0], ENTRANCE.v[0], ENTRANCE.u[1], ENTRANCE.v[1], BASE_NAP, ENTRANCE.top).subtract(nicheU(ENTRANCE.v[0], -1, ...ENTRANCE.door.u, ...ENTRANCE.door.nap)),
  blk(CANOPY.u[0], CANOPY.v[0], CANOPY.u[1], CANOPY.v[1], CANOPY.top - CANOPY.thick, CANOPY.top),
  onRoof(NEW_UNIT, LOW[2].top),
];

// ---------- samenvoegen ----------
let model = union([...towerC, ...towerB, ...hall]);
if (model.status() !== "NoError") throw Error(`Model kapot: ${model.status()}`);
const pieces = model.decompose();
if (pieces.length !== 1) throw Error(`Model niet verbonden: ${pieces.map((p) => p.volume().toFixed(1))}`);
model = model.asOriginal();
console.log("ondervlakken > 15 m2:", JSON.stringify(downFaces(model, BASE).filter((g) => g.area > 15)));
console.log({ origin: ORIGIN, xAxis: X_AXIS });

await writeLandmark({
  slug,
  base: BASE,
  nodes: [["building:Gateway B, C en D met de hal, de vakwerken en de dakopbouwen", model]],
  catalog: {
    name: "MBO College Hilversum (Gateway B, C en D)",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    // Maaiveld langs de west- en zuidkant, buiten de verdiepte tuinen: AHN-DTM
    // 8,14 tot 8,30, PDOK-terrein 51,29 tot 51,44 m ellipsoïdisch (2026-12-07;
    // NAP + 43,14). De weg ten zuidwesten ligt in het PDOK-terrein tot 0,3 m
    // lager (50,97) en is daarom geen maaiveldpunt.
    groundSamplePoints: [[-50, -12], [-50, -16], [12, -27.5], [20, -27.5], [41, -21.5]],
    groundHeight: 51.3,
    replacesBuildings: ["NL.IMBAG.Pand.0402100001618019"],
    description:
      "Oorsprong midden in de hal op het maaiveld (NAP +8,15 m), +X op 15,40 graden in RD langs de lange gevels naar Gateway A, +Y naar de Koos Postemalaan; twee kantoortorens van vijf lagen (dak +27,83): Gateway C in het westen (22,6 x 40,45 m) met een verhoogd dak boven de zuidelijke helft (+29,77), een installatie-opbouw (+32,32), een inham met balkons in de zuidgevel en een glazen noordwesthoek, en Gateway B in het oosten (15,6 x 40,45 m) met een opbouw (+32,3) en een rij koelers erop (+35,28); daartussen de hal Gateway D met lage daken (+13,8), twee hoge dakstroken (+16,12), drie ruimtelijke vakwerken van gevel tot gevel (+16,8) en het entreeblok aan de zuidkant (+12,93). Voetafdruk uit de BAG, alle hoogtes uit het AHN (gecontroleerd met de 3D BAG); vloerniveaus, vensters en de dikte van de vakwerkstaven zijn geschat.",
    realWorld: {
      groundNapM: GROUND_NAP,
      baseNapM: BASE_NAP,
      axisDegrees: AXIS_DEG,
      towerRoofNapM: C.roof,
      towerCSizeM: [+(C.u[1] - C.u[0]).toFixed(2), +(C.v[1] - C.v[0]).toFixed(2)],
      towerBSizeM: [+(B.u[1] - B.u[0]).toFixed(2), +(B.v[1] - B.v[0]).toFixed(2)],
      towerCRaisedRoofNapM: C_RAISED.top,
      roofStructuresNapM: [C_PENT.top, B_PENT.top],
      highestPointNapM: B_COOLERS.top,
      hallLowRoofNapM: LOW.map((roof) => roof.top),
      hallHighRoofNapM: STRIP.top,
      hallHighRoofFlankDegrees: +((Math.atan(STRIP.drop / STRIP.flank) * 180) / Math.PI).toFixed(1),
      trussTopNapM: TRUSS.top,
      trussNodePitchM: TRUSS.pitch,
      entranceNapM: ENTRANCE.top,
      storeyM: STOREY,
      sizeM: [+(B.u[1] - C_ANNEX.u[0]).toFixed(2), +(B_PORCH.v[1] - CANOPY.v[0]).toFixed(2)],
      estimates: [
        "vloerniveaus: vijf lagen van 3,9 m (19,5 m tot het dak; vijf vensterrijen op de foto's van toren C); vensters als blinde nissen van 0,35 m, 2,4 m breed en 1,8 m hoog in traveeën van circa 4,05 m",
        "gevels: alleen de west- en zuidgevel van toren C zijn van foto's afgelezen (vensters, doorlopende band op de derde laag, glazen noordwesthoek, inham met balkons); de andere gevels van beide torens en de vensterband in de halgevels zijn naar analogie geschat",
        "vakwerken: bovenrand 1,0 m en schoren 0,9 m dik (in het echt buizen van circa 0,3 m); top uit het AHN-maximum, knoopafstand en voetbreedte van de luchtfoto",
        "balkons in de inham als platen van 0,9 m dik van wand tot wand; lichtstrook onder het verhoogde dak van toren C als nis van 0,9 m hoog",
        "luifel voor de entree als plaat van 0,9 m dik (AHN-bovenkant 10,5 tot 11,2)",
        "dakunit op het oostelijke lage dak (sinds 2024, niet in het AHN): 1,7 x 4,0 m uit de luchtfoto, hoogte 1,5 m geschat uit de schaduw",
      ],
    },
    sources: [
      "PDOK BAG pand 0402100001618019 (bouwjaar 2000; verblijfsobjecten Koos Postemalaan 2, 4 en 6 en Jos Brinklaan 1), BGT pand en de luchtfoto's 2016 en 2018 tot en met 2026 (service.pdok.nl/hwh/luchtfotorgb/wms/v1_0); 2026-12-07",
      "AHN DSM en DTM 0,5 m via de PDOK WCS (service.pdok.nl/rws/ahn/wcs/v1_0), uitgelezen in het gebouwstelsel",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001618019 (3D BAG, LoD2.2 op AHN5 2023, TU Delft/3D geoinformatie, CC BY 4.0): dakniveaus ter controle, inham in de zuidgevel",
      "https://www.rocva.nl/jongeren/mbo-colleges/mbo-college-hilversum/koos-postemalaan-4 en .../koos-postemalaan-2 (ROC van Amsterdam): MBO College Hilversum in Gateway D (Media Studies) en Gateway C",
      "https://www.mediapark.nl/?p=7441: Koos Postemalaan 6 is Gateway B; OpenStreetMap (ODbL) way 52653595: het buurpand op nummer 8 is Gateway A",
      "https://tgooi.info/omroep/gateway.php: Klunder Architecten, 2001; twee foto's uit 2009 van de west- en zuidgevel van toren C (alleen als referentie)",
    ],
  },
});
