// Rozengracht 73–75 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170154",
  origin: [120510.87,487380.65],
  groundHeight: 43.65,
  groundSamplePoints: [[2.995,-7.321],[4.338,-6.776],[1.652,-7.865],[3.39,-8.294]],
  groundNapM: 0.66,
  parts: [
  {
    vertices: [
      [-5.147,5.0,-0.55],
      [0.109,7.13,-0.55],
      [0.178,7.144,-0.55],
      [5.174,-4.993,-0.55],
      [-0.198,-7.173,-0.55],
      [-0.453,-6.575,-0.55],
      [-2.969,5.882,-0.55],
      [1.925,-6.31,-0.55],
      [0.109,7.13,10.004],
      [-2.969,5.882,13.13],
      [1.925,-6.31,13.128],
      [5.174,-4.993,9.828],
      [-5.147,5.0,10.728],
      [0.178,7.144,9.939],
      [-0.453,-6.575,10.771],
      [-0.198,-7.173,10.786],
    ],
    faces: [
      [3,1,2],
      [1,3,7],
      [7,4,5],
      [5,0,6],
      [1,7,6],
      [7,5,6],
      [6,9,8],
      [8,1,6],
      [11,7,3],
      [7,11,10],
      [0,12,6],
      [9,6,12],
      [1,8,13],
      [13,2,1],
      [12,0,5],
      [5,14,12],
      [14,5,4],
      [4,15,14],
      [2,13,11],
      [11,3,2],
      [15,4,7],
      [7,10,15],
      [9,10,8],
      [13,8,11],
      [10,11,8],
      [12,14,9],
      [10,9,14],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.178,7.157],[-5.148,5.012]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.99,0.613],[5.07,7.23,0.58],[8.13,10.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.93,
    sill: true,
    ledge: 4.51,
    top: {"center":2.87,"width":4.66,"peak":13.32,"eave":10.78,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.199,-7.159],[5.174,-4.98]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.94,0.618],[5.02,7.16,0.58],[8.06,10.19,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-7375-amsterdam",
  name: "Rozengracht 73–75 (Amsterdam)",
  description: "Rozengracht 73–75 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01425/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
