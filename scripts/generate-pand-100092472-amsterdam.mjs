// Pand 100092472 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092472",
  origin: [121074.9,486246.87],
  groundHeight: 43.975,
  groundSamplePoints: [[0.542,2.417],[-0.732,2.701],[1.817,2.134],[0.77,3.442]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [2.308,-1.675,-0.55],
      [-2.789,-0.541,-0.55],
      [-2.301,1.66,-0.55],
      [2.799,0.528,-0.55],
      [-2.541,0.578,-0.55],
      [2.536,-0.652,-0.55],
      [2.536,-0.652,2.826],
      [2.799,0.528,2.168],
      [-2.301,1.66,2.281],
      [-2.541,0.578,2.884],
      [-2.789,-0.541,2.492],
      [2.308,-1.675,2.468],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [3,7,5],
      [6,5,7],
      [2,8,7],
      [7,3,2],
      [8,2,4],
      [4,9,8],
      [11,1,0],
      [1,11,10],
      [5,6,11],
      [11,0,5],
      [10,4,1],
      [4,10,9],
      [10,11,6],
      [6,9,10],
      [7,8,9],
      [9,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.799,0.533],[-2.3,1.666]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.8,0.567]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092472-amsterdam",
  name: "Pand 100092472 (Amsterdam)",
  description: "Pand 100092472 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
