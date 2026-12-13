// Pand 12180091 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180091",
  origin: [121338.03,486191.47],
  groundHeight: 43.872,
  groundSamplePoints: [[-0.675,-2.958],[0.56,-3.241],[-1.91,-2.676],[-0.909,-3.982]],
  groundNapM: 0.882,
  parts: [
  {
    vertices: [
      [2.095,-2.196,-0.55],
      [-2.843,-1.065,-0.55],
      [-2.089,2.23,-0.55],
      [2.849,1.099,-0.55],
      [-2.843,-1.065,3.111],
      [2.095,-2.196,3.164],
      [2.849,1.099,3.153],
      [-2.089,2.23,3.1],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-2.843,-1.077],[2.096,-2.208]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.551]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.85,1.086],[-2.089,2.217]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.551]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180091-amsterdam",
  name: "Pand 12180091 (Amsterdam)",
  description: "Pand 12180091 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
