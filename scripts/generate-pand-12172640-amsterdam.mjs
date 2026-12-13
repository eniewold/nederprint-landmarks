// Pand 12172640 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172640",
  origin: [120797.04,488961.33],
  groundHeight: 44.515,
  groundSamplePoints: [[-0.745,-2.239],[-1.745,-1.921],[0.256,-2.557],[-1.063,-3.239]],
  groundNapM: 1.525,
  parts: [
  {
    vertices: [
      [1.666,-1.585,-0.55],
      [1.536,-1.556,-0.55],
      [-1.578,-0.542,-0.55],
      [-2.336,-0.313,-0.55],
      [-1.666,1.597,-0.55],
      [2.323,0.308,-0.55],
      [1.536,-1.556,2.689],
      [1.666,-1.585,2.691],
      [2.323,0.308,3.275],
      [-1.578,-0.542,2.738],
      [-2.336,-0.313,2.744],
      [-1.666,1.597,3.335],
    ],
    faces: [
      [5,2,4],
      [2,3,4],
      [1,5,0],
      [2,5,1],
      [6,1,0],
      [0,7,6],
      [5,8,7],
      [7,0,5],
      [6,2,1],
      [2,6,9],
      [9,3,2],
      [3,9,10],
      [4,11,8],
      [8,5,4],
      [10,4,3],
      [4,10,11],
      [7,8,6],
      [9,6,8],
      [11,10,9],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.337,-0.316],[1.665,-1.588]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.323,0.304],[-1.667,1.594]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.53,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172640-amsterdam",
  name: "Pand 12172640 (Amsterdam)",
  description: "Pand 12172640 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001900/pano_0000_000305/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
