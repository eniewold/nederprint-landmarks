// Karthuizersstraat 193 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173067",
  origin: [120540.38,487997.2],
  groundHeight: 43.903,
  groundSamplePoints: [[-0.692,3.869],[-2.024,3.634],[0.641,4.105],[-0.874,4.903]],
  groundNapM: 0.913,
  parts: [
  {
    vertices: [
      [-3.122,2.069,-0.55],
      [2.207,3.011,-0.55],
      [3.061,-2.052,-0.55],
      [-2.093,-3.083,-0.55],
      [1.976,-2.269,-0.55],
      [0.377,-2.59,-0.55],
      [-0.514,-2.767,-0.55],
      [-2.198,-2.554,-0.55],
      [-0.769,2.486,-0.55],
      [1.428,2.874,-0.55],
      [1.428,2.874,9.373],
      [-0.769,2.486,10.593],
      [2.207,3.011,7.08],
      [3.061,-2.052,7.031],
      [0.377,-2.59,11.13],
      [1.976,-2.269,10.232],
      [-3.122,2.069,9.205],
      [-2.198,-2.554,7.832],
      [-2.198,-2.554,9.623],
      [-2.093,-3.083,7.064],
      [-0.514,-2.767,10.603],
      [-0.514,-2.767,6.851],
    ],
    faces: [
      [8,6,7],
      [6,3,7],
      [7,0,8],
      [2,9,1],
      [9,2,4],
      [6,8,5],
      [4,8,9],
      [8,4,5],
      [8,11,10],
      [10,9,8],
      [9,10,12],
      [12,1,9],
      [1,12,13],
      [13,2,1],
      [15,5,4],
      [5,15,14],
      [13,4,2],
      [4,13,15],
      [0,16,8],
      [11,8,16],
      [17,0,7],
      [17,18,16],
      [0,17,16],
      [19,7,3],
      [7,19,17],
      [21,6,5],
      [21,14,20],
      [14,21,5],
      [21,3,6],
      [3,21,19],
      [20,17,21],
      [17,20,18],
      [11,14,15],
      [15,10,11],
      [12,10,13],
      [15,13,10],
      [11,16,18],
      [20,14,11],
      [11,18,20],
      [21,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.208,3.011],[-3.121,2.069]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.38,0.585],[4.46,6.21,0.58],[7.11,8.86,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.5,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "karthuizersstraat-193-amsterdam",
  name: "Karthuizersstraat 193 (Amsterdam)",
  description: "Karthuizersstraat 193 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00035/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003970?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
