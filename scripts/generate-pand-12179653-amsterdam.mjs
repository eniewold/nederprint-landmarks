// Pand 12179653 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179653",
  origin: [121337.57,488102.23],
  groundHeight: 44.391,
  groundSamplePoints: [[2.787,-1.903],[3.168,-1.369],[2.406,-2.438],[3.643,-2.512]],
  groundNapM: 1.401,
  parts: [
  {
    vertices: [
      [-2.332,0.034,-0.55],
      [-1.127,2.2,-0.55],
      [2.449,-0.057,-0.55],
      [0.926,-2.195,-0.55],
      [2.449,-0.057,4.642],
      [-1.127,2.2,4.719],
      [-2.332,0.034,4.646],
      [0.926,-2.195,4.57],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [6,1,0],
      [1,6,5],
      [1,5,4],
      [4,2,1],
      [7,0,3],
      [0,7,6],
      [2,4,7],
      [7,3,2],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.926,-2.19],[2.449,-0.051]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.92,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179653-amsterdam",
  name: "Pand 12179653 (Amsterdam)",
  description: "Pand 12179653 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
