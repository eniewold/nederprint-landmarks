// Kerkstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174675",
  origin: [120743.45,486602.32],
  groundHeight: 43.692,
  groundSamplePoints: [[2.465,2.548],[1.567,3.468],[3.362,1.629],[3.216,3.282]],
  groundNapM: 0.702,
  parts: [
  {
    vertices: [
      [0.77,-2.793,-0.55],
      [0.098,-3.45,-0.55],
      [-2.861,-0.424,-0.55],
      [-2.189,0.233,-0.55],
      [-2.862,0.922,-0.55],
      [-0.297,3.429,-0.55],
      [3.294,-0.248,-0.55],
      [1.59,-1.966,-0.55],
      [3.294,-0.248,9.806],
      [-0.297,3.429,9.705],
      [-2.862,0.922,9.593],
      [-2.189,0.233,9.612],
      [-2.189,0.233,1.289],
      [1.59,-1.966,2.25],
      [1.59,-1.966,9.731],
      [-2.861,-0.424,1.16],
      [0.098,-3.45,1.17],
      [0.77,-2.793,1.3],
    ],
    faces: [
      [3,4,5],
      [3,6,7],
      [3,0,1],
      [1,2,3],
      [6,3,5],
      [0,3,7],
      [5,9,6],
      [8,6,9],
      [4,10,5],
      [9,5,10],
      [11,12,13],
      [13,14,11],
      [6,8,13],
      [13,7,6],
      [14,13,8],
      [12,4,3],
      [12,11,10],
      [4,12,10],
      [15,2,1],
      [1,16,15],
      [7,13,17],
      [17,0,7],
      [16,1,0],
      [0,17,16],
      [2,15,3],
      [12,3,15],
      [8,9,11],
      [11,14,8],
      [10,11,9],
      [17,13,12],
      [15,16,12],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.294,-0.234],[-0.297,3.444]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.46,0.559],[4.54,6.34,0.559],[7.24,9.04,0.559]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.68,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-5-amsterdam",
  name: "Kerkstraat 5 (Amsterdam)",
  description: "Kerkstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
