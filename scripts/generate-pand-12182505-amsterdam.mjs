// Pand 12182505 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182505",
  origin: [121811.08,487119.76],
  groundHeight: 44.862,
  groundSamplePoints: [[2.424,-0.94],[2.125,-1.714],[2.723,-0.166],[3.403,-1.319]],
  groundNapM: 1.872,
  parts: [
  {
    vertices: [
      [-0.569,1.996,-0.55],
      [1.763,1.095,-0.55],
      [0.567,-2.002,-0.55],
      [-1.765,-1.101,-0.55],
      [-0.973,-1.407,-0.55],
      [0.326,1.651,-0.55],
      [0.326,1.651,5.361],
      [0.326,1.651,3.258],
      [-0.569,1.996,5.535],
      [1.763,1.095,3.106],
      [-1.765,-1.101,5.579],
      [-0.973,-1.407,3.225],
      [-0.973,-1.407,5.425],
      [0.567,-2.002,3.062],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [8,0,3],
      [3,10,8],
      [11,3,4],
      [11,12,10],
      [3,11,10],
      [1,9,13],
      [13,2,1],
      [13,4,2],
      [4,13,11],
      [7,6,11],
      [12,11,6],
      [8,10,12],
      [12,6,8],
      [13,9,7],
      [7,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.566,-2.002],[1.763,1.095]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.44,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182505-amsterdam",
  name: "Pand 12182505 (Amsterdam)",
  description: "Pand 12182505 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
