// Pand 12175662 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175662",
  origin: [121213.75,486270.08],
  groundHeight: 43.893,
  groundSamplePoints: [[0.745,3.295],[2.111,2.992],[-0.622,3.599],[0.973,4.32]],
  groundNapM: 0.903,
  parts: [
  {
    vertices: [
      [-2.281,2.597,-0.55],
      [3.186,1.383,-0.55],
      [2.274,-2.573,-0.55],
      [-3.191,-1.36,-0.55],
      [3.186,1.383,3.19],
      [-2.281,2.597,3.15],
      [2.274,-2.573,3.02],
      [-3.191,-1.36,2.981],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.185,1.37],[-2.281,2.585]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.602]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175662-amsterdam",
  name: "Pand 12175662 (Amsterdam)",
  description: "Pand 12175662 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
