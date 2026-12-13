// Nieuwendijk 222 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175391",
  origin: [121314.78,487428.63],
  groundHeight: 45.411,
  groundSamplePoints: [[7.19,-3.038],[7.705,-2.293],[6.675,-3.783],[8.054,-3.635]],
  groundNapM: 2.421,
  parts: [
  {
    vertices: [
      [5.052,-3.773,-0.55],
      [-6.709,0.519,-0.55],
      [-5.481,3.881,-0.55],
      [7.121,-0.759,-0.55],
      [6.059,-2.315,-0.55],
      [-5.962,2.563,-0.55],
      [5.052,-3.773,8.011],
      [6.059,-2.315,10.897],
      [-5.481,3.881,8.306],
      [-5.962,2.563,10.767],
      [-6.709,0.519,7.143],
      [7.121,-0.759,7.669],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [4,7,6],
      [6,0,4],
      [8,2,5],
      [5,9,8],
      [10,1,0],
      [0,6,10],
      [2,8,11],
      [11,3,2],
      [3,11,4],
      [7,4,11],
      [10,5,1],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [9,10,6],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.05,-3.76],[7.11,-0.78]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.26,5.86,0.58],[6.76,8.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.01,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-222-amsterdam",
  name: "Nieuwendijk 222 (Amsterdam)",
  description: "Nieuwendijk 222 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00049/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
