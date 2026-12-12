// John Fernhouthof 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246414",
  origin: [128396.06,485703.71],
  groundHeight: 43.835,
  groundSamplePoints: [[-4.251,-4.964],[-3.199,-5.889],[-5.304,-4.04],[-4.944,-5.753]],
  groundNapM: 0.845,
  parts: [
  {
    vertices: [
      [0.672,6.064,-0.55],
      [5.47,1.854,-0.55],
      [-1.254,-5.803,-0.55],
      [-5.465,-2.105,-0.55],
      [0.122,4.336,-0.55],
      [-0.423,4.817,-0.55],
      [1.231,-2.974,-0.55],
      [-2.916,0.834,-0.55],
      [5.47,1.854,9.786],
      [0.672,6.064,9.707],
      [-0.423,4.817,9.681],
      [0.122,4.336,9.691],
      [-2.916,0.834,9.621],
      [-2.916,0.834,6.697],
      [1.231,-2.974,6.749],
      [1.231,-2.974,9.689],
      [-5.465,-2.105,6.728],
      [-1.254,-5.803,6.778],
    ],
    faces: [
      [4,1,6],
      [6,2,3],
      [6,7,4],
      [4,5,0],
      [7,6,3],
      [1,4,0],
      [0,9,1],
      [8,1,9],
      [10,0,5],
      [0,10,9],
      [10,5,4],
      [4,11,10],
      [12,13,14],
      [14,15,12],
      [13,7,3],
      [3,16,13],
      [13,4,7],
      [13,12,11],
      [4,13,11],
      [16,3,2],
      [2,17,16],
      [1,8,14],
      [14,6,1],
      [15,14,8],
      [6,14,2],
      [17,2,14],
      [11,12,15],
      [9,10,11],
      [15,8,11],
      [9,11,8],
      [13,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.466,-2.101],[-1.255,-5.799]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.07,0.72],[4.26,6.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.7,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-6-amsterdam",
  name: "John Fernhouthof 6",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000560/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
