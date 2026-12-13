// Vijzelgracht 41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175480",
  origin: [121232.87,485984.82],
  groundHeight: 44.237,
  groundSamplePoints: [[-6.427,1.337],[-6.653,0.28],[-6.202,2.394],[-7.454,1.556]],
  groundNapM: 1.247,
  parts: [
  {
    vertices: [
      [-4.656,3.183,-0.55],
      [5.547,1.078,-0.55],
      [4.668,-3.154,-0.55],
      [-5.558,-1.045,-0.55],
      [5.095,-1.1,-0.55],
      [-5.088,1.155,-0.55],
      [3.597,1.481,-0.55],
      [3.185,-0.677,12.935],
      [3.185,-0.677,9.958],
      [3.597,1.481,9.991],
      [3.597,1.481,12.137],
      [-5.088,1.155,12.873],
      [-5.558,-1.045,11.819],
      [-4.656,3.183,12.119],
      [5.547,1.078,9.84],
      [4.668,-3.154,11.967],
      [5.095,-1.1,12.95],
      [5.095,-1.1,9.809],
    ],
    faces: [
      [6,4,2],
      [6,3,5],
      [5,0,6],
      [4,6,1],
      [3,6,2],
      [9,10,8],
      [7,8,10],
      [12,5,3],
      [5,12,11],
      [13,0,5],
      [5,11,13],
      [6,9,14],
      [14,1,6],
      [12,3,2],
      [2,15,12],
      [8,7,16],
      [16,17,8],
      [17,16,15],
      [2,4,17],
      [17,15,2],
      [1,14,17],
      [17,4,1],
      [0,13,9],
      [9,6,0],
      [10,9,13],
      [11,12,7],
      [16,7,15],
      [12,15,7],
      [9,8,14],
      [17,14,8],
      [11,7,10],
      [10,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.656,3.169],[-5.558,-1.058]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.38,4.28,0.72],[5.23,7.81,0.58],[8.71,11.29,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.21,
    sill: true,
    ledge: 4.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelgracht-41-amsterdam",
  name: "Vijzelgracht 41 (Amsterdam)",
  description: "Vijzelgracht 41 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00131/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005291?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
