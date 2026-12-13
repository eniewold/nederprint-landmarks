// Pand 12174215 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174215",
  origin: [120324.44,487144.12],
  groundHeight: 44.21,
  groundSamplePoints: [[-1.782,4.349],[-0.345,4.934],[-3.22,3.764],[-2.178,5.322]],
  groundNapM: 1.22,
  parts: [
  {
    vertices: [
      [4.153,-1.92,-0.55],
      [-1.585,-4.288,-0.55],
      [-4.147,1.916,-0.55],
      [1.603,4.256,-0.55],
      [-0.773,3.29,-0.55],
      [1.564,-2.988,-0.55],
      [-0.323,-3.766,-0.55],
      [-2.804,2.463,-0.55],
      [1.603,4.256,2.824],
      [-0.773,3.29,4.251],
      [4.153,-1.92,2.602],
      [-4.147,1.916,3.279],
      [-1.585,-4.288,3.257],
      [-0.323,-3.766,3.045],
      [1.564,-2.988,4.159],
      [-2.804,2.463,3.054],
    ],
    faces: [
      [4,3,0],
      [7,5,6],
      [6,1,2],
      [5,7,4],
      [5,4,0],
      [7,6,2],
      [4,9,8],
      [8,3,4],
      [3,8,10],
      [10,0,3],
      [12,2,1],
      [2,12,11],
      [13,1,6],
      [1,13,12],
      [10,5,0],
      [5,10,14],
      [2,11,15],
      [15,7,2],
      [13,6,5],
      [5,14,13],
      [7,15,4],
      [9,4,15],
      [8,9,10],
      [14,10,9],
      [11,12,13],
      [13,15,11],
      [13,14,15],
      [9,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.601,4.269],[-4.148,1.929]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.42,0.647]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.587,-4.276],[4.152,-1.908]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.4,0.647]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174215-amsterdam",
  name: "Pand 12174215 (Amsterdam)",
  description: "Pand 12174215 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
