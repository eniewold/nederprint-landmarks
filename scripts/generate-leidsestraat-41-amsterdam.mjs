// Leidsestraat 41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176340",
  origin: [120868.83,486532.99],
  groundHeight: 44.565,
  groundSamplePoints: [[-7.558,9.865],[-8.599,9.066],[-6.516,10.664],[-6.919,9.032]],
  groundNapM: 1.575,
  parts: [
  {
    vertices: [
      [-8.18,6.348,-0.55],
      [-4.014,9.545,-0.55],
      [8.15,-6.316,-0.55],
      [4.066,-9.618,-0.55],
      [3.113,0.251,-0.55],
      [-0.913,-3.128,-0.55],
      [-4.005,0.904,-0.55],
      [-0.15,4.506,-0.55],
      [0.895,-1.268,11.207],
      [0.895,-1.268,10.779],
      [3.113,0.251,10.78],
      [3.113,0.251,11.228],
      [-0.15,4.506,10.636],
      [-0.15,4.506,11.131],
      [-8.18,6.348,10.694],
      [-4.005,0.904,10.654],
      [-4.005,0.904,11.102],
      [-0.913,-3.128,10.768],
      [4.066,-9.618,10.609],
      [-4.014,9.545,10.673],
      [8.15,-6.316,10.619],
      [-0.913,-3.128,11.195],
    ],
    faces: [
      [5,2,3],
      [0,7,6],
      [7,0,1],
      [2,5,4],
      [4,6,7],
      [6,4,5],
      [8,9,10],
      [10,11,8],
      [12,13,10],
      [4,7,12],
      [11,10,13],
      [10,4,12],
      [15,0,6],
      [0,15,14],
      [15,16,12],
      [13,12,16],
      [18,5,3],
      [5,18,17],
      [0,14,19],
      [19,1,0],
      [18,3,2],
      [2,20,18],
      [9,8,21],
      [21,17,9],
      [1,19,12],
      [12,7,1],
      [4,10,20],
      [20,2,4],
      [15,6,5],
      [17,21,16],
      [17,15,5],
      [15,17,16],
      [14,15,12],
      [12,19,14],
      [17,18,9],
      [10,9,20],
      [20,9,18],
      [11,13,8],
      [16,21,8],
      [16,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.014,9.559],[-8.18,6.363]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.55,3.89,0.57],[4.66,6.74,0.57],[7.64,9.72,0.57]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.64,
    sill: true,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-41-amsterdam",
  name: "Leidsestraat 41 (Amsterdam)",
  description: "Leidsestraat 41 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00025/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
