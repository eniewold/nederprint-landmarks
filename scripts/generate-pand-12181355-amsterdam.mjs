// Pand 12181355 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181355",
  origin: [122478.01,486616.33],
  groundHeight: 43.557,
  groundSamplePoints: [[-2.237,-3.915],[-6.739,-1.34],[2.266,-6.49],[-2.758,-4.826]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [7.508,-7.758,-0.55],
      [7.394,-7.693,-0.55],
      [7.333,-7.817,-0.55],
      [-10.001,2.095,-0.55],
      [-9.907,2.241,-0.55],
      [-10.485,2.573,-0.55],
      [-7.446,7.896,-0.55],
      [10.572,-2.39,-0.55],
      [-7.446,7.896,3.565],
      [-10.485,2.573,3.567],
      [-9.907,2.241,3.577],
      [7.394,-7.693,3.885],
      [7.508,-7.758,3.887],
      [10.572,-2.39,3.885],
      [-10.001,2.095,3.577],
      [7.333,-7.817,3.885],
    ],
    faces: [
      [1,2,3],
      [4,5,6],
      [1,7,0],
      [1,3,4],
      [7,4,6],
      [7,1,4],
      [8,6,5],
      [5,9,8],
      [9,5,4],
      [4,10,9],
      [11,1,0],
      [0,12,11],
      [7,13,0],
      [12,0,13],
      [6,8,7],
      [13,7,8],
      [14,3,2],
      [2,15,14],
      [3,10,4],
      [10,3,14],
      [11,15,1],
      [2,1,15],
      [10,14,11],
      [8,9,10],
      [12,13,11],
      [15,11,14],
      [8,10,13],
      [10,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.572,2.407],[7.439,-7.893]],
    bays: 6,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,3.37,0.74,6,0]],
    depth: 0.48,
    bands: [3.87],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[7.439,-7.893],[10.572,-2.405]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.57,0.61,2,0.34]],
    depth: 0.36,
    bands: [4.07],
    sill: false,
    pilasters: 0,
  },
];

// De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12181355-amsterdam",
  name: "Pand 12181355 (Amsterdam)",
  description: "De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
