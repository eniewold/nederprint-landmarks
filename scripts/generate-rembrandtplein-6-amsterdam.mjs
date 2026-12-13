// Rembrandtplein 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180075",
  origin: [121507.86,486574.77],
  groundHeight: 43.982,
  groundSamplePoints: [[5.727,0.648],[5.679,1.822],[5.775,-0.526],[6.776,0.691]],
  groundNapM: 0.992,
  parts: [
  {
    vertices: [
      [-4.777,1.369,-0.55],
      [4.283,2.947,-0.55],
      [4.474,-1.749,-0.55],
      [-4.433,-2.626,-0.55],
      [-4.564,-1.116,-0.55],
      [-3.049,1.67,-0.55],
      [-3.049,1.67,10.458],
      [-4.777,1.369,10.729],
      [4.283,2.947,16.28],
      [-3.049,1.67,16.227],
      [-4.564,-1.116,15.963],
      [-4.564,-1.116,11.319],
      [-4.433,-2.626,15.81],
      [4.474,-1.749,15.807],
      [-2.989,-0.951,11.1],
      [-2.989,-0.951,15.963],
    ],
    faces: [
      [5,3,4],
      [4,0,5],
      [5,1,2],
      [3,5,2],
      [0,7,6],
      [6,5,0],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [11,4,3],
      [11,12,10],
      [12,11,3],
      [7,0,4],
      [4,11,7],
      [1,8,13],
      [13,2,1],
      [13,3,2],
      [3,13,12],
      [9,6,14],
      [14,15,9],
      [11,10,15],
      [15,14,11],
      [6,7,14],
      [11,14,7],
      [8,9,13],
      [12,13,15],
      [15,10,12],
      [15,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.474,-1.755],[4.282,2.941]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.46,0.508],[4.54,6.53,0.508],[7.43,9.43,0.508],[10.33,12.33,0.508],[13.23,15.23,0.508]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.87,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "rembrandtplein-6-amsterdam",
  name: "Rembrandtplein 6 (Amsterdam)",
  description: "Rembrandtplein 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004645?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
