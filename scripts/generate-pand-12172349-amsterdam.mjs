// Pand 12172349 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172349",
  origin: [120840.85,486938.48],
  groundHeight: 43.571,
  groundSamplePoints: [[-2.941,0.188],[-3.009,-0.872],[-2.872,1.247],[-3.989,0.256]],
  groundNapM: 0.581,
  parts: [
  {
    vertices: [
      [-1.454,2.234,-0.55],
      [1.738,2.026,-0.55],
      [1.463,-2.21,-0.55],
      [-1.73,-2.002,-0.55],
      [1.738,2.026,2.941],
      [-1.454,2.234,2.934],
      [1.463,-2.21,2.913],
      [-1.73,-2.002,2.906],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.456,2.218],[-1.731,-2.018]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.23,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.737,2.011],[-1.456,2.218]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.25,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172349-amsterdam",
  name: "Pand 12172349 (Amsterdam)",
  description: "Pand 12172349 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
