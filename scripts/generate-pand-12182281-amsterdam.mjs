// Pand 12182281 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182281",
  origin: [121892.03,486128.87],
  groundHeight: 43.111,
  groundSamplePoints: [[-0.757,2.584],[0.772,3.037],[-2.287,2.131],[-1.055,3.591]],
  groundNapM: 0.121,
  parts: [
  {
    vertices: [
      [-3.434,0.385,-0.55],
      [2.685,2.197,-0.55],
      [3.448,-0.412,-0.55],
      [-2.753,-2.161,-0.55],
      [2.685,2.197,2.105],
      [-3.434,0.385,1.283],
      [3.448,-0.412,5.918],
      [-2.753,-2.161,5.451],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.685,2.195],[-3.433,0.384]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.95,0.658]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182281-amsterdam",
  name: "Pand 12182281 (Amsterdam)",
  description: "Pand 12182281 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
