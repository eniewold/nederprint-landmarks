// Nieuwe Leliestraat 113 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169910",
  origin: [120457.64,487578.95],
  groundHeight: 43.565,
  groundSamplePoints: [[-2.459,7.014],[-1.533,7.331],[-2.799,8.007],[-1.874,8.324]],
  groundNapM: 0.575,
  parts: [
  {
    vertices: [
      [-3.87,5.093,-0.55],
      [-0.167,6.361,-0.55],
      [3.548,-3.64,-0.55],
      [1.824,-4.232,-0.55],
      [2.711,-6.623,-0.55],
      [0.726,-7.305,-0.55],
      [-1.413,-1.533,-0.55],
      [-1.966,5.745,-0.55],
      [2.317,-0.325,-0.55],
      [-0.167,6.361,12.092],
      [-1.966,5.745,13.026],
      [0.726,-7.305,9.697],
      [2.711,-6.623,9.686],
      [1.824,-4.232,9.762],
      [3.548,-3.64,9.753],
      [2.317,-0.325,9.858],
      [-1.413,-1.533,9.881],
      [-3.87,5.093,11.956],
      [-1.413,-1.533,12.106],
      [2.317,-0.325,12.145],
      [0.413,-0.941,13.127],
      [0.413,-0.941,9.87],
    ],
    faces: [
      [3,5,6],
      [6,0,7],
      [7,1,8],
      [8,2,3],
      [5,3,4],
      [6,7,8],
      [8,3,6],
      [7,10,9],
      [9,1,7],
      [12,5,4],
      [5,12,11],
      [3,13,12],
      [12,4,3],
      [14,3,2],
      [3,14,13],
      [8,15,14],
      [14,2,8],
      [11,6,5],
      [6,11,16],
      [0,17,7],
      [10,7,17],
      [16,0,6],
      [16,18,17],
      [0,16,17],
      [1,9,15],
      [15,8,1],
      [19,15,9],
      [19,21,15],
      [21,19,20],
      [18,16,21],
      [21,20,18],
      [10,17,18],
      [18,20,10],
      [19,9,20],
      [10,20,9],
      [14,15,13],
      [11,12,13],
      [21,16,13],
      [21,13,15],
      [11,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.17,6.371],[-3.873,5.102]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.22,0.58],[7.12,8.95,0.58],[9.85,11.68,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.32,
    sill: true,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-113-amsterdam",
  name: "Nieuwe Leliestraat 113 (Amsterdam)",
  description: "Nieuwe Leliestraat 113 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00090/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
