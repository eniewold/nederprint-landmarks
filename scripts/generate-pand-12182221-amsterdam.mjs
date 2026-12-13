// Pand 12182221 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182221",
  origin: [121804.97,486435.79],
  groundHeight: 43.93,
  groundSamplePoints: [[1.02,-3.34],[1.996,-3.047],[0.043,-3.633],[1.321,-4.346]],
  groundNapM: 0.94,
  parts: [
  {
    vertices: [
      [2.586,-1.472,-0.55],
      [-1.319,-2.645,-0.55],
      [-2.578,1.448,-0.55],
      [1.297,2.62,-0.55],
      [-1.319,-2.645,3.037],
      [2.586,-1.472,3.047],
      [1.297,2.62,3.111],
      [-2.578,1.448,3.101],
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
    line: [[-1.321,-2.633],[2.584,-1.461]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182221-amsterdam",
  name: "Pand 12182221 (Amsterdam)",
  description: "Pand 12182221 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
