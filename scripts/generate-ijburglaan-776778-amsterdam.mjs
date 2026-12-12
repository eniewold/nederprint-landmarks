// IJburglaan 776–778 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090459",
  origin: [128185.6,485390.43],
  groundHeight: 44.49,
  groundSamplePoints: [[-4.605,-5.247],[-5.113,-4.801],[-4.097,-5.694],[-5.298,-6.036]],
  groundNapM: 1.5,
  parts: [
  {
    vertices: [
      [-2.697,-5.132,-0.55],
      [-4.728,-3.344,-0.55],
      [2.697,5.119,-0.55],
      [4.732,3.334,-0.55],
      [1.111,-0.793,-0.55],
      [-0.988,0.919,-0.55],
      [4.732,3.334,13.237],
      [2.697,5.119,13.213],
      [1.111,-0.793,13.247],
      [1.111,-0.793,10.312],
      [-0.988,0.919,10.169],
      [-0.988,0.919,13.224],
      [-4.728,-3.344,10.274],
      [-2.697,-5.132,10.419],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [10,2,5],
      [10,11,7],
      [2,10,7],
      [11,10,9],
      [9,8,11],
      [10,5,1],
      [1,12,10],
      [12,1,0],
      [0,13,12],
      [4,9,0],
      [13,0,9],
      [6,7,8],
      [11,8,7],
      [10,12,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.729,-3.34],[-2.697,-5.128]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.51,0.65],[7.52,9.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-776778-amsterdam",
  name: "IJburglaan 776–778",
  description: "De gevel aan de waterzijde is circa 2,71 m breed. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000494/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
