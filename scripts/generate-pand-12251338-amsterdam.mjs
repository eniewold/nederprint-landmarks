// Pand 12251338 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251338",
  origin: [121810.1,487117.41],
  groundHeight: 44.858,
  groundSamplePoints: [[2.355,-0.912],[2.196,-1.325],[2.514,-0.5],[3.335,-1.29]],
  groundNapM: 1.868,
  parts: [
  {
    vertices: [
      [-1.423,-0.4,-0.55],
      [-0.785,1.249,-0.55],
      [1.415,0.4,-0.55],
      [0.777,-1.252,-0.55],
      [-0.567,-0.731,-0.55],
      [0.0,0.946,-0.55],
      [-1.423,-0.4,5.502],
      [-0.567,-0.731,2.778],
      [-0.567,-0.731,5.28],
      [0.0,0.946,3.115],
      [0.0,0.946,5.234],
      [0.777,-1.252,2.699],
      [-0.785,1.249,5.437],
      [1.415,0.4,3.032],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,8],
      [8,7,9],
      [11,4,3],
      [4,11,7],
      [12,1,0],
      [0,6,12],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [2,13,11],
      [11,3,2],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.424,-0.4],[0.777,-1.252]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12251338-amsterdam",
  name: "Pand 12251338 (Amsterdam)",
  description: "Pand 12251338 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
