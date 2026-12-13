// Molsteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175571",
  origin: [121180.51,487486.95],
  groundHeight: 44.168,
  groundSamplePoints: [[2.07,3.54],[3.073,2.888],[1.068,4.191],[2.642,4.42]],
  groundNapM: 1.178,
  parts: [
  {
    vertices: [
      [-3.35,-1.555,-0.55],
      [-0.738,3.666,-0.55],
      [-0.669,3.695,-0.55],
      [3.341,1.09,-0.55],
      [0.821,-3.492,-0.55],
      [-1.762,-2.293,-0.55],
      [-2.705,-0.264,-0.55],
      [1.405,2.357,-0.55],
      [-3.35,-1.555,14.09],
      [-1.762,-2.293,11.48],
      [-1.148,-1.392,14.075],
      [-1.148,-1.392,11.446],
      [-1.762,-2.293,14.13],
      [3.341,1.09,10.087],
      [1.405,2.357,13.846],
      [0.821,-3.492,9.545],
      [-0.669,3.695,10.071],
      [-0.738,3.666,10.011],
      [-2.705,-0.264,11.13],
      [-2.705,-0.264,14.336],
      [-1.849,-0.883,12.748],
    ],
    faces: [
      [5,0,6],
      [7,1,2],
      [4,7,3],
      [7,4,5],
      [1,7,6],
      [6,7,5],
      [9,0,5],
      [0,9,8],
      [10,11,9],
      [9,12,10],
      [7,14,13],
      [13,3,7],
      [3,13,15],
      [15,4,3],
      [1,17,2],
      [16,2,17],
      [2,16,7],
      [14,7,16],
      [15,5,4],
      [9,15,12],
      [5,15,9],
      [17,1,6],
      [6,18,17],
      [18,6,0],
      [18,8,19],
      [8,18,0],
      [11,10,20],
      [19,20,18],
      [14,10,13],
      [15,13,10],
      [12,15,10],
      [8,9,20],
      [20,19,8],
      [11,20,9],
      [14,20,10],
      [18,14,16],
      [16,17,18],
      [14,18,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.34,1.105],[-0.67,3.71]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.98,0.518],[5.06,7.22,0.518],[8.12,10.27,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.91,
    sill: true,
    ledge: 4.5,
    top: {"center":2.39,"width":3.7,"peak":13.82,"eave":10.76,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "molsteeg-7-amsterdam",
  name: "Molsteeg 7 (Amsterdam)",
  description: "Molsteeg 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
