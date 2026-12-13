// Alexanderplein 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180664",
  origin: [123185.11,486329.0],
  groundHeight: 44.909,
  groundSamplePoints: [[-5.338,-3.535],[-6.205,-2.206],[-4.472,-4.864],[-6.218,-4.108]],
  groundNapM: 1.919,
  parts: [
  {
    vertices: [
      [-2.478,-5.456,-0.55],
      [-5.943,-0.141,-0.55],
      [2.44,5.451,-0.55],
      [5.961,0.173,-0.55],
      [5.277,-0.283,-0.55],
      [1.738,4.982,-0.55],
      [5.277,-0.283,14.057],
      [5.277,-0.283,1.295],
      [1.738,4.982,1.11],
      [1.738,4.982,14.051],
      [-5.943,-0.141,14.334],
      [2.44,5.451,1.133],
      [5.961,0.173,1.318],
      [-2.478,-5.456,14.344],
    ],
    faces: [
      [4,0,1],
      [4,2,3],
      [5,4,1],
      [2,4,5],
      [8,9,7],
      [6,7,9],
      [1,10,8],
      [8,5,1],
      [9,8,10],
      [5,8,2],
      [11,2,8],
      [2,11,3],
      [12,3,11],
      [7,4,3],
      [3,12,7],
      [10,1,0],
      [0,13,10],
      [7,0,4],
      [7,6,13],
      [0,7,13],
      [11,8,7],
      [7,12,11],
      [9,10,6],
      [13,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.94,-0.14],[-2.475,-5.456]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.93,0.656],[5.01,7.29,0.58],[8.19,10.47,0.58],[11.37,13.65,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.29,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderplein-1-amsterdam",
  name: "Alexanderplein 1 (Amsterdam)",
  description: "Alexanderplein 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00549/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002684?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
