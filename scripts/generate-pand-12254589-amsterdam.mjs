// Pand 12254589 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254589",
  origin: [120862.52,486266.32],
  groundHeight: 44.071,
  groundSamplePoints: [[-2.984,-3.179],[-4.195,-1.862],[-1.772,-4.497],[-3.757,-3.89]],
  groundNapM: 1.081,
  parts: [
  {
    vertices: [
      [3.848,-1.765,-0.55],
      [0.432,-4.906,-0.55],
      [-4.413,0.362,-0.55],
      [0.602,4.977,-0.55],
      [2.525,2.886,-0.55],
      [2.382,-0.173,-0.55],
      [2.525,2.886,2.534],
      [0.602,4.977,2.603],
      [-4.413,0.362,2.791],
      [0.432,-4.906,2.617],
      [2.382,-0.173,2.541],
      [3.848,-1.765,2.489],
    ],
    faces: [
      [5,1,2],
      [2,3,4],
      [1,5,0],
      [2,4,5],
      [3,7,6],
      [6,4,3],
      [2,8,7],
      [7,3,2],
      [9,2,1],
      [2,9,8],
      [4,6,5],
      [10,5,6],
      [5,10,11],
      [11,0,5],
      [11,1,0],
      [1,11,9],
      [7,8,6],
      [10,6,8],
      [9,11,10],
      [9,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.413,0.369],[0.433,-4.9]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.96,0.701]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.383,-0.166],[2.526,2.892]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254589-amsterdam",
  name: "Pand 12254589 (Amsterdam)",
  description: "Pand 12254589 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
