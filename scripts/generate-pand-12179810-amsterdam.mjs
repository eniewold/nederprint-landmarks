// Pand 12179810 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179810",
  origin: [121280.3,485935.99],
  groundHeight: 43.676,
  groundSamplePoints: [[-0.226,-2.283],[-1.353,-2.157],[0.901,-2.408],[-0.343,-3.326]],
  groundNapM: 0.686,
  parts: [
  {
    vertices: [
      [2.177,-1.178,-0.55],
      [-2.331,-0.677,-0.55],
      [-2.103,1.254,-0.55],
      [2.378,0.626,-0.55],
      [-0.365,-0.895,-0.55],
      [-0.036,0.964,-0.55],
      [-0.036,0.964,4.814],
      [-2.103,1.254,3.358],
      [2.378,0.626,2.619],
      [-2.331,-0.677,3.337],
      [-0.365,-0.895,4.718],
      [2.177,-1.178,2.422],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [9,2,1],
      [2,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.331,-0.69],[2.177,-1.192]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179810-amsterdam",
  name: "Pand 12179810 (Amsterdam)",
  description: "Pand 12179810 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
