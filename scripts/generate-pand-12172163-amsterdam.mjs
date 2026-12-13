// Pand 12172163 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172163",
  origin: [120840.0,486931.56],
  groundHeight: 43.967,
  groundSamplePoints: [[3.346,-0.221],[3.189,-2.635],[3.502,2.193],[4.394,-0.289]],
  groundNapM: 0.977,
  parts: [
  {
    vertices: [
      [-1.68,4.969,-0.55],
      [2.313,4.71,-0.55],
      [1.686,-4.947,-0.55],
      [-2.305,-4.687,-0.55],
      [2.313,4.71,2.997],
      [-1.68,4.969,2.934],
      [1.686,-4.947,3.009],
      [-2.305,-4.687,2.946],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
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
    line: [[1.685,-4.962],[2.312,4.695]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.31,0.573]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.681,4.954],[-2.307,-4.703]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.26,0.573]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.307,-4.703],[1.685,-4.962]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.28,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172163-amsterdam",
  name: "Pand 12172163 (Amsterdam)",
  description: "Pand 12172163 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
