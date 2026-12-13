// ARTIS · Kopgebouw bij de galerij (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012164984",
  origin: [122905.38,486667.96],
  groundHeight: 44.258,
  groundSamplePoints: [[-4.015,2.118],[-5.738,-0.893],[-2.292,5.128],[-4.926,2.639]],
  groundNapM: 1.268,
  parts: [
  {
    vertices: [
      [0.6,7.466,-0.55],
      [6.297,4.207,-0.55],
      [1.486,-4.199,-0.55],
      [0.896,-3.862,-0.55],
      [-1.186,-7.498,-0.55],
      [-6.292,-4.576,-0.55],
      [-3.187,-6.353,-0.55],
      [3.81,5.63,-0.55],
      [6.062,4.342,-0.55],
      [3.906,0.03,-0.55],
      [1.651,-3.909,-0.55],
      [0.6,7.466,6.217],
      [-6.292,-4.576,6.155],
      [0.896,-3.862,7.13],
      [1.486,-4.199,6.71],
      [-1.186,-7.498,7.088],
      [-3.187,-6.353,8.516],
      [3.81,5.63,8.658],
      [1.288,1.386,8.583],
      [1.288,1.386,8.766],
      [1.586,1.9,8.587],
      [1.814,2.294,8.45],
      [1.814,2.294,8.591],
      [3.076,4.476,8.609],
      [3.906,0.03,8.341],
      [6.297,4.207,6.894],
      [6.062,4.342,6.929],
      [1.491,1.281,8.733],
      [1.491,1.281,8.506],
      [2.561,0.726,8.559],
      [3.906,0.03,8.627],
      [1.491,1.281,8.442],
      [1.427,0.865,8.344],
      [1.651,-3.909,6.713],
    ],
    faces: [
      [3,4,6],
      [3,5,0],
      [9,8,1],
      [3,9,10],
      [10,2,3],
      [5,3,6],
      [8,9,7],
      [0,9,3],
      [9,0,7],
      [12,0,5],
      [0,12,11],
      [14,3,2],
      [3,14,13],
      [3,13,15],
      [15,4,3],
      [15,6,4],
      [6,15,16],
      [0,11,7],
      [17,7,11],
      [18,19,20],
      [22,20,21],
      [21,23,22],
      [1,25,9],
      [24,9,25],
      [8,26,25],
      [25,1,8],
      [27,28,29],
      [24,29,30],
      [28,31,32],
      [28,18,31],
      [18,27,19],
      [27,18,28],
      [10,33,14],
      [14,2,10],
      [24,30,33],
      [10,9,33],
      [24,33,9],
      [7,17,26],
      [26,8,7],
      [12,5,6],
      [6,16,12],
      [24,26,29],
      [24,25,26],
      [27,29,20],
      [20,19,27],
      [21,29,26],
      [20,29,21],
      [28,32,29],
      [33,30,29],
      [33,29,32],
      [23,21,26],
      [26,17,23],
      [11,12,18],
      [23,17,11],
      [20,22,11],
      [16,18,12],
      [23,11,22],
      [11,18,20],
      [32,31,18],
      [14,33,13],
      [16,15,13],
      [32,18,16],
      [32,13,33],
      [32,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.603,7.468],[-6.292,-4.578]],
    storeys: [[0.62,5.14,0.66]],
    bays: 4,
    arch: 0.64,
    entrance: 2,
    margin: 0.44,
    depth: 0.4,
    bands: [6.4],
    pilasters: 0,
  },
  {
    line: [[1.483,-4.201],[6.297,4.209]],
    storeys: [[0.62,5.14,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.99],
    pilasters: 0,
  },
  {
    line: [[6.297,4.209],[0.603,7.468]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.93],
    pilasters: 0,
  },
  {
    line: [[-6.292,-4.578],[-1.188,-7.499]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.91],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.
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
  "pand-12164984-amsterdam",
  "ARTIS · Kopgebouw bij de galerij (Amsterdam)",
  "ARTIS · Kopgebouw bij de galerij in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
