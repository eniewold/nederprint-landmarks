// Pand 12172518 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172518",
  origin: [120690.06,488288.69],
  groundHeight: 43.471,
  groundSamplePoints: [[0.694,-2.739],[1.208,-2.609],[0.181,-2.869],[0.952,-3.757]],
  groundNapM: 0.481,
  parts: [
  {
    vertices: [
      [1.39,-1.159,-0.55],
      [-0.665,-1.68,-0.55],
      [-1.389,1.178,-0.55],
      [0.666,1.699,-0.55],
      [-0.665,-1.68,2.342],
      [1.39,-1.159,2.364],
      [0.666,1.699,2.467],
      [-1.389,1.178,2.445],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.665,1.689],[-1.39,1.168]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172518-amsterdam",
  name: "Pand 12172518 (Amsterdam)",
  description: "Pand 12172518 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
