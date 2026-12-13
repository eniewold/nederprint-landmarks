// Pand 12174575 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174575",
  origin: [120732.93,486568.69],
  groundHeight: 43.897,
  groundSamplePoints: [[-2.246,-2.13],[-3.15,-1.149],[-1.343,-3.111],[-3.019,-2.841]],
  groundNapM: 0.907,
  parts: [
  {
    vertices: [
      [-3.061,0.733,-0.55],
      [-0.55,3.158,-0.55],
      [3.068,-0.761,-0.55],
      [0.555,-3.191,-0.55],
      [-1.754,1.995,-0.55],
      [1.758,-2.027,-0.55],
      [-0.55,3.158,3.224],
      [-1.754,1.995,5.001],
      [3.068,-0.761,2.924],
      [-3.061,0.733,2.998],
      [0.555,-3.191,3.011],
      [1.758,-2.027,4.857],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [7,9,11],
      [10,11,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.061,0.747],[0.554,-3.177]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.92,0.578]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.067,-0.747],[-0.551,3.173]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.86,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174575-amsterdam",
  name: "Pand 12174575 (Amsterdam)",
  description: "Pand 12174575 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
