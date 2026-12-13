// Pand 12182705 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182705",
  origin: [122038.09,487216.76],
  groundHeight: 44.254,
  groundSamplePoints: [[1.783,1.946],[2.308,1.463],[1.258,2.429],[2.494,2.719]],
  groundNapM: 1.264,
  parts: [
  {
    vertices: [
      [-1.923,0.027,-0.55],
      [-0.182,1.919,-0.55],
      [1.917,-0.014,-0.55],
      [0.21,-1.937,-0.55],
      [-0.946,-0.872,-0.55],
      [0.408,-1.714,-0.55],
      [0.408,-1.714,13.036],
      [0.408,-1.714,3.501],
      [-0.946,-0.872,3.511],
      [-0.946,-0.872,12.968],
      [1.917,-0.014,3.369],
      [0.21,-1.937,12.963],
      [-0.182,1.919,3.356],
      [-1.923,0.027,3.505],
    ],
    faces: [
      [4,0,1],
      [4,2,5],
      [5,3,4],
      [2,4,1],
      [8,9,7],
      [6,7,9],
      [2,10,5],
      [7,5,10],
      [7,6,11],
      [3,5,7],
      [7,11,3],
      [8,4,3],
      [8,11,9],
      [11,8,3],
      [1,12,2],
      [10,2,12],
      [12,1,0],
      [0,13,12],
      [13,0,4],
      [4,8,13],
      [11,6,9],
      [10,12,8],
      [8,7,10],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.918,-0.013],[-0.181,1.919]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.71,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182705-amsterdam",
  name: "Pand 12182705 (Amsterdam)",
  description: "Pand 12182705 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
