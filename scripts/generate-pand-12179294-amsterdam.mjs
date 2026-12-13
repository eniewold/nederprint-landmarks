// Pand 12179294 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179294",
  origin: [121392.1,486179.21],
  groundHeight: 43.955,
  groundSamplePoints: [[-0.699,-3.032],[-1.949,-2.746],[0.552,-3.319],[-0.933,-4.056]],
  groundNapM: 0.965,
  parts: [
  {
    vertices: [
      [-2.114,2.299,-0.55],
      [2.889,1.155,-0.55],
      [2.102,-2.276,-0.55],
      [-2.898,-1.132,-0.55],
      [2.889,1.155,3.033],
      [-2.114,2.299,3.061],
      [2.102,-2.276,3.092],
      [-2.898,-1.132,3.121],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.898,-1.144],[2.103,-2.289]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.41,0.558]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.889,1.142],[-2.113,2.287]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.37,0.558]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179294-amsterdam",
  name: "Pand 12179294 (Amsterdam)",
  description: "Pand 12179294 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
