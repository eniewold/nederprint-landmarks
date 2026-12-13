// Spuistraat 332 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177125",
  origin: [121037.36,486900.16],
  groundHeight: 44.192,
  groundSamplePoints: [[7.103,1.161],[7.06,0.056],[7.145,2.267],[6.053,1.202]],
  groundNapM: 1.202,
  parts: [
  {
    vertices: [
      [-4.279,-3.329,-0.55],
      [-4.844,-0.987,-0.55],
      [-5.15,0.713,-0.55],
      [4.79,3.481,-0.55],
      [4.77,3.346,-0.55],
      [4.641,-0.64,-0.55],
      [4.619,-0.941,-0.55],
      [4.52,-1.004,-0.55],
      [4.704,1.317,-0.55],
      [-4.696,-1.597,-0.55],
      [4.79,3.481,11.669],
      [-5.15,0.713,11.3],
      [4.77,3.346,11.845],
      [4.52,-1.004,11.631],
      [4.619,-0.941,11.673],
      [4.641,-0.64,12.057],
      [-4.844,-0.987,13.738],
      [-4.279,-3.329,12.206],
      [-4.696,-1.597,14.63],
      [4.704,1.317,14.576],
    ],
    faces: [
      [7,5,6],
      [9,7,0],
      [8,2,4],
      [2,3,4],
      [5,7,8],
      [1,7,9],
      [2,8,1],
      [7,1,8],
      [2,11,3],
      [10,3,11],
      [3,10,4],
      [12,4,10],
      [13,7,6],
      [6,14,13],
      [5,15,14],
      [14,6,5],
      [11,2,1],
      [1,16,11],
      [13,0,7],
      [0,13,17],
      [16,1,9],
      [9,18,16],
      [17,9,0],
      [9,17,18],
      [4,12,8],
      [19,8,12],
      [8,19,15],
      [15,5,8],
      [11,16,12],
      [12,10,11],
      [18,19,16],
      [12,16,19],
      [19,18,17],
      [15,13,14],
      [17,15,19],
      [15,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.619,-0.957],[4.79,3.465]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.33,0.58],[7.23,9.11,0.58],[10.01,11.88,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.52,
    sill: true,
    ledge: 3.9,
    top: {"center":2.21,"width":3.35,"peak":14.91,"eave":12.37,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-332-amsterdam",
  name: "Spuistraat 332 (Amsterdam)",
  description: "Spuistraat 332 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01345/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
