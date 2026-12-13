// Pand 12175162 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175162",
  origin: [121332.28,486415.53],
  groundHeight: 44.202,
  groundSamplePoints: [[0.679,3.133],[-1.423,3.623],[2.781,2.643],[0.917,4.155]],
  groundNapM: 1.212,
  parts: [
  {
    vertices: [
      [3.785,-2.827,-0.55],
      [-4.594,-0.772,-0.55],
      [-3.829,2.804,-0.55],
      [4.577,0.843,-0.55],
      [3.872,-2.422,-0.55],
      [-3.579,-1.021,-0.55],
      [4.577,0.843,4.292],
      [-3.829,2.804,4.319],
      [-4.594,-0.772,4.33],
      [-3.579,-1.021,4.327],
      [3.872,-2.422,10.265],
      [3.872,-2.422,4.302],
      [-3.579,-1.021,10.099],
      [3.785,-2.827,10.323],
    ],
    faces: [
      [5,3,4],
      [4,0,5],
      [5,1,2],
      [3,5,2],
      [2,7,6],
      [6,3,2],
      [7,2,1],
      [1,8,7],
      [9,1,5],
      [1,9,8],
      [9,12,11],
      [10,11,12],
      [3,6,4],
      [11,4,6],
      [9,5,0],
      [9,13,12],
      [13,9,0],
      [11,10,13],
      [0,4,11],
      [11,13,0],
      [8,9,7],
      [6,7,9],
      [11,6,9],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.576,0.838],[-3.831,2.798]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.62,0.515]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.783,-2.833],[4.576,0.838]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.62,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175162-amsterdam",
  name: "Pand 12175162 (Amsterdam)",
  description: "Pand 12175162 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
