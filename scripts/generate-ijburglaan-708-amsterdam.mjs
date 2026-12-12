// IJburglaan 708 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088145",
  origin: [128087.45,485477.8],
  groundHeight: 46.295,
  groundSamplePoints: [[-4.032,-4.593],[-2.984,-5.514],[-5.081,-3.671],[-4.725,-5.382]],
  groundNapM: 3.305,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.043,5.409,-0.55],
      [5.238,1.724,-0.55],
      [-1.043,-5.424,-0.55],
      [-5.239,-1.739,-0.55],
      [1.106,-2.978,-0.55],
      [-2.959,0.855,-0.55],
      [5.238,1.724,12.496],
      [1.043,5.409,12.51],
      [-2.959,0.855,9.572],
      [-2.959,0.855,12.378],
      [-5.239,-1.739,9.524],
      [1.106,-2.978,9.574],
      [1.106,-2.978,12.361],
      [-1.043,-5.424,9.529],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [12,8,11],
      [8,12,9],
      [1,6,11],
      [11,4,1],
      [12,11,6],
      [10,3,2],
      [2,13,10],
      [4,11,13],
      [13,2,4],
      [7,9,6],
      [12,6,9],
      [8,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.239,-1.736],[-1.044,-5.421]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,5.99,0.65],[7.0,8.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.49,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-708-amsterdam",
  name: "IJburglaan 708",
  description: "De gevel aan de waterzijde is circa 5,58 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000507/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
