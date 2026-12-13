// Binnen Vissersstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171103",
  origin: [121347.23,488095.9],
  groundHeight: 44.533,
  groundSamplePoints: [[4.28,-2.441],[3.735,-3.425],[4.825,-1.457],[5.198,-2.95]],
  groundNapM: 1.543,
  parts: [
  {
    vertices: [
      [-4.742,0.642,-0.55],
      [-4.398,1.17,-0.55],
      [-4.711,1.383,-0.55],
      [-4.111,2.831,-0.55],
      [-2.002,0.987,-0.55],
      [-1.19,2.295,-0.55],
      [-1.269,2.338,-0.55],
      [-0.696,3.361,-0.55],
      [4.19,0.176,-0.55],
      [2.01,-3.761,-0.55],
      [4.19,0.176,8.752],
      [-0.696,3.361,8.706],
      [-1.269,2.338,8.7],
      [-1.19,2.295,8.701],
      [-2.002,0.987,8.692],
      [-4.111,2.831,8.672],
      [-4.398,1.17,8.669],
      [-4.742,0.642,8.665],
      [-4.711,1.383,8.666],
      [2.01,-3.761,8.729],
    ],
    faces: [
      [1,2,3],
      [5,6,7],
      [4,8,9],
      [4,0,1],
      [1,3,4],
      [8,5,7],
      [0,4,9],
      [8,4,5],
      [7,11,8],
      [10,8,11],
      [12,7,6],
      [7,12,11],
      [12,6,5],
      [5,13,12],
      [14,5,4],
      [5,14,13],
      [3,15,4],
      [14,4,15],
      [17,1,0],
      [1,17,16],
      [18,3,2],
      [3,18,15],
      [18,2,1],
      [1,16,18],
      [17,0,9],
      [9,19,17],
      [8,10,19],
      [19,9,8],
      [16,17,14],
      [15,18,16],
      [11,12,13],
      [19,10,14],
      [15,16,14],
      [11,13,10],
      [19,14,17],
      [13,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.009,-3.755],[4.189,0.181]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.57,3.09,0.72],[4.13,5.65,0.58],[6.82,8.33,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.69,
    sill: true,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-vissersstraat-2-amsterdam",
  name: "Binnen Vissersstraat 2 (Amsterdam)",
  description: "Binnen Vissersstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02684/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002943?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
