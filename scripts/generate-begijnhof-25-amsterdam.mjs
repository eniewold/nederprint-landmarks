// Begijnhof 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175604",
  origin: [121126.0,486978.63],
  groundHeight: 43.092,
  groundSamplePoints: [[4.773,-2.011],[5.25,-0.904],[4.295,-3.117],[5.737,-2.427]],
  groundNapM: 0.102,
  parts: [
  {
    vertices: [
      [-2.569,3.65,-0.55],
      [4.537,0.846,-0.55],
      [2.575,-3.699,-0.55],
      [-4.581,-0.824,-0.55],
      [-3.572,1.421,-0.55],
      [3.634,-1.248,-0.55],
      [2.85,-3.063,-0.55],
      [-4.388,-0.394,-0.55],
      [-2.569,3.65,8.365],
      [-3.572,1.421,12.439],
      [-3.572,1.421,12.477],
      [3.634,-1.248,12.541],
      [3.634,-1.248,12.552],
      [4.537,0.846,8.71],
      [-4.581,-0.824,12.32],
      [2.575,-3.699,12.383],
      [-4.388,-0.394,12.35],
      [-4.388,-0.394,9.094],
      [2.85,-3.063,9.214],
      [2.85,-3.063,12.427],
    ],
    faces: [
      [5,0,1],
      [4,5,6],
      [7,2,3],
      [6,7,4],
      [0,5,4],
      [2,7,6],
      [8,0,4],
      [9,10,8],
      [8,4,9],
      [10,9,11],
      [11,12,10],
      [0,8,1],
      [13,1,8],
      [1,13,5],
      [11,5,13],
      [12,11,13],
      [14,3,2],
      [2,15,14],
      [17,7,3],
      [17,14,16],
      [14,17,3],
      [17,4,7],
      [4,17,9],
      [5,11,18],
      [18,6,5],
      [17,16,18],
      [19,18,16],
      [18,19,15],
      [2,6,18],
      [18,15,2],
      [8,10,12],
      [12,13,8],
      [9,18,11],
      [18,9,17],
      [16,14,15],
      [15,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.578,-3.689],[4.488,0.737]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.03,0.523],[4.22,6.15,0.523],[7.16,9.1,0.523]],
    depth: 0.41,
    arch: 0,
    crown: 9.74,
    sill: false,
    ledge: 3.55,
    top: {"center":2.41,"width":3.74,"peak":12.41,"eave":9.59,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-25-amsterdam",
  name: "Begijnhof 25 (Amsterdam)",
  description: "Begijnhof 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
