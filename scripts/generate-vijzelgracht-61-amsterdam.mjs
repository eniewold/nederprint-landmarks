// Vijzelgracht 61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176742",
  origin: [121221.64,485931.32],
  groundHeight: 44.366,
  groundSamplePoints: [[-6.872,1.792],[-7.02,1.097],[-6.724,2.487],[-7.899,2.011]],
  groundNapM: 1.376,
  parts: [
  {
    vertices: [
      [-5.255,2.914,-0.55],
      [4.089,1.445,-0.55],
      [3.91,0.087,-0.55],
      [6.396,-0.24,-0.55],
      [6.008,-2.698,-0.55],
      [-6.112,-1.112,-0.55],
      [-6.022,-0.691,-0.55],
      [-4.555,-1.003,-0.55],
      [-4.381,-0.177,-0.55],
      [-5.847,0.133,-0.55],
      [4.089,1.445,13.26],
      [-5.255,2.914,13.359],
      [-5.847,0.133,13.362],
      [-4.381,-0.177,13.347],
      [-4.555,-1.003,13.348],
      [-6.022,-0.691,13.364],
      [3.91,0.087,13.26],
      [-6.112,-1.112,13.364],
      [6.008,-2.698,13.236],
      [6.396,-0.24,13.234],
    ],
    faces: [
      [8,1,2],
      [2,3,4],
      [5,6,7],
      [8,9,0],
      [7,2,4],
      [4,5,7],
      [1,8,0],
      [2,7,8],
      [0,11,10],
      [10,1,0],
      [11,0,9],
      [9,12,11],
      [13,9,8],
      [9,13,12],
      [13,8,7],
      [7,14,13],
      [6,15,14],
      [14,7,6],
      [1,10,16],
      [16,2,1],
      [15,6,5],
      [5,17,15],
      [18,5,4],
      [5,18,17],
      [2,16,19],
      [19,3,2],
      [3,19,4],
      [18,4,19],
      [14,15,17],
      [11,12,13],
      [16,10,13],
      [18,19,16],
      [14,17,18],
      [11,13,10],
      [14,18,16],
      [16,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.255,2.901],[-5.848,0.12]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.35,0.72],[4.69,6.75,0.58],[7.94,10.0,0.58],[10.9,12.96,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.32,
    sill: true,
    ledge: 4.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelgracht-61-amsterdam",
  name: "Vijzelgracht 61 (Amsterdam)",
  description: "Vijzelgracht 61 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01166/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005291?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
