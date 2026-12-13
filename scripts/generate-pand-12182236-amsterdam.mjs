// Pand 12182236 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182236",
  origin: [121762.23,486422.89],
  groundHeight: 44.118,
  groundSamplePoints: [[1.018,-3.287],[2.79,-2.765],[-0.754,-3.81],[1.315,-4.295]],
  groundNapM: 1.128,
  parts: [
  {
    vertices: [
      [4.181,-0.96,-0.55],
      [-2.906,-3.048,-0.55],
      [-4.165,0.935,-0.55],
      [2.885,3.04,-0.55],
      [-2.906,-3.048,3.086],
      [4.181,-0.96,3.046],
      [2.885,3.04,3.067],
      [-4.165,0.935,3.106],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.908,-3.037],[4.18,-0.948]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.37,0.567]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182236-amsterdam",
  name: "Pand 12182236 (Amsterdam)",
  description: "Pand 12182236 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
