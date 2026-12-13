// Pand 12175691 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175691",
  origin: [121078.1,487843.24],
  groundHeight: 44.298,
  groundSamplePoints: [[1.218,2.127],[0.567,2.499],[1.869,1.755],[1.739,3.039]],
  groundNapM: 1.308,
  parts: [
  {
    vertices: [
      [0.759,-1.692,-0.55],
      [-1.845,-0.204,-0.55],
      [-0.754,1.705,-0.55],
      [1.85,0.218,-0.55],
      [-1.845,-0.204,2.283],
      [0.759,-1.692,2.617],
      [1.85,0.218,2.477],
      [-0.754,1.705,2.143],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.759,-1.699],[1.85,0.211]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175691-amsterdam",
  name: "Pand 12175691 (Amsterdam)",
  description: "Pand 12175691 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
