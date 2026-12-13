// Pand 12175626 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175626",
  origin: [121216.75,486584.84],
  groundHeight: 43.92,
  groundSamplePoints: [[2.575,-0.579],[2.351,-1.571],[2.798,0.414],[3.599,-0.809]],
  groundNapM: 0.93,
  parts: [
  {
    vertices: [
      [-1.697,-1.698,-0.55],
      [-0.804,2.272,-0.55],
      [1.706,1.709,-0.55],
      [0.813,-2.263,-0.55],
      [-0.804,2.272,2.754],
      [-1.697,-1.698,3.017],
      [1.706,1.709,2.723],
      [0.813,-2.263,2.986],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.811,-2.268],[1.704,1.703]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175626-amsterdam",
  name: "Pand 12175626 (Amsterdam)",
  description: "Pand 12175626 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
