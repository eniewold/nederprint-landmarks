// Brandewijnsteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181816",
  origin: [121926.55,487327.66],
  groundHeight: 44.71,
  groundSamplePoints: [[3.218,-2.939],[4.037,-2.056],[2.398,-3.822],[3.987,-3.654]],
  groundNapM: 1.72,
  parts: [
  {
    vertices: [
      [3.867,-0.256,-0.55],
      [0.589,-3.786,-0.55],
      [-3.854,0.193,-0.55],
      [-0.608,3.814,-0.55],
      [-2.158,2.084,-0.55],
      [3.094,-1.088,-0.55],
      [2.334,-1.907,-0.55],
      [-0.608,3.814,9.891],
      [-2.158,2.084,9.73],
      [-3.854,0.193,8.211],
      [0.589,-3.786,8.341],
      [3.867,-0.256,10.158],
      [3.094,-1.088,10.078],
      [-0.202,0.346,9.847],
      [-0.202,0.346,11.893],
      [0.736,1.049,9.937],
      [-2.158,2.084,11.821],
      [2.334,-1.907,11.987],
    ],
    faces: [
      [5,3,0],
      [4,6,1],
      [1,2,4],
      [3,5,4],
      [6,4,5],
      [8,3,4],
      [3,8,7],
      [9,2,1],
      [1,10,9],
      [3,7,0],
      [11,0,7],
      [0,11,12],
      [12,5,0],
      [14,15,13],
      [9,4,2],
      [8,9,16],
      [4,9,8],
      [8,16,13],
      [14,13,16],
      [6,17,10],
      [10,1,6],
      [5,12,6],
      [17,6,12],
      [12,11,15],
      [8,13,15],
      [7,15,11],
      [7,8,15],
      [10,17,14],
      [10,16,9],
      [16,10,14],
      [15,14,17],
      [17,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.589,-3.786],[3.868,-0.255]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.523],[4.55,6.36,0.523],[7.26,9.07,0.523]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.71,
    sill: true,
    ledge: 3.99,
    top: {"center":2.41,"width":3.74,"peak":12.1,"eave":9.56,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "brandewijnsteeg-4-amsterdam",
  name: "Brandewijnsteeg 4 (Amsterdam)",
  description: "Brandewijnsteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003014?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
