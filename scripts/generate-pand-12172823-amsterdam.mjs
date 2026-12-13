// Pand 12172823 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172823",
  origin: [120935.71,486196.07],
  groundHeight: 43.94,
  groundSamplePoints: [[1.528,1.418],[0.717,2.293],[2.338,0.543],[2.298,2.132]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [2.158,-1.256,-0.55],
      [1.079,-2.256,-0.55],
      [-2.163,1.244,-0.55],
      [-1.085,2.244,-0.55],
      [1.079,-2.256,3.264],
      [2.158,-1.256,3.225],
      [-1.085,2.244,3.171],
      [-2.163,1.244,3.211],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.159,-1.249],[-1.084,2.25]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.52,0.517]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172823-amsterdam",
  name: "Pand 12172823 (Amsterdam)",
  description: "Pand 12172823 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
