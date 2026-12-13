// Pand 12175775 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175775",
  origin: [121122.36,488579.72],
  groundHeight: 44.567,
  groundSamplePoints: [[-0.267,-3.188],[-0.919,-3.134],[0.385,-3.242],[-0.354,-4.235]],
  groundNapM: 1.577,
  parts: [
  {
    vertices: [
      [-1.158,1.944,-0.55],
      [1.459,1.727,-0.55],
      [1.145,-1.959,-0.55],
      [-1.462,-1.744,-0.55],
      [1.261,-0.604,-0.55],
      [-1.332,-0.163,-0.55],
      [1.459,1.727,2.644],
      [-1.158,1.944,2.667],
      [-1.332,-0.163,2.868],
      [-1.462,-1.744,2.235],
      [1.145,-1.959,2.323],
      [1.261,-0.604,2.866],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [1,6,4],
      [11,4,6],
      [9,10,11],
      [11,8,9],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.459,-1.735],[1.148,-1.951]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.154,1.952],[-1.459,-1.735]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175775-amsterdam",
  name: "Pand 12175775 (Amsterdam)",
  description: "Pand 12175775 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
