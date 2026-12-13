// Pieter Jacobszstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180032",
  origin: [121473.21,487207.26],
  groundHeight: 43.992,
  groundSamplePoints: [[-3.04,-6.567],[-3.774,-6.248],[-2.306,-6.886],[-3.458,-7.53]],
  groundNapM: 1.002,
  parts: [
  {
    vertices: [
      [1.031,5.961,-0.55],
      [3.959,4.666,-0.55],
      [-1.038,-5.977,-0.55],
      [-3.974,-4.703,-0.55],
      [2.81,2.219,-0.55],
      [0.551,4.938,-0.55],
      [-2.376,-5.397,-0.55],
      [1.031,5.961,2.521],
      [0.551,4.938,2.433],
      [1.172,4.19,12.092],
      [1.172,4.19,2.35],
      [0.551,4.938,10.358],
      [-3.974,-4.703,8.404],
      [2.81,2.219,2.132],
      [3.959,4.666,2.344],
      [-2.376,-5.397,11.996],
      [-1.038,-5.977,9.429],
      [2.81,2.219,8.168],
    ],
    faces: [
      [4,2,6],
      [4,3,5],
      [5,0,1],
      [3,4,6],
      [4,5,1],
      [8,0,5],
      [0,8,7],
      [8,11,10],
      [9,10,11],
      [8,5,3],
      [8,12,11],
      [12,8,3],
      [1,14,13],
      [13,4,1],
      [0,7,14],
      [14,1,0],
      [16,6,2],
      [6,16,15],
      [13,17,16],
      [2,4,13],
      [13,16,2],
      [12,3,6],
      [6,15,12],
      [10,9,17],
      [17,13,10],
      [12,9,11],
      [9,12,15],
      [15,16,17],
      [17,9,15],
      [7,8,10],
      [13,14,10],
      [7,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.971,-4.691],[-1.034,-5.966]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.14,0.72],[4.33,6.36,0.65],[7.37,9.41,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.05,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-jacobszstraat-25-amsterdam",
  name: "Pieter Jacobszstraat 25 (Amsterdam)",
  description: "Pieter Jacobszstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004375?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
