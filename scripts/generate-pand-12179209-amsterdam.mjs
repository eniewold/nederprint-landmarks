// Pand 12179209 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179209",
  origin: [121396.93,486228.59],
  groundHeight: 44.039,
  groundSamplePoints: [[0.733,3.245],[2.181,2.917],[-0.716,3.573],[0.964,4.269]],
  groundNapM: 1.049,
  parts: [
  {
    vertices: [
      [-2.462,2.597,-0.55],
      [3.331,1.285,-0.55],
      [2.457,-2.575,-0.55],
      [-3.336,-1.265,-0.55],
      [3.331,1.285,2.674],
      [-2.462,2.597,2.745],
      [2.457,-2.575,2.58],
      [-3.336,-1.265,2.651],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[3.331,1.273],[-2.462,2.584]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.0,0.628]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179209-amsterdam",
  name: "Pand 12179209 (Amsterdam)",
  description: "Pand 12179209 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
