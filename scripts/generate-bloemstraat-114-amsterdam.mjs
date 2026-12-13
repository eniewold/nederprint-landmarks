// Bloemstraat 114 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167954",
  origin: [120441.78,487454.9],
  groundHeight: 43.239,
  groundSamplePoints: [[2.425,-6.306],[1.106,-6.822],[3.744,-5.791],[2.807,-7.284]],
  groundNapM: 0.249,
  parts: [
  {
    vertices: [
      [-4.588,3.988,-0.55],
      [0.728,6.064,-0.55],
      [4.576,-4.027,-0.55],
      [-0.701,-6.09,-0.55],
      [2.039,-5.019,-0.55],
      [-1.844,5.059,-0.55],
      [-1.844,5.059,15.364],
      [-4.588,3.988,11.128],
      [0.728,6.064,11.249],
      [4.576,-4.027,11.263],
      [-0.701,-6.09,11.088],
      [2.039,-5.019,15.319],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [10,0,3],
      [0,10,7],
      [10,3,4],
      [4,11,10],
      [9,4,2],
      [4,9,11],
      [7,11,6],
      [11,7,10],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.705,-6.08],[4.572,-4.018]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.1,0.607],[4.29,6.07,0.607],[7.08,8.85,0.607],[9.86,11.64,0.607]],
    depth: 0.41,
    arch: 0,
    crown: 12.0,
    sill: false,
    ledge: 3.34,
    top: {"center":2.83,"width":4.59,"peak":17.33,"eave":11.85,"form":"hals","depth":0.17},
  },
  {
    line: [[0.725,6.074],[-4.591,3.997]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.611],[4.0,5.77,0.611],[6.78,8.56,0.611],[9.57,11.34,0.611]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-114-amsterdam",
  name: "Bloemstraat 114 (Amsterdam)",
  description: "Bloemstraat 114 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00891/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
