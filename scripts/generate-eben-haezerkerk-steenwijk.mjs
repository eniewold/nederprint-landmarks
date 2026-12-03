// De Eben Haëzerkerk in Steenwijk, zaalkerk met tuitgevel en geveltorentje.
// De +X-as volgt de kerkzaal vanaf de aanbouw naar de Oostwijkstraat.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "eben-haezerkerk-steenwijk";
const origin = [204380, 533327];
const angle = -60.498 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 7.24;
const base = -0.75;
const z = nap => nap - groundNap;
const footprint = (back, front, left, right) => rect(back, left, front, right);
const naveLeft = -4.77;
const naveRight = 4.71;
const naveBack = 2.98;
const naveFront = 17.85;

const hall = hull([
  ...ring3(footprint(naveBack, naveFront, naveLeft, naveRight), base),
  [naveBack, naveLeft, z(11.92)], [naveFront, naveLeft, z(11.96)],
  [naveBack, naveRight, z(12.00)], [naveFront, naveRight, z(11.96)],
  [naveBack, 0.045, z(16.14)], [naveFront, 0.045, z(16.13)],
]);
const eaves = hull([
  ...ring3(footprint(naveBack + 0.06, naveFront - 0.06, naveLeft + 0.06, naveRight - 0.06), z(11.74)),
  [2.85, -4.99, z(12.13)], [18.03, -4.99, z(12.09)],
  [2.85, 4.91, z(12.20)], [18.03, 4.91, z(12.15)],
  [2.85, 0.045, z(16.23)], [18.03, 0.045, z(16.21)],
]);

// De vlakke daken van de lagere achterbouw hebben drie verschillende hoogten.
const rearRooms = [
  prism([[-18.53, -5.14], [-16.23, -5.15], [-16.23, 4.65], [-18.48, 4.62]], base, z(9.68)),
  prism([[-16.35, -5.15], [-6.91, -5.20], [-6.91, 4.47], [-7.17, 4.47], [-7.18, 4.76], [-16.34, 4.65]], base, z(10.82)),
  prism(footprint(-7.03, -3.58, -5.21, 4.49), base, z(10.28)),
  prism([[-3.72, -5.21], [3.19, -5.22], [3.19, -4.70], [3.83, -4.70], [3.77, 6.80],
    [-3.68, 6.89], [-3.71, 4.48]], base, z(10.86)),
];

const tower = union([
  hull([...ring3(footprint(17.64, 18.30, -1.32, 1.34), base),
    ...ring3(footprint(17.61, 18.30, -1.23, 1.26), z(13.18)),
    ...ring3(footprint(17.48, 18.24, -0.89, 0.91), z(16.52))]),
  hull([...ring3(footprint(16.76, 18.16, -0.75, 0.79), z(15.15)),
    ...ring3(footprint(16.66, 18.22, -0.76, 0.81), z(17.72))]),
  hull([...ring3(footprint(16.72, 18.15, -0.70, 0.74), z(17.53)),
    ...ring3(footprint(16.56, 18.34, -0.89, 0.92), z(17.88)),
    [17.47, 0.035, z(19.30)]]),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inner = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.45 * depth : h]);
  const outer = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.62 : h]);
  return hull([...faceProfile(point, normal, inner, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outer, 0.40)]);
}

function opening(point, normal, width, sill, head, rise, depth, pointed = false) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 12; i++) {
    const angle = Math.PI * i / 12;
    const curve = Math.sin(angle);
    profile.push([half * Math.cos(angle), head - rise + rise * (pointed ? curve ** 1.9 : curve)]);
  }
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}

function buttress(point, normal, width, head, reach) {
  const half = width / 2;
  const bottom = base + groundNap;
  return hull([
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head], [-half, head]], -0.27),
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom],
      [half, head - reach * 1.44], [-half, head - reach * 1.44]], reach),
  ]);
}

const reveals = [];
const front = [1, 0];

// De drie raamparen van de voorgevel delen elk een brede ondiepe boognis.
for (const [x, y, low, high] of [[17.85, -2.57, 8.31, 11.28],
  [17.85, 2.58, 8.31, 11.28], [18.28, 0.03, 10.77, 14.06]]) {
  reveals.push(opening([x, y], front, 1.62, low, high, 0.49, 0.17));
  for (const shift of [-0.39, 0.39]) {
    reveals.push(opening([x - 0.13, y + shift], front, 0.58, low + 0.10, high - 0.23, 0.38, 0.29));
  }
}
reveals.push(
  opening([18.30, 0.015], front, 1.67, 7.37, 9.56, 0.15, 0.53),
  opening([18.24, 0.03], front, 0.91, 14.79, 16.06, 0.34, 0.45),
  opening([18.21, 0.02], front, 0.92, 16.77, 17.45, 0.18, 0.32),
  opening([16.68, 0.04], [-1, 0], 0.91, 16.72, 17.49, 0.19, 0.32),
  opening([naveBack, 0.04], [-1, 0], 1.29, 10.77, 13.77, 0.58, 0.47),
  cutProfile([naveBack, 0.05], [-1, 0], circle([0, 15.04], 0.46, 18), 0.32, () => true),
);
for (const side of [-1, 1]) {
  for (const d of [1.50, 2.10, 2.70, 3.30, 3.90]) {
    const high = 15.48 - 0.87 * d;
    reveals.push(opening([17.85, d * side], front, 0.43, high - 0.26, high, 0.15, 0.17));
  }
}
for (const [wall, side] of [[naveLeft, -1], [naveRight, 1]]) {
  for (const x of [4.57, 7.45, 10.23, 13.04, 15.84]) {
    reveals.push(opening([x, wall], [0, side], 1.32, 8.44, 11.44, 0.62, 0.40));
  }
}
for (const x of [-14.14, -11.31, -8.78]) {
  reveals.push(opening([x, 4.56], [0, 1], 1.54, 8.67, 10.28, 0.09, 0.37));
}
for (const x of [-2.46, -0.36, 1.68]) {
  reveals.push(opening([x, 6.85], [0, 1], 1.22, 8.26, 10.21, 0.09, 0.34));
}

const piers = [];
for (const [wall, side] of [[naveLeft, -1], [naveRight, 1]]) {
  for (const x of [3.12, 6.00, 8.88, 11.66, 14.48, 17.29]) {
    piers.push(buttress([x, wall], [0, side], 0.90, 11.83, 0.17));
  }
}

const solid = union([hall, eaves, ...rearRooms, tower, ...piers]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Eben Haëzerkerk (Steenwijk)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[19.36, 0.03], [19.10, 3.65], [19.2, -3.71], [12.10, 5.84], [6.30, 6.1],
      [1.5, 7.81], [-8.0, 5.72], [-14.0, 5.76], [-19.21, 0.35]],
    replacesBuildings: ["NL.IMBAG.Pand.1708100000000942"],
    description: "Bakstenen zaalkerk met tuitgevel, gepaarde rondboogvensters, vierkant torentje en lagere achterbouw.",
    realWorld: { kapnokM: 8.99, torenspitsM: 12.06, ahnMaaiveldNAP: groundNap },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000000942",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.cgk-steenwijk.nl/over-ons/historie",
      "https://www.steenwijkerland.nl/Inwoners/Leefomgeving/Conceptvisie_op_religieus_erfgoed_gebedshuizen/Meer_informatie_over_de_conceptvisie_op_religieus_erfgoed/Paspoorten_gebedshuizen.pdf#page=28",
      "https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0094.php",
      "https://reliwiki.nl/index.php/Steenwijk,_Oostwijkstraat_106_-_Eben_Ha%C3%ABzer",
    ],
  },
});
