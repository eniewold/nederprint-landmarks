// Pand 100091823 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091823",
  origin: [122417.62,486231.92],
  groundHeight: 43.541,
  groundSamplePoints: [[0.957,-3.172],[1.546,-2.994],[0.368,-3.35],[1.261,-4.177]],
  groundNapM: 0.551,
  parts: [
  {
    vertices: [
      [0.604,2.242,-0.55],
      [1.742,-1.522,-0.55],
      [-0.616,-2.233,-0.55],
      [-1.752,1.532,-0.55],
      [-0.616,-2.233,2.136],
      [1.742,-1.522,2.195],
      [-1.752,1.532,2.44],
      [0.604,2.242,2.499],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.608,2.24],[-1.748,1.529]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100091823-amsterdam",
  name: "Pand 100091823 (Amsterdam)",
  description: "Pand 100091823 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
