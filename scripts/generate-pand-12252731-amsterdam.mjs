// Pand 12252731 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252731",
  origin: [120872.07,487353.78],
  groundHeight: 44.429,
  groundSamplePoints: [[3.474,-0.206],[3.353,-2.077],[3.594,1.665],[4.522,-0.273]],
  groundNapM: 1.439,
  parts: [
  {
    vertices: [
      [-2.366,-3.623,-0.55],
      [-1.874,3.911,-0.55],
      [2.037,3.659,-0.55],
      [2.031,3.529,-0.55],
      [2.359,3.502,-0.55],
      [1.887,-3.847,-0.55],
      [-2.366,-3.623,3.212],
      [1.887,-3.847,3.18],
      [2.359,3.502,3.149],
      [2.031,3.529,3.151],
      [2.037,3.659,3.151],
      [-1.874,3.911,3.181],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,0,5],
      [0,7,6],
      [4,8,5],
      [7,5,8],
      [3,9,8],
      [8,4,3],
      [2,10,9],
      [9,3,2],
      [1,11,10],
      [10,2,1],
      [11,1,0],
      [0,6,11],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.886,-3.862],[2.367,3.623]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.48,0.574]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.367,3.623],[-1.875,3.896]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.366,-3.637],[1.886,-3.862]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.51,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12252731-amsterdam",
  name: "Pand 12252731 (Amsterdam)",
  description: "Pand 12252731 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
