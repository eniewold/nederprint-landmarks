// Leidsekruisstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172322",
  origin: [120831.74,486330.27],
  groundHeight: 44.036,
  groundSamplePoints: [[-2.858,3.059],[-2.214,3.677],[-3.503,2.441],[-3.585,3.817]],
  groundNapM: 1.046,
  parts: [
  {
    vertices: [
      [-3.213,0.843,-0.55],
      [-0.635,3.314,-0.55],
      [3.231,-0.882,-0.55],
      [0.604,-3.303,-0.55],
      [-1.464,-1.057,-0.55],
      [1.093,1.439,-0.55],
      [-3.213,0.843,8.808],
      [-1.464,-1.057,10.473],
      [-1.464,-1.057,12.641],
      [1.093,1.439,10.967],
      [1.093,1.439,12.594],
      [0.604,-3.303,10.409],
      [-0.635,3.314,8.809],
      [3.231,-0.882,10.901],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [7,8,6],
      [6,4,7],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,5],
      [9,5,12],
      [10,9,12],
      [5,9,13],
      [13,2,5],
      [6,8,12],
      [10,12,8],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.635,3.321],[-3.213,0.849]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.67,3.55,0.72],[4.2,5.97,0.58],[6.87,8.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.55,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-3-amsterdam",
  name: "Leidsekruisstraat 3 (Amsterdam)",
  description: "Leidsekruisstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01341/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
