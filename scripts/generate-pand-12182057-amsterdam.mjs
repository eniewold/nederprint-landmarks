// Pand 12182057 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182057",
  origin: [122129.23,487086.72],
  groundHeight: 45.007,
  groundSamplePoints: [[1.946,1.318],[1.611,1.815],[2.282,0.821],[2.817,1.906]],
  groundNapM: 2.017,
  parts: [
  {
    vertices: [
      [1.499,-0.446,-0.55],
      [-0.163,-1.562,-0.55],
      [-1.505,0.427,-0.55],
      [0.156,1.544,-0.55],
      [-0.163,-1.562,2.435],
      [1.499,-0.446,2.714],
      [0.156,1.544,2.716],
      [-1.505,0.427,2.437],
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
    line: [[1.499,-0.432],[0.156,1.557]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.0,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182057-amsterdam",
  name: "Pand 12182057 (Amsterdam)",
  description: "Pand 12182057 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
