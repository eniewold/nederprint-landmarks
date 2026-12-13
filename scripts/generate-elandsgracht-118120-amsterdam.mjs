// Elandsgracht 118–120 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168935",
  origin: [120405.17,486950.33],
  groundHeight: 43.574,
  groundSamplePoints: [[3.132,-5.937],[1.604,-6.743],[4.66,-5.13],[3.622,-6.865]],
  groundNapM: 0.584,
  parts: [
  {
    vertices: [
      [-0.554,-6.367,-0.55],
      [-5.558,3.114,-0.55],
      [0.553,6.34,-0.55],
      [5.558,-3.142,-0.55],
      [-4.492,1.095,-0.55],
      [4.105,-0.389,-0.55],
      [-2.008,-3.612,-0.55],
      [-2.824,-2.066,-0.55],
      [-0.554,-6.367,16.743],
      [5.558,-3.142,16.765],
      [0.816,2.128,18.427],
      [0.816,2.128,19.366],
      [2.172,0.563,19.377],
      [-5.558,3.114,16.605],
      [-4.492,1.095,17.678],
      [-4.492,1.095,19.341],
      [-2.824,-2.066,19.36],
      [-2.008,-3.612,20.182],
      [4.105,-0.389,20.202],
      [0.553,6.34,16.623],
      [0.473,3.269,17.878],
      [0.473,3.269,19.36],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [4,5,7],
      [5,4,2],
      [6,5,0],
      [7,5,6],
      [8,0,3],
      [3,9,8],
      [11,12,10],
      [13,1,4],
      [4,14,13],
      [14,4,7],
      [14,16,15],
      [16,14,7],
      [8,6,0],
      [6,8,17],
      [5,18,9],
      [9,3,5],
      [2,19,5],
      [18,5,19],
      [1,13,2],
      [19,2,13],
      [20,21,10],
      [11,10,21],
      [14,15,20],
      [21,20,15],
      [16,7,6],
      [6,17,16],
      [21,15,11],
      [16,12,11],
      [16,11,15],
      [12,16,17],
      [20,10,12],
      [13,14,20],
      [12,17,18],
      [19,13,20],
      [12,18,20],
      [19,20,18],
      [8,9,18],
      [18,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.554,-6.355],[5.558,-3.13]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.62,3.38,0.532],[4.77,7.05,0.532],[8.06,10.35,0.532],[11.36,13.65,0.532],[14.64,16.92,0.532]],
    depth: 0.41,
    arch: 0,
    crown: 17.3,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-118120-amsterdam",
  name: "Elandsgracht 118–120 (Amsterdam)",
  description: "Elandsgracht 118–120 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00182/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
