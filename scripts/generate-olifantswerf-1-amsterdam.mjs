// Olifantswerf 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180591",
  origin: [123230.44,487355.53],
  groundHeight: 44.181,
  groundSamplePoints: [[-4.052,4.016],[-4.948,3.11],[-3.155,4.923],[-4.798,4.755]],
  groundNapM: 1.191,
  parts: [
  {
    vertices: [
      [-4.884,1.264,-0.55],
      [-1.299,4.892,-0.55],
      [4.881,-1.246,-0.55],
      [1.311,-4.859,-0.55],
      [-1.299,4.892,13.755],
      [-4.884,1.264,13.766],
      [4.881,-1.246,13.82],
      [1.311,-4.859,13.83],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.299,4.881],[-4.884,1.254]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.554],[4.44,6.65,0.554],[7.66,9.86,0.554],[10.87,13.08,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 13.72,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[1.31,-4.87],[4.881,-1.257]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.26,0.552],[4.45,6.68,0.552],[7.69,9.91,0.552],[10.92,13.14,0.552]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-1-amsterdam",
  name: "Olifantswerf 1 (Amsterdam)",
  description: "Olifantswerf 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
