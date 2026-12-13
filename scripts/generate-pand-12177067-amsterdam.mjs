// Pand 12177067 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177067",
  origin: [120736.42,488786.32],
  groundHeight: 44.599,
  groundSamplePoints: [[-2.387,-2.439],[-1.132,-1.954],[-0.406,-2.377],[-1.859,-1.532]],
  groundNapM: 1.609,
  parts: [
  {
    vertices: [
      [-1.906,0.061,-0.55],
      [-0.997,1.654,-0.55],
      [1.916,-0.072,-0.55],
      [1.001,-1.63,-0.55],
      [-0.997,1.654,2.709],
      [-1.906,0.061,2.689],
      [1.916,-0.072,2.72],
      [1.001,-1.63,2.699],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.907,0.058],[1.0,-1.633]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177067-amsterdam",
  name: "Pand 12177067 (Amsterdam)",
  description: "Pand 12177067 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
