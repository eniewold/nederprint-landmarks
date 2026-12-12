// Warmondstraat 61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012063826",
  origin: [118376.7,485544.88],
  groundHeight: 43.597,
  groundSamplePoints: [[-6.481,-0.027],[-6.476,-1.582],[-6.486,1.527],[-7.531,-0.031]],
  groundNapM: 0.607,
  parts: [
  {
    vertices: [
      [-5.137,3.077,-0.55],
      [5.118,3.116,-0.55],
      [5.139,-3.105,-0.55],
      [-5.116,-3.142,-0.55],
      [1.267,-3.119,-0.55],
      [1.433,3.102,-0.55],
      [-2.135,-3.131,-0.55],
      [-2.2,3.088,-0.55],
      [1.267,-3.119,13.848],
      [1.267,-3.119,13.188],
      [1.453,2.164,13.18],
      [1.453,2.164,13.401],
      [-2.135,-3.131,18.965],
      [-5.116,-3.142,14.011],
      [-5.137,3.077,13.985],
      [5.118,3.116,13.137],
      [1.433,3.102,13.179],
      [-2.2,3.088,18.867],
      [5.139,-3.105,13.144],
      [1.433,3.102,13.403],
    ],
    faces: [
      [5,1,2],
      [3,7,6],
      [7,3,0],
      [4,5,2],
      [6,7,4],
      [5,4,7],
      [10,11,9],
      [8,9,11],
      [9,6,4],
      [9,8,12],
      [6,9,12],
      [13,3,6],
      [6,12,13],
      [14,0,3],
      [3,13,14],
      [5,16,15],
      [15,1,5],
      [0,14,7],
      [17,7,14],
      [18,4,2],
      [4,18,9],
      [1,15,2],
      [18,2,15],
      [16,19,11],
      [11,10,16],
      [7,17,16],
      [16,5,7],
      [19,16,17],
      [17,14,13],
      [13,12,17],
      [18,15,10],
      [10,9,18],
      [16,10,15],
      [8,11,12],
      [17,12,11],
      [19,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.142,3.087],[-5.12,-3.132]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.78,0.65],[6.79,8.58,0.65],[9.59,11.38,0.65],[12.39,14.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.82,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-61-amsterdam",
  name: "Warmondstraat 61",
  description: "De gevel aan de waterzijde is circa 6,22 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00720/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
