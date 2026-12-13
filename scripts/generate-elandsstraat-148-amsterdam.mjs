// Elandsstraat 148 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174241",
  origin: [120410.51,487040.44],
  groundHeight: 43.442,
  groundSamplePoints: [[2.585,-5.483],[1.781,-5.866],[3.388,-5.101],[3.036,-6.431]],
  groundNapM: 0.452,
  parts: [
  {
    vertices: [
      [3.611,-3.511,-0.55],
      [0.398,-5.041,-0.55],
      [-3.539,3.198,-0.55],
      [-1.363,4.236,-0.55],
      [-1.73,5.003,-0.55],
      [-0.692,5.499,-0.55],
      [1.579,0.742,-0.55],
      [-1.602,-0.856,-0.55],
      [3.611,-3.511,7.217],
      [1.579,0.742,11.607],
      [-1.73,5.003,6.563],
      [-1.363,4.236,7.362],
      [-0.692,5.499,6.646],
      [-3.539,3.198,7.188],
      [0.398,-5.041,7.098],
      [-1.602,-0.856,11.418],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [6,9,8],
      [8,0,6],
      [10,4,3],
      [3,11,10],
      [4,10,5],
      [12,5,10],
      [5,12,6],
      [9,6,12],
      [2,13,3],
      [11,3,13],
      [14,1,0],
      [0,8,14],
      [14,7,1],
      [7,14,15],
      [13,2,7],
      [7,15,13],
      [8,9,15],
      [15,14,8],
      [12,10,11],
      [15,9,11],
      [11,13,15],
      [12,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.397,-5.03],[3.611,-3.499]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.52,0.72],[4.71,6.95,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.59,
    sill: false,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-148-amsterdam",
  name: "Elandsstraat 148 (Amsterdam)",
  description: "Elandsstraat 148 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
