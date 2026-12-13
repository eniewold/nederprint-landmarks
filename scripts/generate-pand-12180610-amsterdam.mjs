// ARTIS · Noordwestelijk bijgebouw bij De Volharding (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180610",
  origin: [123086.23,486570.32],
  groundHeight: 44.315,
  groundSamplePoints: [[-2.403,-3.874],[-0.371,-5.037],[-4.435,-2.711],[-2.925,-4.785]],
  groundNapM: 1.325,
  parts: [
  {
    vertices: [
      [-5.668,-0.452,-0.55],
      [-5.549,-0.278,-0.55],
      [-5.503,-0.304,-0.55],
      [-2.435,5.069,-0.55],
      [5.656,0.428,-0.55],
      [4.987,-0.761,-0.55],
      [2.328,-5.03,-0.55],
      [5.353,0.601,-0.55],
      [2.072,-4.883,-0.55],
      [4.987,-0.761,4.9175],
      [5.656,0.428,4.9158],
      [5.353,0.601,3.685],
      [5.353,0.601,4.9062],
      [2.328,-5.03,4.9175],
      [2.072,-4.883,4.9094],
      [2.072,-4.883,3.676],
      [-5.668,-0.452,3.662],
      [-5.549,-0.278,3.662],
      [-5.503,-0.304,3.662],
      [-2.435,5.069,3.671],
    ],
    faces: [
      [5,3,7],
      [7,4,5],
      [5,6,8],
      [2,0,1],
      [3,5,2],
      [0,2,8],
      [2,5,8],
      [4,10,5],
      [9,5,10],
      [11,12,10],
      [4,7,11],
      [11,10,4],
      [5,9,13],
      [13,6,5],
      [15,8,6],
      [15,13,14],
      [13,15,6],
      [16,0,8],
      [8,15,16],
      [17,1,0],
      [0,16,17],
      [1,17,18],
      [18,2,1],
      [12,11,15],
      [15,14,12],
      [3,19,7],
      [11,7,19],
      [18,3,2],
      [3,18,19],
      [9,10,12],
      [14,13,9],
      [9,12,14],
      [15,11,18],
      [17,16,18],
      [19,18,11],
      [15,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.654,0.43],[-2.439,5.072]],
    storeys: [[0.62,3.2,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.47],
    pilasters: 0,
  },
  {
    line: [[-5.666,-0.454],[2.076,-4.884]],
    storeys: [[0.62,3.2,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.47],
    pilasters: 0,
  },
  {
    line: [[2.076,-4.884],[5.654,0.43]],
    storeys: [[0.62,3.21,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.48],
    pilasters: 0,
  },
  {
    line: [[-2.439,5.072],[-5.666,-0.454]],
    storeys: [[0.62,3.19,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.46],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: facades.flatMap(({ line }) => line),
});
facades.forEach((face, i) => {
  const side = building.wall(2 * i, 2 * i + 1);
  const { bays, storeys, entrance, margin, depth, bands, arch, pilasters } = face;
  const pitch = (side.width - 2 * margin) / bays;
  for (const [j, [low, high, ratio]] of storeys.entries()) {
    for (let k=0; k<bays; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      side.opening(x, pitch * ratio, door ? 0.12 : low, high, depth, j ? 0 : arch);
    }
  }
  for(const z of bands) side.band(margin, side.width-margin, z-.52, z, .24);
  if(pilasters) side.pilasters(pilasters, .58, storeys.at(-1)[1]+.23, .62);
});
await building.save(
  "pand-12180610-amsterdam",
  "ARTIS · Noordwestelijk bijgebouw bij De Volharding (Amsterdam)",
  "ARTIS · Noordwestelijk bijgebouw bij De Volharding in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
