// Nicolaas Witsenstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177794",
  origin: [121574.28,485793.51],
  groundHeight: 43.654,
  groundSamplePoints: [[0.396,4.333],[3.641,4.018],[-2.849,4.647],[0.497,5.378]],
  groundNapM: 0.664,
  parts: [
  {
    vertices: [
      [-6.385,1.88,-0.55],
      [-5.438,3.107,-0.55],
      [-6.263,3.191,-0.55],
      [-6.223,3.621,-0.55],
      [6.756,2.362,-0.55],
      [6.208,-3.631,-0.55],
      [-6.775,-2.336,-0.55],
      [6.756,2.362,15.421],
      [-6.223,3.621,15.595],
      [-6.263,3.191,15.596],
      [6.208,-3.631,15.442],
      [-6.385,1.88,15.601],
      [-6.775,-2.336,15.616],
      [-5.438,3.107,15.585],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [1,6,0],
      [4,1,3],
      [6,1,5],
      [3,8,7],
      [7,4,3],
      [8,3,2],
      [2,9,8],
      [4,7,5],
      [10,5,7],
      [11,0,6],
      [6,12,11],
      [10,6,5],
      [6,10,12],
      [13,2,1],
      [2,13,9],
      [13,1,0],
      [0,11,13],
      [8,9,13],
      [10,7,13],
      [11,12,13],
      [8,13,7],
      [10,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.208,-3.634],[6.756,2.36]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.34,0.634],[4.42,6.32,0.58],[7.22,9.13,0.58],[10.03,11.94,0.58],[12.84,14.75,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.39,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenstraat-1-amsterdam",
  name: "Nicolaas Witsenstraat 1 (Amsterdam)",
  description: "Nicolaas Witsenstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
