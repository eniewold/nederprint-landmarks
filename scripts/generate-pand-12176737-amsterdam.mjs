// Pand 12176737 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176737",
  origin: [120854.7,487098.36],
  groundHeight: 44.166,
  groundSamplePoints: [[3.703,-0.504],[3.77,0.504],[3.637,-1.512],[4.751,-0.573]],
  groundNapM: 1.176,
  parts: [
  {
    vertices: [
      [1.696,2.211,-0.55],
      [2.489,1.616,-0.55],
      [2.224,-2.416,-0.55],
      [1.359,-2.899,-0.55],
      [1.265,-4.332,-0.55],
      [-2.301,-4.095,-0.55],
      [-1.735,4.454,-0.55],
      [1.83,4.217,-0.55],
      [-2.301,-4.095,3.758],
      [1.265,-4.332,3.774],
      [1.359,-2.899,3.777],
      [2.489,1.616,3.791],
      [1.696,2.211,3.788],
      [-1.735,4.454,3.776],
      [1.83,4.217,3.793],
      [2.224,-2.416,3.782],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,0,5],
      [0,3,5],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [0,12,1],
      [11,1,12],
      [8,6,5],
      [6,8,13],
      [6,13,7],
      [14,7,13],
      [10,3,2],
      [2,15,10],
      [1,11,15],
      [15,2,1],
      [7,14,12],
      [12,0,7],
      [15,11,10],
      [8,9,10],
      [14,13,12],
      [12,10,11],
      [8,12,13],
      [8,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.829,4.202],[-1.736,4.438]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.1,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176737-amsterdam",
  name: "Pand 12176737 (Amsterdam)",
  description: "Pand 12176737 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
