// Langebrugsteeg 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168378",
  origin: [121353.53,486949.7],
  groundHeight: 44.42,
  groundSamplePoints: [[4.062,-0.192],[3.699,-2.135],[4.424,1.75],[5.094,-0.385]],
  groundNapM: 1.43,
  parts: [
  {
    vertices: [
      [-2.027,4.803,-0.55],
      [3.457,3.93,-0.55],
      [2.005,-3.84,-0.55],
      [-3.044,-5.34,-0.55],
      [3.267,2.916,-0.55],
      [2.744,0.112,-0.55],
      [-0.805,-4.676,-0.55],
      [0.895,4.338,-0.55],
      [0.895,4.338,17.157],
      [-2.027,4.803,12.449],
      [3.457,3.93,13.193],
      [3.267,2.916,13.19],
      [-3.044,-5.34,13.848],
      [2.005,-3.84,13.17],
      [2.744,0.112,13.182],
      [2.744,0.112,15.715],
      [1.233,0.965,15.693],
      [-0.805,-4.676,17.155],
      [3.267,2.916,15.721],
    ],
    faces: [
      [6,5,2],
      [0,6,3],
      [5,0,7],
      [7,1,4],
      [6,0,5],
      [5,7,4],
      [0,9,7],
      [8,7,9],
      [7,8,10],
      [10,1,7],
      [1,10,11],
      [11,4,1],
      [9,0,3],
      [3,12,9],
      [5,14,13],
      [13,2,5],
      [14,15,16],
      [12,3,6],
      [6,17,12],
      [13,6,2],
      [6,13,17],
      [11,16,18],
      [11,18,15],
      [5,4,14],
      [11,15,14],
      [11,14,4],
      [11,10,8],
      [13,14,16],
      [16,11,8],
      [17,13,16],
      [16,8,17],
      [18,16,15],
      [12,8,9],
      [8,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.041,-5.33],[2.009,-3.83]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.96,0.572],[5.04,7.33,0.572],[8.23,10.53,0.572],[11.43,13.72,0.572]],
    depth: 0.26,
    arch: 0.35,
    crown: 14.36,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.009,-3.83],[3.46,3.941]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.83,0.599],[4.91,7.1,0.58],[8.0,10.2,0.58],[11.1,13.3,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "langebrugsteeg-13-amsterdam",
  name: "Langebrugsteeg 13 (Amsterdam)",
  description: "Langebrugsteeg 13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01335/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004125?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
