// Pand 12182059 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182059",
  origin: [122131.99,487082.62],
  groundHeight: 44.923,
  groundSamplePoints: [[-1.943,-1.313],[-2.321,-0.753],[-1.565,-1.873],[-2.813,-1.901]],
  groundNapM: 1.933,
  parts: [
  {
    vertices: [
      [-1.58,0.549,-0.55],
      [0.083,1.665,-0.55],
      [1.576,-0.581,-0.55],
      [-0.067,-1.69,-0.55],
      [0.083,1.665,2.808],
      [-1.58,0.549,2.552],
      [1.576,-0.581,2.79],
      [-0.067,-1.69,2.537],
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
    line: [[-1.58,0.562],[-0.068,-1.677]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182059-amsterdam",
  name: "Pand 12182059 (Amsterdam)",
  description: "Pand 12182059 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
