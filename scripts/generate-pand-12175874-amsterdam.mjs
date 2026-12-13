// Pand 12175874 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175874",
  origin: [121142.84,488644.53],
  groundHeight: 44.317,
  groundSamplePoints: [[-3.189,0.254],[-3.242,-0.399],[-3.136,0.907],[-4.236,0.339]],
  groundNapM: 1.327,
  parts: [
  {
    vertices: [
      [-1.951,-1.169,-0.55],
      [-1.742,1.442,-0.55],
      [1.947,1.143,-0.55],
      [1.736,-1.471,-0.55],
      [0.478,-1.368,-0.55],
      [0.474,1.262,-0.55],
      [-1.951,-1.169,2.256],
      [0.478,-1.368,2.759],
      [1.947,1.143,2.218],
      [0.474,1.262,2.892],
      [-1.742,1.442,2.434],
      [1.736,-1.471,2.183],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [6,1,0],
      [1,6,10],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [2,8,11],
      [11,3,2],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.738,1.451],[-1.949,-1.16]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.95,1.153],[-1.738,1.451]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175874-amsterdam",
  name: "Pand 12175874 (Amsterdam)",
  description: "Pand 12175874 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
