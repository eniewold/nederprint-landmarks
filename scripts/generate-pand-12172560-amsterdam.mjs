// Pand 12172560 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172560",
  origin: [120701.81,488291.67],
  groundHeight: 43.507,
  groundSamplePoints: [[0.693,-2.741],[1.206,-2.611],[0.179,-2.871],[0.951,-3.759]],
  groundNapM: 0.517,
  parts: [
  {
    vertices: [
      [-1.39,1.177,-0.55],
      [0.663,1.698,-0.55],
      [1.389,-1.16,-0.55],
      [-0.666,-1.682,-0.55],
      [-1.39,1.177,2.519],
      [0.663,1.698,2.566],
      [1.389,-1.16,2.501],
      [-0.666,-1.682,2.454],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,4,1],
      [5,1,4],
      [1,5,6],
      [6,2,1],
      [7,0,3],
      [0,7,4],
      [7,3,2],
      [2,6,7],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.666,-1.693],[1.388,-1.172]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172560-amsterdam",
  name: "Pand 12172560 (Amsterdam)",
  description: "Pand 12172560 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
