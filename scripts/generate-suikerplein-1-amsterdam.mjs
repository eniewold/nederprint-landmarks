// Suikerplein 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012063555",
  origin: [120545.44,489161.82],
  groundHeight: 44.034,
  groundSamplePoints: [[2.872,3.95],[0.845,-4.704]],
  groundNapM: 1.044,
  parts: [
  {
    vertices: [
      [2.487,-3.662,-0.55],
      [2.443,-3.801,-0.55],
      [-4.399,-2.238,-0.55],
      [-3.07,3.805,-0.55],
      [-2.995,3.855,-0.55],
      [4.442,2.23,-0.55],
      [3.518,-1.926,-0.55],
      [3.352,-1.889,-0.55],
      [2.956,-3.758,-0.55],
      [2.443,-3.801,2.991],
      [2.487,-3.662,2.992],
      [-4.399,-2.238,3.316],
      [-3.07,3.805,3.402],
      [-2.995,3.855,3.4],
      [4.442,2.23,3.048],
      [2.956,-3.758,2.97],
      [3.352,-1.889,2.997],
      [3.518,-1.926,2.989],
    ],
    faces: [
      [0,1,2],
      [7,3,4],
      [7,5,6],
      [7,8,0],
      [3,7,2],
      [5,7,4],
      [2,7,0],
      [0,10,9],
      [9,1,0],
      [9,2,1],
      [2,9,11],
      [11,3,2],
      [3,11,12],
      [3,12,13],
      [13,4,3],
      [4,13,14],
      [14,5,4],
      [15,0,8],
      [0,15,10],
      [17,7,6],
      [7,17,16],
      [5,14,17],
      [17,6,5],
      [7,16,15],
      [15,8,7],
      [11,9,10],
      [13,12,16],
      [17,14,16],
      [10,15,16],
      [11,16,12],
      [13,16,14],
      [10,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.957,-3.762],[4.443,2.225]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.33,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerplein-1-amsterdam",
  name: "Suikerplein 1",
  description: "De gevel aan de waterzijde is circa 6,17 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00284/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
