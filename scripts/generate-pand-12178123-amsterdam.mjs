// Pand 12178123 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178123",
  origin: [121794.96,486271.87],
  groundHeight: 43.81,
  groundSamplePoints: [[-1.084,3.477],[0.089,3.831],[-2.256,3.123],[-1.387,4.482]],
  groundNapM: 0.82,
  parts: [
  {
    vertices: [
      [3.064,-1.436,-0.55],
      [-1.65,-2.902,-0.55],
      [-3.038,1.478,-0.55],
      [1.652,2.892,-0.55],
      [-1.65,-2.902,2.978],
      [3.064,-1.436,3.035],
      [1.652,2.892,3.238],
      [-3.038,1.478,3.184],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[1.651,2.892],[-3.038,1.477]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.5,0.532]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178123-amsterdam",
  name: "Pand 12178123 (Amsterdam)",
  description: "Pand 12178123 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
