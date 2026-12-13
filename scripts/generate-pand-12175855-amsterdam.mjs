// Pand 12175855 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175855",
  origin: [121100.34,487875.26],
  groundHeight: 44.313,
  groundSamplePoints: [[3.52,-1.802],[2.895,-2.97],[4.145,-0.635],[4.446,-2.298]],
  groundNapM: 1.323,
  parts: [
  {
    vertices: [
      [1.295,6.41,-0.55],
      [3.917,4.918,-0.55],
      [2.782,2.934,-0.55],
      [3.268,1.852,-0.55],
      [-0.276,3.626,-0.55],
      [3.917,4.918,2.932],
      [1.295,6.41,3.008],
      [2.782,2.934,2.938],
      [3.268,1.852,2.916],
      [-0.276,3.626,3.016],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [0,6,5],
      [5,1,0],
      [1,5,2],
      [7,2,5],
      [2,7,8],
      [8,3,2],
      [8,4,3],
      [4,8,9],
      [6,0,4],
      [4,9,6],
      [7,5,6],
      [9,8,7],
      [7,6,9],
    ]
  },
  {
    vertices: [
      [-2.637,-5.388,-0.55],
      [-4.755,-4.236,-0.55],
      [-2.954,-1.115,-0.55],
      [-0.656,-3.28,-0.55],
      [-2.954,-1.115,3.03],
      [-4.755,-4.236,3.039],
      [-0.656,-3.28,2.955],
      [-2.637,-5.388,2.979],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,2,1],
      [1,5,4],
      [2,4,6],
      [6,3,2],
      [3,6,0],
      [7,0,6],
      [7,1,0],
      [1,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.782,2.934],[3.917,4.918]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175855-amsterdam",
  name: "Pand 12175855 (Amsterdam)",
  description: "Pand 12175855 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
