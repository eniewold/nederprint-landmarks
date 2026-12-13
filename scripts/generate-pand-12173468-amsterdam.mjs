// Pand 12173468 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173468",
  origin: [120792.32,488495.35],
  groundHeight: 44.023,
  groundSamplePoints: [[2.298,2.489],[1.25,3.458],[3.346,1.519],[3.011,3.259]],
  groundNapM: 1.033,
  parts: [
  {
    vertices: [
      [-3.481,0.451,-0.55],
      [-0.713,3.441,-0.55],
      [3.478,-0.439,-0.55],
      [0.715,-3.428,-0.55],
      [-1.923,-0.989,-0.55],
      [0.609,2.216,-0.55],
      [-3.481,0.451,6.199],
      [-1.923,-0.989,4.234],
      [-0.713,3.441,6.105],
      [0.609,2.216,4.435],
      [0.715,-3.428,4.549],
      [3.478,-0.439,4.778],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [0,7,6],
      [8,1,0],
      [0,6,8],
      [1,8,9],
      [9,5,1],
      [7,4,3],
      [3,10,7],
      [2,11,10],
      [10,3,2],
      [5,9,2],
      [11,2,9],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.478,-0.442],[-0.715,3.437]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.95,0.611]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173468-amsterdam",
  name: "Pand 12173468 (Amsterdam)",
  description: "Pand 12173468 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
