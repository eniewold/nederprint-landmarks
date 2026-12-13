// Langebrugsteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175258",
  origin: [121330.16,486942.59],
  groundHeight: 44.164,
  groundSamplePoints: [[0.141,-4.318],[1.131,-4.169],[-0.849,-4.467],[0.297,-5.356]],
  groundNapM: 1.174,
  parts: [
  {
    vertices: [
      [-2.186,2.52,-0.55],
      [2.304,3.194,-0.55],
      [1.917,-2.696,-0.55],
      [-2.043,-3.291,-0.55],
      [2.304,3.194,12.432],
      [-2.186,2.52,12.473],
      [1.917,-2.696,12.376],
      [-2.043,-3.291,12.412],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.04,-3.281],[1.92,-2.685]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.4,6.24,0.58],[7.14,8.97,0.58],[9.87,11.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.35,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "langebrugsteeg-3-amsterdam",
  name: "Langebrugsteeg 3 (Amsterdam)",
  description: "Langebrugsteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track05_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004125?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
