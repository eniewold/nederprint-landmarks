// Recht Boomssloot 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182975",
  origin: [122029.55,487258.23],
  groundHeight: 44.298,
  groundSamplePoints: [[4.68,5.227],[3.673,6.118],[5.687,4.336],[5.376,6.013]],
  groundNapM: 1.308,
  parts: [
  {
    vertices: [
      [5.798,2.434,-0.55],
      [-1.779,-6.008,-0.55],
      [-5.78,-2.417,-0.55],
      [1.771,5.997,-0.55],
      [5.698,2.499,-0.55],
      [-0.875,-5.002,-0.55],
      [-3.717,-4.269,-0.55],
      [3.883,4.116,-0.55],
      [3.883,4.116,16.337],
      [1.771,5.997,11.245],
      [5.798,2.434,11.817],
      [5.698,2.499,12.025],
      [-5.78,-2.417,11.251],
      [-3.717,-4.269,16.243],
      [-3.717,-4.269,12.787],
      [-2.871,-3.336,12.889],
      [-2.871,-3.336,16.254],
      [-1.779,-6.008,12.719],
      [-0.875,-5.002,12.829],
      [-0.875,-5.002,11.647],
      [-1.394,-4.569,12.844],
    ],
    faces: [
      [5,1,6],
      [6,2,3],
      [5,7,4],
      [4,0,5],
      [7,6,3],
      [6,7,5],
      [3,9,7],
      [8,7,9],
      [4,11,10],
      [10,0,4],
      [7,8,11],
      [11,4,7],
      [9,3,2],
      [2,12,9],
      [15,16,13],
      [13,14,15],
      [12,2,6],
      [14,13,12],
      [12,6,14],
      [17,6,1],
      [6,17,14],
      [19,20,18],
      [16,15,20],
      [19,18,17],
      [1,5,19],
      [19,17,1],
      [0,10,19],
      [19,5,0],
      [12,8,9],
      [16,12,13],
      [8,12,16],
      [15,14,20],
      [17,18,20],
      [17,20,14],
      [8,16,11],
      [19,10,20],
      [20,11,16],
      [11,20,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.799,2.434],[1.772,5.998]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.13,0.65],[7.14,9.09,0.65],[10.1,12.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.68,
    sill: false,
    ledge: 3.51,
    top: {"center":2.69,"width":4.3,"peak":16.1,"eave":12.53,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-42-amsterdam",
  name: "Recht Boomssloot 42",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01142/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
