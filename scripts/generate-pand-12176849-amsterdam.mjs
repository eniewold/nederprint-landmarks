// Pand 12176849 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176849",
  origin: [120863.03,487226.57],
  groundHeight: 44.092,
  groundSamplePoints: [[3.215,-0.213],[3.353,1.878],[3.076,-2.304],[4.262,-0.282]],
  groundNapM: 1.102,
  parts: [
  {
    vertices: [
      [-2.152,-4.045,-0.55],
      [-1.598,4.32,-0.55],
      [2.145,4.073,-0.55],
      [1.591,-4.292,-0.55],
      [2.145,4.073,3.734],
      [-1.598,4.32,3.809],
      [-2.152,-4.045,3.72],
      [1.591,-4.292,3.645],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [1,5,4],
      [4,2,1],
      [7,0,3],
      [0,7,6],
      [2,4,7],
      [7,3,2],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.591,-4.306],[2.144,4.058]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.99,0.624]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.144,4.058],[-1.599,4.306]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.07,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176849-amsterdam",
  name: "Pand 12176849 (Amsterdam)",
  description: "Pand 12176849 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
