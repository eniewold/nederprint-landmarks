// Pieter Jacobszstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180031",
  origin: [121475.37,487203.9],
  groundHeight: 43.969,
  groundSamplePoints: [[2.875,-1.254],[2.135,-2.93],[3.616,0.422],[3.836,-1.678]],
  groundNapM: 0.979,
  parts: [
  {
    vertices: [
      [-0.037,4.115,-0.55],
      [3.118,2.633,-0.55],
      [0.155,-4.072,-0.55],
      [-3.198,-2.617,-0.55],
      [2.102,0.333,-0.55],
      [-0.974,2.12,-0.55],
      [3.118,2.633,10.133],
      [-0.037,4.115,10.294],
      [-0.974,2.12,8.967],
      [-0.974,2.12,10.287],
      [2.102,0.333,9.012],
      [2.102,0.333,10.122],
      [-3.198,-2.617,9.053],
      [0.155,-4.072,9.092],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [8,5,3],
      [3,12,8],
      [12,3,2],
      [2,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.194,-2.606],[0.159,-4.06]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.68,0.65],[6.69,8.38,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.02,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-jacobszstraat-27-amsterdam",
  name: "Pieter Jacobszstraat 27 (Amsterdam)",
  description: "Pieter Jacobszstraat 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004375?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
