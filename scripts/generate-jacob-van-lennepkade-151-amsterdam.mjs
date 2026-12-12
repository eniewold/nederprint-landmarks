// Jacob van Lennepkade 151 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162276",
  origin: [119435.01,486259.32],
  groundHeight: 43.568,
  groundSamplePoints: [[-3.36,8.175],[-4.32,7.752],[-2.4,8.598],[-3.784,9.136]],
  groundNapM: 0.578,
  parts: [
  {
    vertices: [
      [2.003,-5.365,-0.55],
      [0.008,-6.139,-0.55],
      [-4.737,6.083,-0.55],
      [-1.023,7.523,-0.55],
      [-1.091,7.7,-0.55],
      [-0.896,7.775,-0.55],
      [5.037,-7.514,-0.55],
      [3.125,-8.255,-0.55],
      [4.254,-5.495,-0.55],
      [2.058,-5.507,-0.55],
      [-1.023,7.523,15.302],
      [-4.737,6.083,15.319],
      [-1.091,7.7,15.308],
      [-0.896,7.775,15.307],
      [4.254,-5.495,14.803],
      [4.254,-5.495,12.337],
      [0.008,-6.139,14.854],
      [2.003,-5.365,14.845],
      [3.125,-8.255,12.285],
      [5.037,-7.514,12.302],
      [2.058,-5.507,12.333],
      [2.058,-5.507,14.84],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [7,8,6],
      [8,7,9],
      [0,2,3],
      [8,3,5],
      [8,9,0],
      [8,0,3],
      [2,11,10],
      [10,3,2],
      [10,4,3],
      [4,10,12],
      [4,12,13],
      [13,5,4],
      [5,13,15],
      [15,8,5],
      [14,15,13],
      [17,1,0],
      [1,17,16],
      [16,2,1],
      [2,16,11],
      [18,7,6],
      [6,19,18],
      [8,15,19],
      [19,6,8],
      [18,9,7],
      [9,18,20],
      [14,20,15],
      [20,14,21],
      [20,0,9],
      [20,21,17],
      [0,20,17],
      [18,19,15],
      [15,20,18],
      [11,16,17],
      [13,12,10],
      [21,14,17],
      [10,11,17],
      [13,10,14],
      [10,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.896,7.786],[-4.736,6.094]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.92,0.72],[5.0,7.52,0.58],[8.42,10.93,0.58],[11.83,14.34,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.26,
    sill: true,
    ledge: 4.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-151-amsterdam",
  name: "Jacob van Lennepkade 151",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00423/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
