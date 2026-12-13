// Spuistraat 120 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176229",
  origin: [121158.9,487527.4],
  groundHeight: 44.025,
  groundSamplePoints: [[3.336,-2.074],[3.741,-1.442],[2.931,-2.707],[4.22,-2.641]],
  groundNapM: 1.035,
  parts: [
  {
    vertices: [
      [3.011,-0.095,-0.55],
      [1.39,-2.624,-0.55],
      [-2.977,0.048,-0.55],
      [-1.409,2.611,-0.55],
      [-2.358,1.059,-0.55],
      [2.076,-1.556,-0.55],
      [-1.409,2.611,11.046],
      [-2.358,1.059,13.404],
      [-2.977,0.048,11.094],
      [1.39,-2.624,10.864],
      [3.011,-0.095,11.092],
      [2.076,-1.556,13.34],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [6,3,4],
      [4,7,6],
      [9,2,1],
      [2,9,8],
      [8,4,2],
      [4,8,7],
      [3,6,0],
      [10,0,6],
      [5,11,9],
      [9,1,5],
      [0,10,5],
      [11,5,10],
      [9,11,7],
      [7,8,9],
      [6,7,11],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.389,-2.611],[3.01,-0.081]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.32,0.72],[5.4,7.88,0.58],[8.78,11.26,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.9,
    sill: true,
    ledge: 4.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-120-amsterdam",
  name: "Spuistraat 120 (Amsterdam)",
  description: "Spuistraat 120 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00289/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
