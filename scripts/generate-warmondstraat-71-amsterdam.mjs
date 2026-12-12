// Warmondstraat 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107826",
  origin: [118376.8,485514.32],
  groundHeight: 43.608,
  groundSamplePoints: [[-6.471,-0.027],[-6.477,1.498],[-6.466,-1.552],[-7.521,-0.031]],
  groundNapM: 0.618,
  parts: [
  {
    vertices: [
      [5.145,-3.045,-0.55],
      [-5.105,-3.082,-0.55],
      [-5.128,3.018,-0.55],
      [5.125,3.054,-0.55],
      [1.592,3.042,-0.55],
      [1.218,-3.059,-0.55],
      [-2.101,-3.071,-0.55],
      [-2.094,3.029,-0.55],
      [-2.094,3.029,18.963],
      [-5.128,3.018,13.897],
      [-5.105,-3.082,13.923],
      [-2.101,-3.071,18.941],
      [5.145,-3.045,13.127],
      [5.125,3.054,13.132],
      [1.218,-3.059,13.188],
      [1.218,-3.059,13.787],
      [1.592,3.042,13.187],
      [1.613,1.205,13.197],
      [1.613,1.205,13.185],
      [1.592,3.042,13.238],
    ],
    faces: [
      [6,1,2],
      [5,4,0],
      [4,3,0],
      [7,6,2],
      [4,5,7],
      [6,7,5],
      [2,9,7],
      [8,7,9],
      [9,2,1],
      [1,10,9],
      [10,1,6],
      [6,11,10],
      [3,13,12],
      [12,0,3],
      [14,6,5],
      [14,15,11],
      [6,14,11],
      [4,16,13],
      [13,3,4],
      [16,19,17],
      [17,18,16],
      [7,8,16],
      [16,4,7],
      [19,16,8],
      [18,17,14],
      [15,14,17],
      [12,5,0],
      [5,12,14],
      [11,8,9],
      [9,10,11],
      [8,11,17],
      [17,19,8],
      [15,17,11],
      [13,16,18],
      [14,12,18],
      [13,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.132,3.028],[-5.11,-3.072]],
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
  slug: "warmondstraat-71-amsterdam",
  name: "Warmondstraat 71",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00726/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
