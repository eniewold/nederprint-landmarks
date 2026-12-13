// Pand 12181897 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181897",
  origin: [122168.66,487106.59],
  groundHeight: 44.83,
  groundSamplePoints: [[-1.322,1.947],[-1.874,1.571],[-0.771,2.322],[-1.913,2.815]],
  groundNapM: 1.84,
  parts: [
  {
    vertices: [
      [1.667,-0.087,-0.55],
      [-0.541,-1.587,-0.55],
      [-1.666,0.066,-0.55],
      [0.541,1.568,-0.55],
      [-0.541,-1.587,2.484],
      [1.667,-0.087,2.488],
      [0.541,1.568,2.693],
      [-1.666,0.066,2.689],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.54,1.581],[-1.666,0.08]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181897-amsterdam",
  name: "Pand 12181897 (Amsterdam)",
  description: "Pand 12181897 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
