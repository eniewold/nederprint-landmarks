// Pand 12179451 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179451",
  origin: [121401.63,485805.94],
  groundHeight: 43.934,
  groundSamplePoints: [[0.319,3.13],[1.835,2.978],[-1.197,3.283],[0.424,4.175]],
  groundNapM: 0.944,
  parts: [
  {
    vertices: [
      [-2.848,2.094,-0.55],
      [3.217,1.484,-0.55],
      [2.857,-2.094,-0.55],
      [-3.208,-1.484,-0.55],
      [3.217,1.484,2.53],
      [-2.848,2.094,2.498],
      [2.857,-2.094,2.767],
      [-3.208,-1.484,2.734],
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
    line: [[3.216,1.482],[-2.848,2.092]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.86,0.639]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.848,2.092],[-3.208,-1.486]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.856,-2.096],[3.216,1.482]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.208,-1.486],[2.856,-2.096]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.04,0.639]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179451-amsterdam",
  name: "Pand 12179451 (Amsterdam)",
  description: "Pand 12179451 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
