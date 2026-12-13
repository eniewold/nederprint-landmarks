// Pand 12182058 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182058",
  origin: [122130.57,487084.73],
  groundHeight: 44.927,
  groundSamplePoints: [[-1.95,-1.309],[-1.615,-1.806],[-2.286,-0.812],[-2.821,-1.896]],
  groundNapM: 1.937,
  parts: [
  {
    vertices: [
      [1.503,-0.445,-0.55],
      [-0.16,-1.561,-0.55],
      [-1.503,0.428,-0.55],
      [0.159,1.544,-0.55],
      [-0.16,-1.561,2.518],
      [1.503,-0.445,2.805],
      [0.159,1.544,2.785],
      [-1.503,0.428,2.498],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-1.503,0.441],[-0.16,-1.548]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182058-amsterdam",
  name: "Pand 12182058 (Amsterdam)",
  description: "Pand 12182058 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
