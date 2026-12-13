// Egelantiersstraat 101 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170164",
  origin: [120526.84,487723.09],
  groundHeight: 43.451,
  groundSamplePoints: [[-1.677,4.72],[-5.384,3.462],[2.03,5.978],[-2.015,5.714]],
  groundNapM: 0.461,
  parts: [
  {
    vertices: [
      [6.138,6.047,-0.55],
      [8.007,0.629,-0.55],
      [7.944,0.607,-0.55],
      [8.504,-1.018,-0.55],
      [-6.05,-6.037,-0.55],
      [-8.653,0.916,-0.55],
      [-8.583,0.918,-0.55],
      [6.414,5.249,-0.55],
      [6.702,4.414,-0.55],
      [-8.03,-0.75,-0.55],
      [-8.349,0.103,-0.55],
      [-8.583,0.918,8.789],
      [-8.653,0.916,8.74],
      [6.138,6.047,8.802],
      [-8.349,0.103,10.808],
      [-8.03,-0.75,9.161],
      [-6.05,-6.037,9.082],
      [8.504,-1.018,9.133],
      [7.944,0.607,9.157],
      [8.007,0.629,9.157],
      [6.702,4.414,9.213],
      [6.414,5.249,10.813],
    ],
    faces: [
      [9,7,8],
      [8,1,2],
      [2,3,4],
      [7,10,6],
      [10,5,6],
      [7,6,0],
      [9,2,4],
      [10,7,9],
      [9,8,2],
      [5,12,6],
      [11,6,12],
      [6,11,0],
      [13,0,11],
      [15,10,9],
      [10,15,14],
      [16,9,4],
      [9,16,15],
      [12,5,10],
      [10,14,12],
      [16,4,3],
      [3,17,16],
      [2,18,17],
      [17,3,2],
      [18,2,1],
      [1,19,18],
      [8,20,19],
      [19,1,8],
      [7,21,20],
      [20,8,7],
      [0,13,7],
      [21,7,13],
      [18,19,20],
      [16,17,18],
      [20,15,18],
      [16,18,15],
      [15,21,14],
      [21,15,20],
      [11,12,14],
      [21,13,14],
      [11,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.17,5.957],[-8.657,0.926]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.59,0.555],[4.67,6.56,0.555],[7.46,9.35,0.555]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.99,
    sill: true,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-101-amsterdam",
  name: "Egelantiersstraat 101 (Amsterdam)",
  description: "Egelantiersstraat 101 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 7 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00837/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
