// Oude Nieuwstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175181",
  origin: [121276.14,487721.88],
  groundHeight: 43.628,
  groundSamplePoints: [[4.09,-3.534],[4.7,-2.735],[3.48,-4.334],[4.925,-4.171]],
  groundNapM: 0.638,
  parts: [
  {
    vertices: [
      [-4.238,1.145,-0.55],
      [-1.818,4.274,-0.55],
      [4.238,-1.131,-0.55],
      [1.798,-4.329,-0.55],
      [0.992,1.768,-0.55],
      [3.074,-2.658,-0.55],
      [-2.943,2.82,-0.55],
      [-2.943,2.82,13.898],
      [-2.943,2.82,12.164],
      [-4.238,1.145,10.0],
      [-1.818,4.274,12.138],
      [1.798,-4.329,9.88],
      [3.074,-2.658,13.751],
      [-1.523,1.529,13.863],
      [-1.523,1.529,12.148],
      [4.238,-1.131,10.277],
      [0.992,1.768,10.433],
      [-0.25,1.649,12.127],
      [0.992,1.768,12.106],
    ],
    faces: [
      [5,4,2],
      [4,3,0],
      [4,0,6],
      [4,6,1],
      [3,4,5],
      [9,6,0],
      [8,9,7],
      [6,9,8],
      [10,1,6],
      [6,8,10],
      [11,0,3],
      [0,11,9],
      [5,12,11],
      [11,3,5],
      [8,7,13],
      [13,14,8],
      [2,15,5],
      [12,5,15],
      [4,16,15],
      [15,2,4],
      [13,17,14],
      [16,18,17],
      [1,10,16],
      [16,4,1],
      [18,16,10],
      [13,7,9],
      [13,11,12],
      [11,13,9],
      [12,15,16],
      [17,13,12],
      [12,16,17],
      [8,14,10],
      [18,10,17],
      [17,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.797,-4.315],[4.237,-1.116]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.11,0.72],[5.19,7.45,0.58],[8.35,10.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.25,
    sill: true,
    ledge: 4.63,
    top: {"center":2.01,"width":2.94,"peak":13.64,"eave":11.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-nieuwstraat-24-amsterdam",
  name: "Oude Nieuwstraat 24 (Amsterdam)",
  description: "Oude Nieuwstraat 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
