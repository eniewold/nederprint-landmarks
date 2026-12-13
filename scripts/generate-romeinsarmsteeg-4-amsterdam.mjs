// Romeinsarmsteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177240",
  origin: [120977.7,487162.99],
  groundHeight: 43.403,
  groundSamplePoints: [[-0.543,-4.406],[-1.5,-4.283],[0.414,-4.53],[-0.678,-5.448]],
  groundNapM: 0.413,
  parts: [
  {
    vertices: [
      [-1.559,3.304,-0.55],
      [2.277,2.849,-0.55],
      [1.579,-3.015,-0.55],
      [-2.116,-2.727,-0.55],
      [-2.132,-2.825,-0.55],
      [-2.283,-2.806,-0.55],
      [-2.116,-2.727,12.011],
      [1.579,-3.015,12.026],
      [-2.283,-2.806,12.009],
      [-2.132,-2.825,12.01],
      [2.277,2.849,12.083],
      [-1.559,3.304,12.069],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,2,3],
      [3,5,0],
      [6,3,2],
      [2,7,6],
      [8,5,4],
      [4,9,8],
      [3,6,9],
      [9,4,3],
      [0,11,1],
      [10,1,11],
      [1,10,7],
      [7,2,1],
      [8,0,5],
      [0,8,11],
      [7,10,11],
      [8,9,6],
      [6,7,11],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.284,-2.82],[1.544,-3.315]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.35,0.72],[5.43,7.93,0.58],[8.83,11.34,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.98,
    sill: true,
    ledge: 4.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "romeinsarmsteeg-4-amsterdam",
  name: "Romeinsarmsteeg 4 (Amsterdam)",
  description: "Romeinsarmsteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01487/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004412?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
