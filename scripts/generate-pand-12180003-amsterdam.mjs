// Pand 12180003 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180003",
  origin: [121330.13,486077.13],
  groundHeight: 43.866,
  groundSamplePoints: [[0.476,2.108],[2.034,1.757],[-1.082,2.458],[0.706,3.132]],
  groundNapM: 0.876,
  parts: [
  {
    vertices: [
      [-2.935,1.505,-0.55],
      [3.296,0.103,-0.55],
      [2.927,-1.487,-0.55],
      [-3.293,-0.088,-0.55],
      [3.296,0.103,3.121],
      [-2.935,1.505,3.026],
      [2.927,-1.487,3.516],
      [-3.293,-0.088,3.421],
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
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.296,0.09],[-2.936,1.491]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.659]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180003-amsterdam",
  name: "Pand 12180003 (Amsterdam)",
  description: "Pand 12180003 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
