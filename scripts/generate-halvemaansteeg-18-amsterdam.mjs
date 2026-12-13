// Halvemaansteeg 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179880",
  origin: [121528.2,486624.8],
  groundHeight: 43.587,
  groundSamplePoints: [[3.881,0.45],[3.989,-0.544],[3.773,1.443],[4.925,0.563]],
  groundNapM: 0.597,
  parts: [
  {
    vertices: [
      [2.755,-1.677,-0.55],
      [-2.631,-2.201,-0.55],
      [-2.786,-0.297,-0.55],
      [-2.338,-0.2,-0.55],
      [-2.367,1.84,-0.55],
      [2.323,2.296,-0.55],
      [2.578,-0.04,-0.55],
      [-2.764,-0.578,-0.55],
      [-2.367,1.84,7.146],
      [-2.338,-0.2,10.387],
      [2.323,2.296,7.401],
      [-2.786,-0.297,10.445],
      [2.578,-0.04,11.159],
      [-2.764,-0.578,10.896],
      [2.755,-1.677,8.102],
      [-2.631,-2.201,7.867],
    ],
    faces: [
      [6,4,5],
      [3,6,0],
      [3,1,7],
      [7,2,3],
      [4,6,3],
      [1,3,0],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [2,11,9],
      [9,3,2],
      [5,10,6],
      [12,6,10],
      [11,2,7],
      [7,13,11],
      [6,12,14],
      [14,0,6],
      [15,7,1],
      [7,15,13],
      [15,1,0],
      [0,14,15],
      [9,11,13],
      [10,8,9],
      [13,12,9],
      [10,9,12],
      [15,14,12],
      [12,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.755,-1.683],[2.323,2.291]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.68,0.72],[5.76,8.14,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.78,
    sill: true,
    ledge: 5.2,
    top: {"center":2.0,"width":2.92,"peak":11.17,"eave":8.63,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "halvemaansteeg-18-amsterdam",
  name: "Halvemaansteeg 18 (Amsterdam)",
  description: "Halvemaansteeg 18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250131_0919_Track03_Sphere_00034/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003330?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
