// Pand 12175530 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175530",
  origin: [121116.16,488634.91],
  groundHeight: 44.359,
  groundSamplePoints: [[-3.191,0.284],[-3.231,-0.17],[-3.151,0.739],[-4.237,0.376]],
  groundNapM: 1.369,
  parts: [
  {
    vertices: [
      [1.755,-1.08,-0.55],
      [-1.929,-0.752,-0.55],
      [-1.769,1.065,-0.55],
      [1.916,0.737,-0.55],
      [0.799,0.837,-0.55],
      [0.553,-0.973,-0.55],
      [0.553,-0.973,2.787],
      [1.755,-1.08,2.174],
      [-1.769,1.065,2.352],
      [-1.929,-0.752,2.392],
      [1.916,0.737,2.192],
      [0.799,0.837,2.761],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [7,5,0],
      [5,7,6],
      [8,2,1],
      [1,9,8],
      [9,1,5],
      [5,6,9],
      [3,10,7],
      [7,0,3],
      [4,11,10],
      [10,3,4],
      [2,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.919,0.747],[-1.766,1.075]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175530-amsterdam",
  name: "Pand 12175530 (Amsterdam)",
  description: "Pand 12175530 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
