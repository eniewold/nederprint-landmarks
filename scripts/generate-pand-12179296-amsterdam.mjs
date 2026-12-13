// Pand 12179296 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179296",
  origin: [121423.26,486171.5],
  groundHeight: 43.536,
  groundSamplePoints: [[-0.819,-3.562],[-1.989,-3.294],[0.351,-3.83],[-1.053,-4.585]],
  groundNapM: 0.546,
  parts: [
  {
    vertices: [
      [-1.827,2.799,-0.55],
      [2.854,1.727,-0.55],
      [1.822,-2.77,-0.55],
      [-2.859,-1.698,-0.55],
      [2.854,1.727,3.218],
      [-1.827,2.799,3.182],
      [1.822,-2.77,5.121],
      [-2.859,-1.698,5.085],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.858,-1.71],[1.823,-2.782]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.31,0.521]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.854,1.714],[-1.827,2.787]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.73,0.521]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179296-amsterdam",
  name: "Pand 12179296 (Amsterdam)",
  description: "Pand 12179296 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
