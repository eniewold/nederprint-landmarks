// Zeedijk 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182546",
  origin: [121866.06,487640.42],
  groundHeight: 44.756,
  groundSamplePoints: [[-1.341,-5.33],[-5.329,1.031]],
  groundNapM: 1.766,
  parts: [
  {
    vertices: [
      [-5.416,-6.342,-0.55],
      [-7.872,-2.228,-0.55],
      [5.239,6.291,-0.55],
      [7.963,2.261,-0.55],
      [-0.091,-2.919,-0.55],
      [-6.549,-4.446,-0.55],
      [6.715,4.108,-0.55],
      [2.411,-1.31,-0.55],
      [6.715,4.108,14.811],
      [5.239,6.291,10.547],
      [7.963,2.261,10.877],
      [2.411,-1.31,13.086],
      [2.411,-1.31,10.906],
      [1.651,-0.328,13.089],
      [-7.872,-2.228,10.67],
      [-5.416,-6.342,10.947],
      [-0.091,-2.919,10.919],
      [-0.091,-2.919,13.07],
      [-0.738,-1.883,13.073],
      [-6.549,-4.446,14.845],
    ],
    faces: [
      [4,0,5],
      [7,1,2],
      [7,6,3],
      [1,7,4],
      [1,4,5],
      [7,2,6],
      [2,9,6],
      [8,6,9],
      [6,8,10],
      [10,3,6],
      [12,13,11],
      [10,7,3],
      [7,10,12],
      [1,14,9],
      [9,2,1],
      [16,0,4],
      [0,16,15],
      [16,17,18],
      [15,5,0],
      [5,15,19],
      [12,4,7],
      [12,11,17],
      [4,12,16],
      [16,12,17],
      [14,1,5],
      [5,19,14],
      [17,11,13],
      [13,18,17],
      [9,14,19],
      [19,8,9],
      [18,15,16],
      [8,12,10],
      [15,18,19],
      [12,8,13],
      [8,19,18],
      [18,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.871,-2.231],[-5.416,-6.346]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.43,0.72],[4.51,6.22,0.58],[7.12,8.83,0.58],[9.73,11.44,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.8,
    sill: true,
    ledge: 3.67,
    top: {"center":2.4,"width":3.71,"peak":14.62,"eave":11.65,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-20-amsterdam",
  name: "Zeedijk 20",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000382/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
