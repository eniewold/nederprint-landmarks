// Pand 12175871 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175871",
  origin: [121116.96,488643.98],
  groundHeight: 44.382,
  groundSamplePoints: [[-0.636,3.361],[0.193,2.234],[-0.728,2.316],[1.114,2.153]],
  groundNapM: 1.392,
  parts: [
  {
    vertices: [
      [-1.929,-0.734,-0.55],
      [-1.771,1.042,-0.55],
      [1.913,0.717,-0.55],
      [1.756,-1.061,-0.55],
      [0.736,0.821,-0.55],
      [0.404,-0.941,-0.55],
      [-1.771,1.042,2.333],
      [-1.929,-0.734,2.349],
      [0.404,-0.941,2.757],
      [1.756,-1.061,2.126],
      [0.736,0.821,2.771],
      [1.913,0.717,2.222],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [6,1,0],
      [0,7,6],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,4],
      [10,4,6],
      [2,11,9],
      [9,3,2],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [8,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.917,0.727],[-1.768,1.052]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175871-amsterdam",
  name: "Pand 12175871 (Amsterdam)",
  description: "Pand 12175871 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
