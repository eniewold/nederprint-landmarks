// Pand 12181285 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181285",
  origin: [122437.52,487176.45],
  groundHeight: 44.644,
  groundSamplePoints: [[1.623,3.014],[0.588,3.59],[2.659,2.439],[2.134,3.932]],
  groundNapM: 1.654,
  parts: [
  {
    vertices: [
      [1.017,-3.069,-0.55],
      [-3.022,-0.575,-0.55],
      [-1.104,2.971,-0.55],
      [3.039,0.669,-0.55],
      [-3.022,-0.575,3.838],
      [1.017,-3.069,3.87],
      [3.039,0.669,3.721],
      [-1.104,2.971,3.697],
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
    line: [[3.039,0.683],[-1.104,2.986]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.04,0.513]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181285-amsterdam",
  name: "Pand 12181285 (Amsterdam)",
  description: "Pand 12181285 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
