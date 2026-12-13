// Elandsgracht 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170194",
  origin: [120541.34,486973.86],
  groundHeight: 43.408,
  groundSamplePoints: [[-4.977,9.386],[-5.818,8.941],[-4.136,9.832],[-5.469,10.314]],
  groundNapM: 0.418,
  parts: [
  {
    vertices: [
      [6.018,-7.311,-0.55],
      [2.653,-9.093,-0.55],
      [-6.026,7.29,-0.55],
      [-2.663,9.073,-0.55],
      [1.05,2.065,-0.55],
      [0.584,-5.186,-0.55],
      [0.584,-5.186,2.1],
      [2.653,-9.093,2.314],
      [-6.026,7.29,10.167],
      [0.584,-5.186,9.944],
      [-2.663,9.073,10.199],
      [6.018,-7.311,2.532],
      [0.674,-3.786,2.084],
      [0.674,-3.786,9.969],
      [0.779,-2.144,9.998],
      [0.779,-2.144,2.066],
      [1.05,2.065,2.018],
      [1.05,2.065,10.073],
      [1.28,-4.121,2.134],
      [1.28,-4.121,9.963],
      [0.922,-2.11,2.076],
      [0.922,-2.11,9.999],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,5,1],
      [1,7,6],
      [6,2,5],
      [6,9,8],
      [2,6,8],
      [2,8,3],
      [10,3,8],
      [7,1,0],
      [0,11,7],
      [12,13,9],
      [9,6,12],
      [16,17,14],
      [14,15,16],
      [13,12,18],
      [18,19,13],
      [20,21,18],
      [19,18,21],
      [3,10,16],
      [16,4,3],
      [17,16,10],
      [15,14,20],
      [21,20,14],
      [4,16,0],
      [11,0,16],
      [13,19,21],
      [8,9,13],
      [17,10,8],
      [13,21,14],
      [14,17,8],
      [8,13,14],
      [6,7,11],
      [18,12,6],
      [16,15,20],
      [18,6,11],
      [16,20,11],
      [18,11,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.663,9.084],[-6.027,7.302]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.65,0.72],[4.73,6.66,0.58],[7.56,9.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.13,
    sill: true,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-35-amsterdam",
  name: "Elandsgracht 35 (Amsterdam)",
  description: "Elandsgracht 35 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00603/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
