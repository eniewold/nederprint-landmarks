// Palmgracht 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176793",
  origin: [120733.0,488388.59],
  groundHeight: 43.422,
  groundSamplePoints: [[0.882,-3.741],[-0.198,-4.015],[1.961,-3.467],[1.14,-4.758]],
  groundNapM: 0.432,
  parts: [
  {
    vertices: [
      [0.758,-2.369,-0.55],
      [0.228,-2.37,-0.55],
      [0.25,-2.47,-0.55],
      [-1.662,-2.731,-0.55],
      [-2.696,1.962,-0.55],
      [1.655,2.921,-0.55],
      [2.711,-1.872,-0.55],
      [-0.817,2.375,-0.55],
      [2.711,-1.872,6.692],
      [1.655,2.921,6.547],
      [0.228,-2.37,10.688],
      [0.758,-2.369,9.871],
      [-0.817,2.375,10.543],
      [-2.696,1.962,6.731],
      [-1.662,-2.731,6.876],
      [0.25,-2.47,10.691],
    ],
    faces: [
      [1,2,3],
      [3,4,7],
      [0,5,6],
      [7,0,1],
      [1,3,7],
      [0,7,5],
      [5,9,6],
      [8,6,9],
      [11,1,0],
      [1,11,10],
      [4,13,7],
      [12,7,13],
      [13,4,3],
      [3,14,13],
      [8,0,6],
      [0,8,11],
      [7,12,9],
      [9,5,7],
      [14,3,2],
      [2,15,14],
      [1,10,2],
      [15,2,10],
      [11,8,12],
      [12,10,11],
      [9,12,8],
      [13,10,12],
      [10,13,14],
      [10,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.61,-2.98],[2.709,-1.884]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.22,0.72],[5.3,7.2,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.84,
    sill: true,
    ledge: 4.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-20-amsterdam",
  name: "Palmgracht 20 (Amsterdam)",
  description: "Palmgracht 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00763/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
