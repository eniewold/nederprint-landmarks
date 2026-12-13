// Pand 12173340 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173340",
  origin: [120573.24,487604.51],
  groundHeight: 43.414,
  groundSamplePoints: [[3.072,1.102],[3.493,-0.073],[2.651,2.276],[4.061,1.456]],
  groundNapM: 0.424,
  parts: [
  {
    vertices: [
      [-2.639,1.694,-0.55],
      [0.962,2.986,-0.55],
      [2.647,-1.714,-0.55],
      [-0.959,-3.008,-0.55],
      [1.642,1.09,-0.55],
      [-1.971,-0.177,-0.55],
      [0.962,2.986,5.961],
      [-2.639,1.694,6.013],
      [-1.971,-0.177,9.329],
      [1.642,1.09,9.323],
      [-0.959,-3.008,4.644],
      [2.647,-1.714,4.685],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [1,6,4],
      [9,4,6],
      [10,5,3],
      [5,10,8],
      [10,3,2],
      [2,11,10],
      [4,9,11],
      [11,2,4],
      [7,8,6],
      [9,6,8],
      [10,9,8],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.644,-1.703],[0.959,2.995]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.24,0.543],[4.32,5.59,0.543]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.963,-2.998],[2.644,-1.703]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.82,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173340-amsterdam",
  name: "Pand 12173340 (Amsterdam)",
  description: "Pand 12173340 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
