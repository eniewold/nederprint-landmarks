// Warmondstraat 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012092689",
  origin: [118376.59,485575.44],
  groundHeight: 43.585,
  groundSamplePoints: [[-6.481,-0.027],[-6.486,1.498],[-6.476,-1.552],[-7.526,-1.556]],
  groundNapM: 0.595,
  parts: [
  {
    vertices: [
      [-5.137,3.019,-0.55],
      [5.123,3.056,-0.55],
      [5.144,-3.045,-0.55],
      [-5.116,-3.082,-0.55],
      [0.401,3.038,-0.55],
      [4.199,3.052,-0.55],
      [4.007,-3.049,-0.55],
      [0.306,-3.062,-0.55],
      [-2.656,-3.073,-0.55],
      [-2.708,3.027,-0.55],
      [0.401,3.038,15.048],
      [-2.708,3.027,16.426],
      [-5.116,-3.082,12.37],
      [-2.656,-3.073,16.431],
      [5.144,-3.045,12.508],
      [5.123,3.056,12.512],
      [-5.137,3.019,12.415],
      [0.306,-3.062,15.119],
      [4.007,-3.049,12.581],
      [4.007,-3.049,14.951],
      [4.199,3.052,12.571],
      [4.199,3.052,14.877],
    ],
    faces: [
      [5,1,2],
      [4,7,9],
      [9,8,3],
      [3,0,9],
      [6,5,2],
      [8,9,7],
      [5,6,4],
      [7,4,6],
      [9,11,10],
      [10,4,9],
      [12,3,8],
      [8,13,12],
      [1,15,14],
      [14,2,1],
      [12,0,3],
      [0,12,16],
      [17,8,7],
      [8,17,13],
      [0,16,9],
      [11,9,16],
      [18,7,6],
      [18,19,17],
      [7,18,17],
      [14,6,2],
      [6,14,18],
      [5,20,15],
      [15,1,5],
      [4,10,20],
      [20,5,4],
      [21,20,10],
      [20,21,18],
      [19,18,21],
      [11,13,17],
      [17,10,11],
      [13,16,12],
      [16,13,11],
      [10,17,19],
      [19,21,10],
      [14,15,20],
      [20,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.142,3.028],[-5.12,-3.072]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.72],[4.31,6.39,0.65],[7.4,9.48,0.65],[10.49,12.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.21,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-51-amsterdam",
  name: "Warmondstraat 51",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00714/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
