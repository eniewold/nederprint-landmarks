// Pand 12179754 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179754",
  origin: [121196.38,488036.37],
  groundHeight: 43.087,
  groundSamplePoints: [[3.072,-1.817],[3.427,-1.227],[2.716,-2.406],[3.971,-2.359]],
  groundNapM: 0.097,
  parts: [
  {
    vertices: [
      [-2.594,-0.107,-0.55],
      [-1.265,2.304,-0.55],
      [2.628,0.054,-0.55],
      [1.205,-2.304,-0.55],
      [1.044,0.969,-0.55],
      [-0.948,-1.059,-0.55],
      [-1.265,2.304,7.776],
      [-2.594,-0.107,7.716],
      [-0.948,-1.059,7.704],
      [-0.948,-1.059,8.67],
      [1.205,-2.304,8.561],
      [2.628,0.054,8.428],
      [1.044,0.969,7.76],
      [1.044,0.969,8.509],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [7,1,0],
      [1,7,6],
      [8,0,5],
      [0,8,7],
      [8,5,3],
      [8,10,9],
      [10,8,3],
      [2,11,3],
      [10,3,11],
      [12,13,11],
      [2,4,12],
      [12,11,2],
      [13,12,8],
      [8,9,13],
      [1,6,12],
      [12,4,1],
      [10,11,13],
      [13,9,10],
      [7,8,6],
      [12,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.205,-2.299],[2.626,0.059]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.52,0.72],[5.6,7.81,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179754-amsterdam",
  name: "Pand 12179754 (Amsterdam)",
  description: "Pand 12179754 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
