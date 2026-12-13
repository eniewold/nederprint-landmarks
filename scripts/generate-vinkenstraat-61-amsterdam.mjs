// Vinkenstraat 61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176498",
  origin: [120926.25,488378.69],
  groundHeight: 43.783,
  groundSamplePoints: [[5.459,5.646],[6.471,4.734],[4.447,6.559],[6.162,6.426]],
  groundNapM: 0.793,
  parts: [
  {
    vertices: [
      [2.531,6.48,-0.55],
      [6.58,2.829,-0.55],
      [-1.31,-5.597,-0.55],
      [-3.391,-3.649,-0.55],
      [-5.304,-5.695,-0.55],
      [-7.232,-3.89,-0.55],
      [-3.461,-3.723,-0.55],
      [-5.398,-1.943,-0.55],
      [6.58,2.829,13.762],
      [2.531,6.48,13.873],
      [-5.398,-1.943,13.719],
      [-5.398,-1.943,10.901],
      [-3.461,-3.723,10.884],
      [-3.461,-3.723,13.665],
      [-3.391,-3.649,13.666],
      [-1.31,-5.597,13.607],
      [-7.232,-3.89,10.805],
      [-5.304,-5.695,10.788],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [0,9,8],
      [8,1,0],
      [13,11,12],
      [11,13,10],
      [3,14,12],
      [12,6,3],
      [13,12,14],
      [15,3,2],
      [3,15,14],
      [1,8,15],
      [15,2,1],
      [17,5,4],
      [5,17,16],
      [11,0,7],
      [11,10,9],
      [0,11,9],
      [16,7,5],
      [7,16,11],
      [6,12,17],
      [17,4,6],
      [15,8,14],
      [10,13,14],
      [9,14,8],
      [9,10,14],
      [11,16,17],
      [17,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.58,2.819],[2.531,6.468]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.86,0.589],[3.49,5.07,0.589],[6.08,7.65,0.589],[8.66,10.24,0.589],[11.25,12.82,0.589]],
    depth: 0.41,
    arch: 0,
    crown: 13.74,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-61-amsterdam",
  name: "Vinkenstraat 61 (Amsterdam)",
  description: "Vinkenstraat 61 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00225/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
