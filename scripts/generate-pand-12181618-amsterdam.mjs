// Pand 12181618 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181618",
  origin: [122529.12,487762.67],
  groundHeight: 43.537,
  groundSamplePoints: [[0.447,-3.664],[-0.266,-3.75],[1.161,-3.577],[0.321,-2.621]],
  groundNapM: 0.547,
  parts: [
  {
    vertices: [
      [1.586,-1.114,-0.55],
      [-1.269,-1.459,-0.55],
      [-1.582,1.106,-0.55],
      [1.275,1.453,-0.55],
      [-1.269,-1.459,6.27],
      [1.586,-1.114,6.407],
      [1.275,1.453,6.057],
      [-1.582,1.106,5.92],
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
    line: [[-1.269,-1.454],[1.586,-1.108]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.24,0.72],[4.32,5.59,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181618-amsterdam",
  name: "Pand 12181618 (Amsterdam)",
  description: "Pand 12181618 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
