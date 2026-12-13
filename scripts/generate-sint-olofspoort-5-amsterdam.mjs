// Sint Olofspoort 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178057",
  origin: [121814.3,487710.02],
  groundHeight: 45.322,
  groundSamplePoints: [[-2.345,3.708],[-3.082,3.253],[-1.607,4.163],[-2.896,4.602]],
  groundNapM: 2.332,
  parts: [
  {
    vertices: [
      [3.14,-1.723,-0.55],
      [0.097,-3.397,-0.55],
      [-3.111,1.652,-0.55],
      [-0.16,3.471,-0.55],
      [-1.45,2.676,-0.55],
      [1.357,-2.704,-0.55],
      [-0.16,3.471,10.839],
      [-1.45,2.676,13.307],
      [3.14,-1.723,10.131],
      [-3.111,1.652,10.246],
      [0.097,-3.397,11.189],
      [1.357,-2.704,13.453],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [2,9,4],
      [7,4,9],
      [9,2,1],
      [1,10,9],
      [8,5,0],
      [5,8,11],
      [10,1,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [9,11,7],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.161,3.469],[-3.111,1.649]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.66,0.58],[8.56,10.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.56,
    sill: true,
    ledge: 4.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-olofspoort-5-amsterdam",
  name: "Sint Olofspoort 5 (Amsterdam)",
  description: "Sint Olofspoort 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01843/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005018?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
