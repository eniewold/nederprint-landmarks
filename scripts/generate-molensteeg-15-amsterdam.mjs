// Molensteeg 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177926",
  origin: [121823.74,487408.63],
  groundHeight: 44.651,
  groundSamplePoints: [[-0.752,-3.605],[-1.838,-3.154],[0.333,-4.056],[-1.155,-4.574]],
  groundNapM: 1.661,
  parts: [
  {
    vertices: [
      [1.937,-3.256,-0.55],
      [-2.341,-1.457,-0.55],
      [-2.405,-1.452,-0.55],
      [-1.937,3.255,-0.55],
      [2.405,1.429,-0.55],
      [1.145,-2.923,-0.55],
      [-1.637,-1.752,-0.55],
      [-2.405,-1.452,8.315],
      [-2.341,-1.457,8.314],
      [-1.937,3.255,8.256],
      [2.405,1.429,8.246],
      [1.937,-3.256,8.304],
      [1.145,-2.923,8.306],
      [1.145,-2.923,3.272],
      [-1.637,-1.752,8.313],
      [-1.637,-1.752,3.194],
      [-0.392,-1.714,3.801],
      [-0.392,-1.714,8.303],
    ],
    faces: [
      [1,2,3],
      [5,4,0],
      [4,5,6],
      [6,1,3],
      [4,6,3],
      [8,2,1],
      [2,8,7],
      [9,3,2],
      [2,7,9],
      [3,9,10],
      [10,4,3],
      [4,10,0],
      [11,0,10],
      [13,5,0],
      [13,11,12],
      [11,13,0],
      [14,15,16],
      [16,17,14],
      [15,6,5],
      [5,13,15],
      [12,16,13],
      [16,12,17],
      [15,1,6],
      [15,14,8],
      [1,15,8],
      [13,16,15],
      [9,7,8],
      [11,10,12],
      [17,12,10],
      [8,14,17],
      [9,17,10],
      [9,8,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.406,-1.456],[1.937,-3.26]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.43,0.508],[5.51,7.62,0.508]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.26,
    sill: true,
    ledge: 4.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "molensteeg-15-amsterdam",
  name: "Molensteeg 15 (Amsterdam)",
  description: "Molensteeg 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003801?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
