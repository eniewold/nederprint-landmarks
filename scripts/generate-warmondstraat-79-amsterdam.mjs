// Warmondstraat 79 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081802",
  origin: [118376.89,485489.92],
  groundHeight: 43.633,
  groundSamplePoints: [[-6.475,-0.026],[-6.481,1.499],[-6.47,-1.551],[-7.525,-0.03]],
  groundNapM: 0.643,
  parts: [
  {
    vertices: [
      [5.141,-3.044,-0.55],
      [-5.109,-3.08,-0.55],
      [-5.132,3.019,-0.55],
      [5.118,3.055,-0.55],
      [0.908,3.041,-0.55],
      [1.508,-3.057,-0.55],
      [-2.035,-3.07,-0.55],
      [-2.007,3.03,-0.55],
      [5.118,3.055,13.097],
      [0.908,3.041,13.118],
      [-2.007,3.03,18.998],
      [-5.132,3.019,13.881],
      [5.141,-3.044,13.173],
      [-5.109,-3.08,13.917],
      [-2.035,-3.07,18.953],
      [1.508,-3.057,13.192],
      [1.508,-3.057,13.22],
      [1.556,-1.054,13.171],
      [1.556,-1.054,13.166],
      [0.908,3.041,14.28],
    ],
    faces: [
      [2,6,1],
      [6,2,7],
      [5,4,3],
      [3,0,5],
      [4,6,7],
      [6,4,5],
      [4,9,8],
      [8,3,4],
      [2,11,7],
      [10,7,11],
      [3,8,0],
      [12,0,8],
      [11,2,1],
      [1,13,11],
      [13,1,6],
      [6,14,13],
      [15,6,5],
      [15,16,14],
      [6,15,14],
      [9,19,17],
      [17,18,9],
      [7,10,9],
      [9,4,7],
      [19,9,10],
      [18,17,15],
      [16,15,17],
      [12,5,0],
      [5,12,15],
      [14,10,11],
      [11,13,14],
      [10,14,17],
      [17,19,10],
      [16,17,14],
      [8,9,18],
      [15,12,18],
      [8,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.136,3.029],[-5.114,-3.071]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.41,3.37,0.72],[4.4,6.86,0.65],[7.87,10.32,0.65],[11.33,13.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.71,
    sill: false,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-79-amsterdam",
  name: "Warmondstraat 79",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00731/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
