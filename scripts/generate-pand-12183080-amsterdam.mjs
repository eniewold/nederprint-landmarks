// Pand 12183080 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012183080",
  origin: [122270.07,486559.95],
  groundHeight: 43.854,
  groundSamplePoints: [[-0.413,3.307],[-2.076,3.53],[1.251,3.083],[-0.273,4.347]],
  groundNapM: 0.864,
  parts: [
  {
    vertices: [
      [3.923,-2.398,-0.55],
      [-2.727,-1.505,-0.55],
      [-3.919,2.43,-0.55],
      [2.736,1.536,-0.55],
      [-2.727,-1.505,2.806],
      [3.923,-2.398,2.715],
      [2.736,1.536,2.77],
      [-3.919,2.43,2.861],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.735,1.521],[-3.92,2.416]],
    bays: 2,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,2.47,0.74,2,0]],
    depth: 0.48,
    bands: [],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-2.729,-1.519],[3.921,-2.413]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,2.37,0.61,2,0]],
    depth: 0.36,
    bands: [],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[3.923,-2.398],[2.736,1.536]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,2.37,0.61,1,0]],
    depth: 0.36,
    bands: [],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12183080-amsterdam",
  name: "Pand 12183080 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
