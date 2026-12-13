// Pand 12176447 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176447",
  origin: [120943.86,488403.39],
  groundHeight: 44.392,
  groundSamplePoints: [[1.798,2.027],[-0.559,4.258],[4.156,-0.204],[2.52,2.79]],
  groundNapM: 1.402,
  parts: [
  {
    vertices: [
      [-3.467,5.155,-0.55],
      [5.587,-3.411,-0.55],
      [3.609,-5.516,-0.55],
      [-0.166,-1.994,-0.55],
      [0.264,-1.303,-0.55],
      [-1.807,0.639,-0.55],
      [-2.221,0.197,-0.55],
      [-5.334,3.057,-0.55],
      [5.587,-3.411,2.805],
      [-3.467,5.155,2.746],
      [-1.807,0.639,3.746],
      [0.264,-1.303,3.753],
      [-2.221,0.197,4.023],
      [-5.334,3.057,4.031],
      [-0.166,-1.994,4.119],
      [3.609,-5.516,4.127],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [1,4,0],
      [5,7,0],
      [0,4,5],
      [0,9,1],
      [8,1,9],
      [10,5,4],
      [4,11,10],
      [5,10,6],
      [12,6,10],
      [12,7,6],
      [7,12,13],
      [11,4,3],
      [3,14,11],
      [14,3,2],
      [2,15,14],
      [1,8,2],
      [15,2,8],
      [9,0,7],
      [7,13,9],
      [15,8,11],
      [11,14,15],
      [13,12,10],
      [9,11,8],
      [9,13,10],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.608,-5.519],[5.586,-3.415]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.47,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176447-amsterdam",
  name: "Pand 12176447 (Amsterdam)",
  description: "Pand 12176447 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
