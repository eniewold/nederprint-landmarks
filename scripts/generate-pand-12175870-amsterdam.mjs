// Pand 12175870 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175870",
  origin: [121142.63,488641.89],
  groundHeight: 44.318,
  groundSamplePoints: [[-3.192,0.26],[-3.138,0.924],[-3.245,-0.404],[-4.238,0.345]],
  groundNapM: 1.328,
  parts: [
  {
    vertices: [
      [-1.421,-1.229,-0.55],
      [-1.396,-0.97,-0.55],
      [-1.931,-0.873,-0.55],
      [-1.742,1.471,-0.55],
      [1.946,1.169,-0.55],
      [1.731,-1.484,-0.55],
      [1.731,-1.484,2.863],
      [1.946,1.169,2.97],
      [-1.742,1.471,2.473],
      [-1.931,-0.873,2.379],
      [-1.396,-0.97,2.449],
      [-1.421,-1.229,2.438],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [9,2,1],
      [1,10,9],
      [11,0,5],
      [5,6,11],
      [3,8,4],
      [7,4,8],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.739,1.48],[-1.953,-1.176]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.953,-1.176],[1.735,-1.474]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175870-amsterdam",
  name: "Pand 12175870 (Amsterdam)",
  description: "Pand 12175870 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
