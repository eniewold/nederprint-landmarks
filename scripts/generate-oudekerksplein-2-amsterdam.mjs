// Oudekerksplein 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178276",
  origin: [121740.5,487525.88],
  groundHeight: 43.948,
  groundSamplePoints: [[-1.846,-3.835],[-2.971,-3.294],[-0.721,-4.376],[-2.301,-4.781]],
  groundNapM: 0.958,
  parts: [
  {
    vertices: [
      [0.989,-3.698,-0.55],
      [-3.509,-1.533,-0.55],
      [-1.005,3.705,-0.55],
      [3.506,1.543,-0.55],
      [2.73,-0.072,-0.55],
      [2.262,-1.046,-0.55],
      [-2.233,1.138,-0.55],
      [-1.739,2.172,-0.55],
      [-2.233,1.138,12.99],
      [-3.509,-1.533,8.956],
      [-1.739,2.172,11.596],
      [-1.005,3.705,11.527],
      [2.73,-0.072,11.693],
      [3.506,1.543,11.62],
      [0.989,-3.698,8.999],
      [2.262,-1.046,13.007],
    ],
    faces: [
      [5,0,1],
      [4,7,3],
      [7,2,3],
      [6,5,1],
      [7,4,6],
      [5,6,4],
      [9,6,1],
      [6,9,8],
      [10,7,6],
      [6,8,10],
      [11,2,7],
      [7,10,11],
      [3,13,4],
      [12,4,13],
      [2,11,3],
      [13,3,11],
      [9,1,0],
      [0,14,9],
      [5,15,14],
      [14,0,5],
      [4,12,5],
      [15,5,12],
      [10,12,13],
      [13,11,10],
      [14,15,8],
      [8,9,14],
      [10,8,15],
      [15,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.51,-1.536],[0.989,-3.701]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.0,0.543],[4.19,6.09,0.543],[7.1,9.0,0.543]],
    depth: 0.41,
    arch: 0,
    crown: 9.64,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-2-amsterdam",
  name: "Oudekerksplein 2 (Amsterdam)",
  description: "Oudekerksplein 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02048/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
