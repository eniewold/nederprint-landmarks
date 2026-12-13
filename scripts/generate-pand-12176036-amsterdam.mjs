// Pand 12176036 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176036",
  origin: [121110.5,488652.41],
  groundHeight: 44.406,
  groundSamplePoints: [[3.19,-0.273],[3.146,-0.777],[3.234,0.231],[4.236,-0.364]],
  groundNapM: 1.416,
  parts: [
  {
    vertices: [
      [1.931,0.843,-0.55],
      [1.755,-1.174,-0.55],
      [-1.931,-0.853,-0.55],
      [-1.756,1.164,-0.55],
      [0.705,0.95,-0.55],
      [0.477,-1.063,-0.55],
      [0.477,-1.063,2.89],
      [1.755,-1.174,2.216],
      [-1.931,-0.853,2.381],
      [0.705,0.95,2.885],
      [-1.756,1.164,2.366],
      [1.931,0.843,2.239],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [10,3,2],
      [2,8,10],
      [0,11,7],
      [7,1,0],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [6,7,9],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.757,-1.164],[1.933,0.853]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.933,0.853],[-1.753,1.173]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176036-amsterdam",
  name: "Pand 12176036 (Amsterdam)",
  description: "Pand 12176036 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
