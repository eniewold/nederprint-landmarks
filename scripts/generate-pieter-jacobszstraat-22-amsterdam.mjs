// Pieter Jacobszstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179134",
  origin: [121441.83,487200.86],
  groundHeight: 44.199,
  groundSamplePoints: [[2.264,7.897],[1.337,8.192],[3.192,7.601],[2.582,8.897]],
  groundNapM: 1.209,
  parts: [
  {
    vertices: [
      [-0.003,7.188,-0.55],
      [1.508,6.667,-0.55],
      [3.706,6.008,-0.55],
      [0.782,-4.439,-0.55],
      [-3.064,-3.741,-0.55],
      [1.622,6.632,-0.55],
      [1.707,6.606,-0.55],
      [-1.792,-3.972,-0.55],
      [1.508,6.667,13.78],
      [-0.003,7.188,11.193],
      [3.706,6.008,10.29],
      [1.707,6.606,13.823],
      [-3.064,-3.741,11.946],
      [-1.792,-3.972,14.019],
      [1.622,6.632,13.973],
      [0.782,-4.439,9.629],
    ],
    faces: [
      [6,2,3],
      [0,7,4],
      [7,0,1],
      [7,6,3],
      [5,7,1],
      [6,7,5],
      [0,9,1],
      [8,1,9],
      [6,11,10],
      [10,2,6],
      [9,0,4],
      [4,12,9],
      [12,4,7],
      [7,13,12],
      [1,8,5],
      [14,5,8],
      [2,10,15],
      [15,3,2],
      [15,7,3],
      [7,15,13],
      [5,14,11],
      [11,6,5],
      [15,10,13],
      [14,13,11],
      [11,13,10],
      [12,14,8],
      [8,9,12],
      [14,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.71,6.02],[0.0,7.2]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.75,0.72],[3.94,5.65,0.65],[6.66,8.37,0.65],[9.38,11.09,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.73,
    sill: false,
    ledge: 3.27,
    top: {"center":1.95,"width":2.81,"peak":14.12,"eave":11.58,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-jacobszstraat-22-amsterdam",
  name: "Pieter Jacobszstraat 22 (Amsterdam)",
  description: "Pieter Jacobszstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004375?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
