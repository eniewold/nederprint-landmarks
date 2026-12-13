// Bloemstraat 149 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174656",
  origin: [120341.09,487397.84],
  groundHeight: 43.438,
  groundSamplePoints: [[-2.188,5.704],[-3.53,5.231],[-0.847,6.177],[-2.538,6.694]],
  groundNapM: 0.448,
  parts: [
  {
    vertices: [
      [4.398,-3.485,-0.55],
      [-0.903,-5.418,-0.55],
      [-4.418,3.474,-0.55],
      [0.946,5.366,-0.55],
      [3.781,-1.902,-0.55],
      [0.457,-4.922,-0.55],
      [-4.418,3.474,12.626],
      [-0.903,-5.418,12.588],
      [0.457,-4.922,3.487],
      [0.457,-4.922,12.6],
      [1.487,-1.048,3.159],
      [1.487,-1.048,12.632],
      [3.781,-1.902,3.238],
      [3.781,-1.902,12.641],
      [0.946,5.366,12.672],
      [4.398,-3.485,3.375],
    ],
    faces: [
      [4,2,3],
      [5,4,0],
      [2,5,1],
      [2,4,5],
      [7,2,1],
      [2,7,6],
      [8,1,5],
      [8,9,7],
      [1,8,7],
      [10,11,8],
      [9,8,11],
      [11,10,12],
      [12,13,11],
      [3,14,12],
      [12,4,3],
      [13,12,14],
      [2,6,3],
      [14,3,6],
      [15,5,0],
      [5,15,8],
      [4,12,0],
      [15,0,12],
      [11,13,14],
      [7,9,11],
      [14,6,11],
      [7,11,6],
      [10,8,12],
      [15,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.943,5.377],[-4.422,3.485]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.45,2.89,0.609],[3.88,5.8,0.609],[6.82,8.74,0.609],[9.93,11.85,0.609]],
    depth: 0.41,
    arch: 0,
    crown: 12.59,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-149-amsterdam",
  name: "Bloemstraat 149 (Amsterdam)",
  description: "Bloemstraat 149 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00572/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
