// Pand 12178706 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178706",
  origin: [121694.5,486243.31],
  groundHeight: 44.486,
  groundSamplePoints: [[-0.643,3.09],[0.948,3.432],[-2.233,2.748],[-0.864,4.116]],
  groundNapM: 1.496,
  parts: [
  {
    vertices: [
      [-3.54,1.087,-0.55],
      [2.822,2.454,-0.55],
      [3.54,-1.124,-0.55],
      [-2.875,-2.421,-0.55],
      [0.627,1.982,-0.55],
      [1.976,-1.44,-0.55],
      [2.822,2.454,5.879],
      [0.627,1.982,3.272],
      [0.627,1.982,5.195],
      [1.976,-1.44,3.172],
      [1.976,-1.44,5.631],
      [-2.875,-2.421,3.534],
      [3.54,-1.124,6.118],
      [-3.54,1.087,3.582],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [7,8,6],
      [1,4,7],
      [7,6,1],
      [8,7,9],
      [9,10,8],
      [9,3,5],
      [3,9,11],
      [1,6,2],
      [12,2,6],
      [11,0,3],
      [0,11,13],
      [9,5,2],
      [9,12,10],
      [12,9,2],
      [0,13,7],
      [7,4,0],
      [6,8,10],
      [10,12,6],
      [11,9,7],
      [7,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.822,2.454],[-3.54,1.086]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.666]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.54,1.086],[-2.876,-2.422]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.85,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.539,-1.124],[2.822,2.454]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.98,0.72],[4.06,5.18,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178706-amsterdam",
  name: "Pand 12178706 (Amsterdam)",
  description: "Pand 12178706 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
