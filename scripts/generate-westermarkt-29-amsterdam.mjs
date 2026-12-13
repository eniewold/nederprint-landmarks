// Westermarkt 29 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169300",
  origin: [120709.75,487448.37],
  groundHeight: 44.461,
  groundSamplePoints: [[0.595,9.897],[1.687,9.832],[-0.498,9.962],[0.657,10.945]],
  groundNapM: 1.471,
  parts: [
  {
    vertices: [
      [-1.669,8.688,-0.55],
      [2.701,8.427,-0.55],
      [1.675,-8.668,-0.55],
      [-2.694,-8.407,-0.55],
      [1.986,-3.472,-0.55],
      [-2.285,-1.596,-0.55],
      [2.701,8.427,16.689],
      [-1.669,8.688,16.716],
      [-2.285,-1.596,13.6],
      [-2.285,-1.596,16.588],
      [-2.694,-8.407,13.666],
      [1.986,-3.472,16.541],
      [1.986,-3.472,13.577],
      [1.675,-8.668,13.627],
      [0.004,-3.001,13.591],
      [0.004,-3.001,16.558],
      [-0.095,-3.331,13.595],
      [-0.095,-3.331,16.554],
      [0.2,-3.208,16.554],
      [0.2,-3.208,13.591],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [1,6,12],
      [12,4,1],
      [11,12,6],
      [13,3,2],
      [3,13,10],
      [15,8,14],
      [8,15,9],
      [15,14,16],
      [16,17,15],
      [11,19,12],
      [19,11,18],
      [4,12,2],
      [13,2,12],
      [18,16,19],
      [16,18,17],
      [7,9,6],
      [11,6,15],
      [15,17,18],
      [15,6,9],
      [15,18,11],
      [13,12,16],
      [8,10,16],
      [16,14,8],
      [19,16,12],
      [13,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.699,8.419],[-1.67,8.679]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.65,0.72],[4.73,6.88,0.58],[7.78,9.92,0.58],[10.82,12.97,0.58],[13.87,16.01,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.65,
    sill: true,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-29-amsterdam",
  name: "Westermarkt 29 (Amsterdam)",
  description: "Westermarkt 29 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
