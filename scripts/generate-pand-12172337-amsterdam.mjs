// Pand 12172337 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172337",
  origin: [120836.08,486799.61],
  groundHeight: 44.233,
  groundSamplePoints: [[-3.295,0.193],[-3.181,2.142],[-3.409,-1.757],[-4.343,0.254]],
  groundNapM: 1.243,
  parts: [
  {
    vertices: [
      [1.693,-4.041,-0.55],
      [-2.176,-3.801,-0.55],
      [-1.719,3.998,-0.55],
      [2.191,3.755,-0.55],
      [-2.176,-3.801,2.962],
      [1.693,-4.041,2.931],
      [2.191,3.755,3.088],
      [-1.719,3.998,3.119],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.719,4.013],[-2.176,-3.786]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.31,0.593]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.693,-4.026],[2.191,3.77]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.29,0.593]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.176,-3.786],[1.693,-4.026]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172337-amsterdam",
  name: "Pand 12172337 (Amsterdam)",
  description: "Pand 12172337 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
