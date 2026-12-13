// Pand 12175992 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175992",
  origin: [121126.09,486243.02],
  groundHeight: 43.875,
  groundSamplePoints: [[3.36,-0.751],[3.258,-1.206],[3.461,-0.295],[4.385,-0.979]],
  groundNapM: 0.885,
  parts: [
  {
    vertices: [
      [-1.844,1.377,-0.55],
      [2.246,0.466,-0.55],
      [1.84,-1.356,-0.55],
      [-2.25,-0.449,-0.55],
      [2.246,0.466,2.495],
      [-1.844,1.377,2.561],
      [1.84,-1.356,4.001],
      [-2.25,-0.449,4.07],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.245,0.454],[-1.844,1.365]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175992-amsterdam",
  name: "Pand 12175992 (Amsterdam)",
  description: "Pand 12175992 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
