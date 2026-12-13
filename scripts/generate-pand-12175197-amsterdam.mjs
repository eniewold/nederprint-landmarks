// Pand 12175197 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175197",
  origin: [121341.53,488219.9],
  groundHeight: 45.043,
  groundSamplePoints: [[-1.154,-2.136],[-0.665,-2.401],[-1.644,-1.87],[-1.655,-3.059]],
  groundNapM: 2.053,
  parts: [
  {
    vertices: [
      [-0.466,1.464,-0.55],
      [1.492,0.403,-0.55],
      [0.468,-1.485,-0.55],
      [-1.49,-0.425,-0.55],
      [1.492,0.403,2.83],
      [-0.466,1.464,3.371],
      [0.468,-1.485,2.993],
      [-1.49,-0.425,3.534],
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
    line: [[-1.491,-0.418],[0.468,-1.479]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.46,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175197-amsterdam",
  name: "Pand 12175197 (Amsterdam)",
  description: "Pand 12175197 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
