// Pand 12182061 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182061",
  origin: [122136.36,487085.15],
  groundHeight: 44.9,
  groundSamplePoints: [[2.24,1.508],[2.52,1.094],[1.961,1.922],[3.11,2.096]],
  groundNapM: 1.91,
  parts: [
  {
    vertices: [
      [-0.556,-1.6,-0.55],
      [-1.676,0.058,-0.55],
      [0.562,1.568,-0.55],
      [1.682,-0.089,-0.55],
      [-0.556,-1.6,2.684],
      [1.682,-0.089,2.656],
      [0.562,1.568,2.895],
      [-1.676,0.058,2.923],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,6],
      [6,2,1],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.562,1.581],[-1.676,0.071]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.19,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182061-amsterdam",
  name: "Pand 12182061 (Amsterdam)",
  description: "Pand 12182061 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
