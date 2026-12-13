// Romeinsarmsteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171297",
  origin: [120977.56,487149.79],
  groundHeight: 43.442,
  groundSamplePoints: [[0.52,4.3],[-0.683,4.439],[1.724,4.16],[0.641,5.343]],
  groundNapM: 0.452,
  parts: [
  {
    vertices: [
      [-2.042,3.252,-0.55],
      [2.773,2.694,-0.55],
      [2.021,-3.24,-0.55],
      [-2.785,-2.63,-0.55],
      [-0.216,-2.956,-0.55],
      [0.496,2.958,-0.55],
      [0.496,2.958,17.31],
      [-2.042,3.252,13.173],
      [2.773,2.694,13.498],
      [-2.785,-2.63,13.092],
      [-0.216,-2.956,17.286],
      [2.021,-3.24,13.534],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.772,2.68],[-2.042,3.237]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.94,0.526],[5.02,7.31,0.526],[8.21,10.49,0.526],[11.39,13.68,0.526]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.32,
    sill: true,
    ledge: 4.46,
    top: {"center":2.42,"width":3.77,"peak":17.1,"eave":14.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "romeinsarmsteeg-5-amsterdam",
  name: "Romeinsarmsteeg 5 (Amsterdam)",
  description: "Romeinsarmsteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01487/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004412?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
