// Dirk van Hasseltssteeg 51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170985",
  origin: [121382.77,487650.77],
  groundHeight: 43.76,
  groundSamplePoints: [[0.625,-5.652],[1.708,-5.529],[-0.457,-5.775],[0.743,-6.695]],
  groundNapM: 0.77,
  parts: [
  {
    vertices: [
      [-2.626,4.062,-0.55],
      [1.66,4.549,-0.55],
      [2.639,-4.081,-0.55],
      [-1.691,-4.572,-0.55],
      [2.53,-4.093,-0.55],
      [-1.803,-3.54,-0.55],
      [-0.796,4.27,-0.55],
      [2.639,-4.081,11.087],
      [1.66,4.549,10.378],
      [-1.803,-3.54,0.716],
      [-1.691,-4.572,0.712],
      [-2.626,4.062,11.575],
      [-1.803,-3.54,10.513],
      [-0.796,4.27,14.64],
      [0.437,-2.688,14.454],
      [0.437,-2.688,0.726],
      [2.286,-1.986,0.735],
      [2.286,-1.986,11.112],
      [2.53,-4.093,0.727],
      [2.53,-4.093,11.275],
    ],
    faces: [
      [1,2,4],
      [4,3,5],
      [5,0,6],
      [6,1,4],
      [4,5,6],
      [1,8,2],
      [7,2,8],
      [10,5,3],
      [5,10,9],
      [9,0,5],
      [0,12,11],
      [12,0,9],
      [6,13,8],
      [8,1,6],
      [17,15,16],
      [15,17,14],
      [0,11,6],
      [13,6,11],
      [12,9,15],
      [15,14,12],
      [10,3,4],
      [4,18,10],
      [18,4,2],
      [18,7,19],
      [7,18,2],
      [17,16,18],
      [18,19,17],
      [11,14,13],
      [14,11,12],
      [13,14,17],
      [19,7,17],
      [8,13,17],
      [8,17,7],
      [9,10,15],
      [16,15,18],
      [18,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.659,4.565],[-2.627,4.077]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.35,0.72],[5.43,7.93,0.58],[8.83,11.33,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.97,
    sill: true,
    ledge: 4.87,
    top: {"center":2.16,"width":3.23,"peak":14.4,"eave":11.82,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "dirk-van-hasseltssteeg-51-amsterdam",
  name: "Dirk van Hasseltssteeg 51 (Amsterdam)",
  description: "Dirk van Hasseltssteeg 51 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003271?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
