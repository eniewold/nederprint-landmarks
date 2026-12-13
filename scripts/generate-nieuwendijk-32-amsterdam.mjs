// Nieuwendijk 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179065",
  origin: [121508.97,487925.89],
  groundHeight: 44.521,
  groundSamplePoints: [[-2.368,2.55],[0.749,3.89],[-5.486,1.209],[-2.783,3.514]],
  groundNapM: 1.531,
  parts: [
  {
    vertices: [
      [7.88,0.434,-0.55],
      [-7.25,-4.066,-0.55],
      [-8.069,-1.376,-0.55],
      [4.401,3.985,-0.55],
      [5.85,3.563,-0.55],
      [-7.25,-4.066,13.531],
      [7.88,0.434,13.486],
      [4.401,3.985,13.383],
      [-8.069,-1.376,13.46],
      [5.85,3.563,13.399],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,1,0],
      [1,6,5],
      [2,8,7],
      [7,3,2],
      [8,2,1],
      [1,5,8],
      [3,7,4],
      [9,4,7],
      [4,9,0],
      [6,0,9],
      [8,5,7],
      [9,7,6],
      [5,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.88,0.439],[5.85,3.569]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.74,3.38,0.72],[4.27,6.39,0.65],[7.21,9.33,0.65],[10.34,12.46,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.38,
    sill: false,
    ledge: 3.68,
  },
  {
    line: [[4.4,3.99],[-8.07,-1.371]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.16,0.556],[4.35,6.47,0.556],[7.48,9.6,0.556],[10.61,12.73,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-32-amsterdam",
  name: "Nieuwendijk 32 (Amsterdam)",
  description: "Nieuwendijk 32 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02569/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
