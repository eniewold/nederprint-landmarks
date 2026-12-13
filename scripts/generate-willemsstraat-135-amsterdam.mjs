// Willemsstraat 135 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172498",
  origin: [120654.85,488229.93],
  groundHeight: 43.3,
  groundSamplePoints: [[-1.691,7.144],[-0.471,7.411],[-2.911,6.876],[-1.917,8.169]],
  groundNapM: 0.31,
  parts: [
  {
    vertices: [
      [3.835,-5.226,-0.55],
      [-1.019,-6.397,-0.55],
      [-3.84,5.301,-0.55],
      [1.039,6.373,-0.55],
      [-1.378,5.841,-0.55],
      [1.511,-5.787,-0.55],
      [1.039,6.373,9.16],
      [-1.378,5.841,13.61],
      [-3.84,5.301,9.03],
      [-1.019,-6.397,8.786],
      [3.835,-5.226,9.215],
      [1.511,-5.787,13.516],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,10],
      [11,10,7],
      [8,11,7],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.038,6.361],[-3.841,5.289]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,3.35,0.543],[4.43,6.35,0.543],[7.32,9.24,0.543]],
    depth: 0.41,
    arch: 0,
    crown: 10.08,
    sill: true,
    ledge: 4.15,
    top: {"center":2.5,"width":3.92,"peak":13.79,"eave":9.93,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.019,-6.408],[3.835,-5.238]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.64,0.543],[4.72,6.65,0.543],[7.55,9.47,0.543]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-135-amsterdam",
  name: "Willemsstraat 135 (Amsterdam)",
  description: "Willemsstraat 135 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00217/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
