// Rozengracht 214 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174563",
  origin: [120255.09,487321.9],
  groundHeight: 43.939,
  groundSamplePoints: [[2.733,-6.646],[1.803,-7.018],[3.664,-6.274],[3.123,-7.621]],
  groundNapM: 0.949,
  parts: [
  {
    vertices: [
      [0.373,-6.15,-0.55],
      [-4.231,5.366,-0.55],
      [-2.182,6.182,-0.55],
      [-1.526,4.539,-0.55],
      [0.151,5.208,-0.55],
      [4.096,-4.663,-0.55],
      [-1.526,4.539,15.572],
      [-2.182,6.182,15.484],
      [0.151,5.208,15.572],
      [-4.231,5.366,15.483],
      [0.373,-6.15,16.101],
      [4.096,-4.663,16.101],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [6,8,3],
      [4,3,8],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.371,-6.136],[4.094,-4.649]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.5,0.72],[4.58,6.61,0.58],[7.51,9.54,0.58],[10.44,12.48,0.58],[13.38,15.41,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.05,
    sill: true,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-214-12174563-amsterdam",
  name: "Rozengracht 214 (Amsterdam)",
  description: "Rozengracht 214 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track18_Sphere_00192/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
