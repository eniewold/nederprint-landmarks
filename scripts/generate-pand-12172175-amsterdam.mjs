// Pand 12172175 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172175",
  origin: [120847.41,486981.37],
  groundHeight: 43.946,
  groundSamplePoints: [[-0.329,-3.333],[-1.354,-3.267],[0.696,-3.4],[-0.397,-4.381]],
  groundNapM: 0.956,
  parts: [
  {
    vertices: [
      [2.431,0.462,-0.55],
      [2.31,-1.415,-0.55],
      [1.856,-1.385,-0.55],
      [1.809,-2.103,-0.55],
      [-2.291,-1.837,-0.55],
      [-2.031,2.183,-0.55],
      [2.069,1.916,-0.55],
      [1.976,0.491,-0.55],
      [-2.291,-1.837,3.58],
      [1.809,-2.103,3.857],
      [1.856,-1.385,3.87],
      [1.976,0.491,3.901],
      [2.069,1.916,3.925],
      [2.431,0.462,3.932],
      [-2.031,2.183,3.648],
      [2.31,-1.415,3.9],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [7,5,6],
      [7,0,2],
      [5,7,4],
      [7,2,4],
      [8,4,3],
      [3,9,8],
      [2,10,9],
      [9,3,2],
      [6,12,11],
      [11,7,6],
      [7,11,0],
      [13,0,11],
      [8,5,4],
      [5,8,14],
      [5,14,6],
      [12,6,14],
      [10,2,1],
      [1,15,10],
      [0,13,15],
      [15,1,0],
      [8,9,10],
      [12,14,11],
      [15,13,10],
      [8,11,14],
      [11,10,13],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.292,-1.853],[1.808,-2.119]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172175-amsterdam",
  name: "Pand 12172175 (Amsterdam)",
  description: "Pand 12172175 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
