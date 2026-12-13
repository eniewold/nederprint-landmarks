// Pand 12570974 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570974",
  origin: [121427.81,486522.11],
  groundHeight: 43.821,
  groundSamplePoints: [[-4.094,0.948],[-5.406,-4.848],[-2.782,6.745],[-5.118,1.18]],
  groundNapM: 0.831,
  parts: [
  {
    vertices: [
      [0.166,-12.207,-0.55],
      [-5.401,-10.937,-0.55],
      [-0.153,12.25,-0.55],
      [5.397,10.902,-0.55],
      [0.801,-9.404,-0.55],
      [-4.798,-8.269,-0.55],
      [-4.798,-8.269,2.638],
      [-4.798,-8.269,2.084],
      [0.801,-9.404,2.13],
      [0.801,-9.404,2.563],
      [0.166,-12.207,2.011],
      [-0.153,12.25,2.575],
      [5.397,10.902,2.501],
      [-5.401,-10.937,1.359],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [9,7,8],
      [7,9,6],
      [4,8,10],
      [10,0,4],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,12],
      [12,3,2],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [13,5,1],
      [5,13,7],
      [13,1,0],
      [0,10,13],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.153,12.243],[-5.402,-10.943]],
    margin: 0.44,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,1.9,0.672]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.166,-12.214],[5.397,10.895]],
    margin: 0.44,
    bays: 8,
    entrance: -1,
    storeys: [[0.53,1.84,0.67]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12570974-amsterdam",
  name: "Pand 12570974 (Amsterdam)",
  description: "Pand 12570974 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
