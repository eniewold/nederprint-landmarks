// Korte Lijnbaanssteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175195",
  origin: [121310.66,487671.64],
  groundHeight: 43.903,
  groundSamplePoints: [[2.426,3.004],[1.719,3.507],[3.134,2.502],[3.035,3.861]],
  groundNapM: 0.913,
  parts: [
  {
    vertices: [
      [0.231,2.894,-0.55],
      [3.06,0.883,-0.55],
      [-0.242,-2.951,-0.55],
      [-3.038,-0.901,-0.55],
      [-1.344,-2.143,-0.55],
      [2.452,0.178,-0.55],
      [2.452,0.178,12.731],
      [2.452,0.178,10.645],
      [-1.344,-2.143,10.928],
      [-1.344,-2.143,12.908],
      [0.231,2.894,10.815],
      [-3.038,-0.901,11.057],
      [3.06,0.883,10.6],
      [-0.242,-2.951,12.774],
    ],
    faces: [
      [4,3,0],
      [0,1,5],
      [5,2,4],
      [4,0,5],
      [8,9,6],
      [6,7,8],
      [10,0,3],
      [3,11,10],
      [8,3,4],
      [3,8,11],
      [0,10,12],
      [12,1,0],
      [1,12,5],
      [7,5,12],
      [7,6,13],
      [2,5,7],
      [7,13,2],
      [8,4,2],
      [8,13,9],
      [13,8,2],
      [11,8,10],
      [12,10,7],
      [7,10,8],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.059,0.899],[0.23,2.909]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.86,0.72],[4.94,7.02,0.58],[7.92,9.99,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.63,
    sill: true,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-lijnbaanssteeg-1-amsterdam",
  name: "Korte Lijnbaanssteeg 1 (Amsterdam)",
  description: "Korte Lijnbaanssteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004080?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
