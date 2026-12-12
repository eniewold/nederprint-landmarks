// Admiralengracht 34 · pand 107987 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107987",
  origin: [118982.26,486578.46],
  groundHeight: 43.598,
  groundSamplePoints: [[-4.463,-0.997],[-4.654,0.929],[-4.272,-2.924],[-5.508,-1.101]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [-2.737,-4.727,-0.55],
      [-3.5,2.98,-0.55],
      [-2.44,4.29,-0.55],
      [2.639,4.812,-0.55],
      [3.548,-4.106,-0.55],
      [3.2,-0.688,-0.55],
      [-3.037,-1.704,-0.55],
      [3.2,-0.688,14.969],
      [3.2,-0.688,12.413],
      [2.639,4.812,15.005],
      [3.548,-4.106,12.384],
      [-3.5,2.98,14.947],
      [-3.037,-1.704,12.553],
      [-3.037,-1.704,14.917],
      [-2.44,4.29,14.965],
      [-2.737,-4.727,12.528],
    ],
    faces: [
      [2,3,5],
      [6,4,0],
      [5,6,1],
      [1,2,5],
      [4,6,5],
      [3,9,8],
      [8,5,3],
      [7,8,9],
      [5,8,10],
      [10,4,5],
      [12,1,6],
      [12,13,11],
      [1,12,11],
      [7,12,8],
      [12,7,13],
      [11,2,1],
      [2,11,14],
      [2,14,3],
      [9,3,14],
      [10,0,4],
      [0,10,15],
      [15,6,0],
      [6,15,12],
      [13,7,11],
      [14,11,7],
      [9,14,7],
      [10,8,12],
      [12,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.501,2.989],[-2.738,-4.718]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.46,2.88,0.72],[3.85,5.75,0.65],[7.05,8.95,0.65],[10.23,12.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.49,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-34-12107987-amsterdam",
  name: "Admiralengracht 34 · pand 107987",
  description: "De gevel aan de waterzijde is circa 7,74 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01148/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
