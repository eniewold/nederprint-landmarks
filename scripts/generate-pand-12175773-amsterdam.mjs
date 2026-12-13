// Pand 12175773 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175773",
  origin: [121112.5,488580.56],
  groundHeight: 44.663,
  groundSamplePoints: [[-0.258,-3.19],[-1.28,-3.107],[0.765,-3.273],[-0.343,-4.236]],
  groundNapM: 1.673,
  parts: [
  {
    vertices: [
      [-1.461,1.844,-0.55],
      [-1.455,1.966,-0.55],
      [2.207,1.667,-0.55],
      [1.894,-2.018,-0.55],
      [-2.197,-1.686,-0.55],
      [-1.906,1.888,-0.55],
      [-2.197,-1.686,2.873],
      [1.894,-2.018,2.791],
      [-1.455,1.966,2.689],
      [-1.461,1.844,2.694],
      [2.207,1.667,2.616],
      [-1.906,1.888,2.703],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,10],
      [10,2,1],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [5,11,9],
      [9,0,5],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.194,-1.678],[1.897,-2.01]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.894,2.01],[-2.194,-1.678]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.05,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.209,1.676],[-1.894,2.01]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175773-amsterdam",
  name: "Pand 12175773 (Amsterdam)",
  description: "Pand 12175773 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
