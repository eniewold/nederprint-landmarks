// Leidsestraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171601",
  origin: [120962.65,486642.93],
  groundHeight: 44.571,
  groundSamplePoints: [[6.99,-8.807],[7.81,-8.146],[6.17,-9.467],[7.649,-9.624]],
  groundNapM: 1.581,
  parts: [
  {
    vertices: [
      [7.782,-6.449,-0.55],
      [4.502,-9.091,-0.55],
      [-7.945,7.082,-0.55],
      [-5.042,9.282,-0.55],
      [-0.945,4.034,-0.55],
      [-0.725,4.114,-0.55],
      [0.487,2.609,-0.55],
      [-2.603,0.14,-0.55],
      [0.487,2.609,11.611],
      [0.487,2.609,3.891],
      [-2.603,0.14,3.878],
      [-2.603,0.14,11.687],
      [7.782,-6.449,11.706],
      [4.502,-9.091,11.787],
      [-7.945,7.082,3.769],
      [-5.042,9.282,3.782],
      [-0.945,4.034,3.866],
      [-0.725,4.114,3.867],
    ],
    faces: [
      [7,0,1],
      [4,7,2],
      [2,3,4],
      [4,5,6],
      [0,7,6],
      [7,4,6],
      [10,11,8],
      [8,9,10],
      [9,8,12],
      [0,6,9],
      [9,12,0],
      [10,7,1],
      [10,13,11],
      [13,10,1],
      [14,2,7],
      [7,10,14],
      [2,14,3],
      [15,3,14],
      [3,15,4],
      [16,4,15],
      [12,1,0],
      [1,12,13],
      [4,16,5],
      [17,5,16],
      [5,17,6],
      [9,6,17],
      [8,11,12],
      [13,12,11],
      [14,10,16],
      [16,15,14],
      [9,17,16],
      [9,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.503,-9.077],[7.783,-6.434]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.02,0.72],[4.21,5.91,0.65],[6.92,8.61,0.65],[9.62,11.32,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.68,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-12-amsterdam",
  name: "Leidsestraat 12 (Amsterdam)",
  description: "Leidsestraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00664/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
