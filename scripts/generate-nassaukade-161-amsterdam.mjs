// Nassaukade 161 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165239",
  origin: [120058.87,487142.74],
  groundHeight: 43.489,
  groundSamplePoints: [[7.751,2.038],[7.364,3.533],[8.138,0.542],[8.767,2.301]],
  groundNapM: 0.499,
  parts: [
  {
    vertices: [
      [-7.237,1.284,-0.55],
      [5.671,4.687,-0.55],
      [7.219,-1.292,-0.55],
      [-5.672,-4.678,-0.55],
      [-5.855,1.648,-0.55],
      [-4.357,-4.333,-0.55],
      [5.671,4.687,17.838],
      [-5.855,1.648,14.896],
      [-5.855,1.648,17.843],
      [7.219,-1.292,17.84],
      [-7.237,1.284,14.858],
      [-4.357,-4.333,14.855],
      [-4.357,-4.333,17.845],
      [-5.672,-4.678,14.819],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [7,8,6],
      [1,4,7],
      [7,6,1],
      [1,6,2],
      [9,2,6],
      [0,10,4],
      [7,4,10],
      [12,7,11],
      [7,12,8],
      [13,0,3],
      [0,13,10],
      [13,3,5],
      [5,11,13],
      [11,5,2],
      [11,9,12],
      [9,11,2],
      [7,10,11],
      [13,11,10],
      [6,8,9],
      [12,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.218,-1.291],[5.67,4.69]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.83,0.65],[6.84,8.66,0.65],[9.67,11.49,0.65],[12.5,14.33,0.65],[15.34,17.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.8,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-161-amsterdam",
  name: "Nassaukade 161",
  description: "De gevel aan de waterzijde is circa 6,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00561/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
