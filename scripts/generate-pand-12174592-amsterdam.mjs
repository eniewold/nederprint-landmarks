// Pand 12174592 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174592",
  origin: [120693.26,486587.94],
  groundHeight: 43.795,
  groundSamplePoints: [[1.249,1.875],[1.499,1.437],[0.999,2.312],[0.713,1.932]],
  groundNapM: 0.805,
  parts: [
  {
    vertices: [
      [-0.035,-2.278,-0.55],
      [-2.071,1.155,-0.55],
      [-0.423,2.066,-0.55],
      [0.577,0.316,-0.55],
      [1.605,0.862,-0.55],
      [2.232,-0.124,-0.55],
      [-0.035,-2.278,7.292],
      [2.232,-0.124,7.688],
      [1.605,0.862,7.563],
      [0.577,0.316,7.379],
      [-0.423,2.066,7.178],
      [-2.071,1.155,6.884],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,0,5],
      [5,7,6],
      [4,8,5],
      [7,5,8],
      [3,9,4],
      [8,4,9],
      [2,10,3],
      [9,3,10],
      [1,11,2],
      [10,2,11],
      [11,1,0],
      [0,6,11],
      [9,10,11],
      [7,8,9],
      [9,11,6],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.577,0.33],[-0.423,2.08]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.83,0.72],[4.91,6.52,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174592-amsterdam",
  name: "Pand 12174592 (Amsterdam)",
  description: "Pand 12174592 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
