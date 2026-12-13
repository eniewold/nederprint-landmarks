// Pand 12174628 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174628",
  origin: [120431.28,487723.46],
  groundHeight: 43.748,
  groundSamplePoints: [[1.338,-3.849],[0.432,-4.165],[2.245,-3.533],[1.684,-4.84]],
  groundNapM: 0.758,
  parts: [
  {
    vertices: [
      [2.71,-1.952,-0.55],
      [-0.916,-3.217,-0.55],
      [-2.709,1.932,-0.55],
      [0.921,3.182,-0.55],
      [2.339,-0.887,-0.55],
      [-1.308,-2.09,-0.55],
      [-1.985,-0.146,-0.55],
      [1.661,1.058,-0.55],
      [1.661,1.058,8.02],
      [0.921,3.182,5.301],
      [-2.709,1.932,5.364],
      [-1.985,-0.146,8.024],
      [2.339,-0.887,5.769],
      [-1.308,-2.09,5.774],
      [-0.916,-3.217,5.699],
      [2.71,-1.952,5.698],
    ],
    faces: [
      [4,0,1],
      [6,2,3],
      [5,4,1],
      [7,6,3],
      [4,5,7],
      [6,7,5],
      [3,9,7],
      [8,7,9],
      [10,2,6],
      [6,11,10],
      [2,10,9],
      [9,3,2],
      [7,8,12],
      [12,4,7],
      [14,5,1],
      [5,14,13],
      [15,1,0],
      [1,15,14],
      [13,6,5],
      [6,13,11],
      [4,12,15],
      [15,0,4],
      [11,8,9],
      [9,10,11],
      [8,13,12],
      [13,8,11],
      [13,14,12],
      [15,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.919,-3.206],[2.707,-1.942]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.9,0.72],[3.95,5.05,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.917,3.193],[-2.713,1.943]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.04,0.72],[4.12,5.26,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174628-amsterdam",
  name: "Pand 12174628 (Amsterdam)",
  description: "Pand 12174628 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_000970/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
