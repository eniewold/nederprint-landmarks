// Pieter Jacobszstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167907",
  origin: [121446.88,487215.23],
  groundHeight: 44.251,
  groundSamplePoints: [[-2.915,1.117],[-3.75,-1.126],[-2.08,3.359],[-3.899,1.483]],
  groundNapM: 1.261,
  parts: [
  {
    vertices: [
      [0.136,-5.031,-0.55],
      [-3.323,-3.85,-0.55],
      [0.016,5.119,-0.55],
      [3.223,3.905,-0.55],
      [-1.277,-4.549,-0.55],
      [2.127,4.32,-0.55],
      [2.127,4.32,12.131],
      [0.016,5.119,9.002],
      [3.223,3.905,10.122],
      [-3.323,-3.85,9.274],
      [-1.277,-4.549,12.268],
      [0.136,-5.031,9.707],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [7,2,1],
      [1,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.32,-3.839],[0.14,-5.02]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.25,0.72],[4.44,6.59,0.65],[7.6,9.74,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.38,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[0.02,5.13],[-3.32,-3.839]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.03,0.567],[4.22,6.16,0.567],[7.17,9.1,0.567]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-jacobszstraat-13-amsterdam",
  name: "Pieter Jacobszstraat 13 (Amsterdam)",
  description: "Pieter Jacobszstraat 13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004375?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
