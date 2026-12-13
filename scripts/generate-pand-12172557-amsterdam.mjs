// Pand 12172557 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172557",
  origin: [120695.93,488290.18],
  groundHeight: 43.45,
  groundSamplePoints: [[0.699,-2.74],[0.214,-2.863],[1.183,-2.617],[0.956,-3.758]],
  groundNapM: 0.46,
  parts: [
  {
    vertices: [
      [-1.327,1.193,-0.55],
      [0.611,1.684,-0.55],
      [1.337,-1.175,-0.55],
      [-0.601,-1.666,-0.55],
      [0.611,1.684,2.574],
      [-1.327,1.193,2.561],
      [1.337,-1.175,2.447],
      [-0.601,-1.666,2.435],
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
    line: [[-1.327,1.182],[-0.602,-1.677]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172557-amsterdam",
  name: "Pand 12172557 (Amsterdam)",
  description: "Pand 12172557 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
