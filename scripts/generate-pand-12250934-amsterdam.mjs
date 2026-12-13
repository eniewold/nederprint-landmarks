// Pand 12250934 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012250934",
  origin: [120754.92,486544.11],
  groundHeight: 43.353,
  groundSamplePoints: [[-2.932,-2.79],[-3.838,-1.809],[-2.027,-3.77],[-3.704,-3.502]],
  groundNapM: 0.363,
  parts: [
  {
    vertices: [
      [0.194,-3.537,-0.55],
      [-3.235,0.28,-0.55],
      [-3.642,-0.045,-0.55],
      [-3.751,0.073,-0.55],
      [0.133,3.827,-0.55],
      [3.753,-0.096,-0.55],
      [0.59,3.331,-0.55],
      [-3.235,0.28,7.43],
      [-3.235,0.28,3.241],
      [0.59,3.331,3.217],
      [0.59,3.331,6.999],
      [0.133,3.827,7.753],
      [-3.751,0.073,7.654],
      [-3.642,-0.045,7.476],
      [0.194,-3.537,3.23],
      [3.753,-0.096,3.207],
    ],
    faces: [
      [6,5,0],
      [1,2,3],
      [1,4,6],
      [6,0,1],
      [4,1,3],
      [10,8,9],
      [8,10,7],
      [4,11,9],
      [9,6,4],
      [10,9,11],
      [13,3,2],
      [3,13,12],
      [8,2,1],
      [8,7,13],
      [2,8,13],
      [15,0,5],
      [0,15,14],
      [3,12,4],
      [11,4,12],
      [14,1,0],
      [1,14,8],
      [6,9,15],
      [15,5,6],
      [7,10,11],
      [12,13,7],
      [7,11,12],
      [8,14,9],
      [15,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.751,0.087],[-0.13,-3.835]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.578]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12250934-amsterdam",
  name: "Pand 12250934 (Amsterdam)",
  description: "Pand 12250934 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
