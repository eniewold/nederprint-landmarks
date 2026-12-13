// Pand 12251814 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251814",
  origin: [121645.23,486615.27],
  groundHeight: 44.136,
  groundSamplePoints: [[-8.484,-0.493],[-8.585,1.026],[-8.383,-2.011],[-9.532,-0.562]],
  groundNapM: 1.146,
  parts: [
  {
    vertices: [
      [6.914,3.539,3.637],
      [-7.338,2.623,3.637],
      [-6.933,-3.452,3.637],
      [-0.972,-3.056,3.637],
      [-0.928,-3.7,3.637],
      [1.42,-3.555,3.637],
      [1.376,-2.9,3.637],
      [7.35,-2.506,3.637],
      [7.35,-2.506,-0.55],
      [6.914,3.539,-0.55],
      [-7.338,2.623,-0.55],
      [-6.933,-3.452,-0.55],
      [-0.972,-3.056,-0.55],
      [-0.928,-3.7,-0.55],
      [1.42,-3.555,-0.55],
      [1.376,-2.9,-0.55],
    ],
    faces: [
      [6,7,0],
      [4,5,6],
      [1,2,3],
      [6,0,3],
      [3,4,6],
      [1,3,0],
      [0,7,8],
      [8,9,0],
      [1,0,9],
      [9,10,1],
      [10,11,2],
      [2,1,10],
      [11,12,3],
      [3,2,11],
      [12,13,4],
      [4,3,12],
      [13,14,5],
      [5,4,13],
      [6,5,14],
      [14,15,6],
      [15,8,7],
      [7,6,15],
      [15,14,13],
      [12,11,10],
      [15,9,8],
      [15,13,12],
      [12,9,15],
      [9,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.339,2.634],[-6.935,-3.44]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.96,0.639]],
    depth: 0.41,
    arch: 0,
    crown: 3.6,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.935,-3.439],[7.348,-2.494]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.96,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[7.348,-2.494],[6.912,3.55]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.96,0.637]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12251814-amsterdam",
  name: "Pand 12251814 (Amsterdam)",
  description: "Pand 12251814 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001900/pano_0005_000756/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
