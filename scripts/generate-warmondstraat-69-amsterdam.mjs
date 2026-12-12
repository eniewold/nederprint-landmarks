// Warmondstraat 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141556",
  origin: [118376.78,485520.42],
  groundHeight: 43.6,
  groundSamplePoints: [[-6.473,-0.027],[-6.478,1.498],[-6.467,-1.552],[-7.523,-0.031]],
  groundNapM: 0.61,
  parts: [
  {
    vertices: [
      [5.145,-3.046,-0.55],
      [-5.108,-3.082,-0.55],
      [-5.129,3.019,-0.55],
      [5.124,3.055,-0.55],
      [1.381,3.041,-0.55],
      [1.16,-3.059,-0.55],
      [-2.073,-3.071,-0.55],
      [-2.101,3.029,-0.55],
      [0.003,3.037,-0.55],
      [0.015,-3.064,-0.55],
      [1.16,-3.059,15.593],
      [1.16,-3.059,13.188],
      [1.381,3.041,13.19],
      [1.381,3.041,15.505],
      [5.145,-3.046,13.146],
      [-5.108,-3.082,13.926],
      [-2.073,-3.071,19.007],
      [5.124,3.055,13.15],
      [-5.129,3.019,13.898],
      [0.015,-3.064,15.721],
      [0.003,3.037,15.659],
      [-2.101,3.029,18.97],
    ],
    faces: [
      [7,1,2],
      [5,4,0],
      [4,3,0],
      [7,9,6],
      [1,7,6],
      [4,5,8],
      [8,9,7],
      [9,8,5],
      [12,13,11],
      [10,11,13],
      [14,5,0],
      [5,14,11],
      [15,1,6],
      [6,16,15],
      [3,17,14],
      [14,0,3],
      [18,2,1],
      [1,15,18],
      [4,12,17],
      [17,3,4],
      [11,9,5],
      [11,10,19],
      [9,11,19],
      [7,21,20],
      [20,8,7],
      [8,20,12],
      [12,4,8],
      [13,12,20],
      [2,18,7],
      [21,7,18],
      [19,6,9],
      [6,19,16],
      [11,14,12],
      [17,12,14],
      [19,10,20],
      [13,20,10],
      [21,18,15],
      [15,16,21],
      [20,21,19],
      [16,19,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.134,3.028],[-5.112,-3.072]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.75,0.65],[6.76,8.53,0.65],[9.54,11.32,0.65],[12.33,14.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.74,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-69-amsterdam",
  name: "Warmondstraat 69",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00725/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
