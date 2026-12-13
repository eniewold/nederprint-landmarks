// Pand 12181479 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181479",
  origin: [122601.48,486795.49],
  groundHeight: 43.937,
  groundSamplePoints: [[-1.658,-2.913],[-0.245,-3.721],[-3.072,-2.106],[-2.179,-3.825]],
  groundNapM: 0.947,
  parts: [
  {
    vertices: [
      [-1.835,3.345,-0.55],
      [3.821,0.114,-0.55],
      [1.836,-3.358,-0.55],
      [-3.819,-0.127,-0.55],
      [3.821,0.114,2.802],
      [-1.835,3.345,2.793],
      [1.836,-3.358,2.732],
      [-3.819,-0.127,2.723],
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
    line: [[-3.817,-0.126],[1.839,-3.356]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.05,0.666]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181479-amsterdam",
  name: "Pand 12181479 (Amsterdam)",
  description: "Pand 12181479 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
