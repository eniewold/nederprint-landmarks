// Stettineiland 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247624",
  origin: [120424.61,489707.98],
  groundHeight: 43.299,
  groundSamplePoints: [[3.192,2.659],[5.041,0.44]],
  groundNapM: 0.309,
  parts: [
  {
    vertices: [
      [-5.845,2.634,-0.55],
      [-1.545,6.236,-0.55],
      [5.853,-2.64,-0.55],
      [1.551,-6.241,-0.55],
      [-0.113,-4.244,-0.55],
      [4.285,-0.759,-0.55],
      [-3.338,-0.375,-0.55],
      [0.971,3.218,-0.55],
      [-5.845,2.634,10.665],
      [-3.338,-0.375,14.215],
      [-0.113,-4.244,7.309],
      [-0.113,-4.244,9.739],
      [-1.545,6.236,10.658],
      [0.971,3.218,14.219],
      [1.551,-6.241,7.383],
      [5.853,-2.64,7.565],
      [0.481,-3.429,9.957],
      [0.481,-3.429,7.333],
      [4.285,-0.759,7.495],
      [4.285,-0.759,9.619],
    ],
    faces: [
      [7,0,1],
      [4,5,3],
      [5,2,3],
      [0,7,6],
      [5,4,7],
      [6,7,4],
      [8,0,6],
      [6,9,8],
      [10,6,4],
      [10,11,9],
      [6,10,9],
      [0,8,12],
      [12,1,0],
      [1,12,7],
      [13,7,12],
      [14,3,2],
      [2,15,14],
      [19,17,18],
      [17,19,16],
      [5,18,2],
      [15,2,18],
      [7,13,18],
      [18,5,7],
      [19,18,13],
      [17,16,11],
      [11,10,17],
      [10,4,3],
      [3,14,10],
      [12,8,13],
      [9,13,8],
      [13,9,16],
      [16,19,13],
      [11,16,9],
      [18,17,15],
      [14,15,17],
      [10,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.544,6.233],[-5.845,2.631]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72],[3.78,5.34,0.65],[6.35,7.9,0.65],[8.91,10.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.1,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-51-amsterdam",
  name: "Stettineiland 51",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00941/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
