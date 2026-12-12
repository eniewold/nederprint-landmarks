// Jacob van Lennepkade 326 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157489",
  origin: [119258.41,486259.08],
  groundHeight: 43.522,
  groundSamplePoints: [[2.841,-7.667],[1.839,-8.055],[3.844,-7.278],[3.221,-8.646]],
  groundNapM: 0.532,
  parts: [
  {
    vertices: [
      [4.359,-5.642,-0.55],
      [0.349,-7.196,-0.55],
      [-4.024,4.078,-0.55],
      [-1.88,4.91,-0.55],
      [-2.964,7.707,-0.55],
      [-1.1,8.429,-0.55],
      [-3.765,4.179,-0.55],
      [-0.023,5.651,-0.55],
      [-2.964,7.707,15.895],
      [-1.88,4.91,15.511],
      [-0.023,5.651,15.08],
      [-1.1,8.429,15.462],
      [-4.024,4.078,17.954],
      [0.349,-7.196,18.239],
      [4.359,-5.642,18.248],
      [-0.023,5.651,17.963],
      [-3.765,4.179,15.949],
      [-3.765,4.179,17.954],
      [-3.69,3.976,17.96],
      [-3.69,3.976,15.922],
    ],
    faces: [
      [1,2,6],
      [7,4,5],
      [3,0,1],
      [1,6,3],
      [4,7,3],
      [0,3,7],
      [9,4,3],
      [4,9,8],
      [5,11,10],
      [10,7,5],
      [4,8,11],
      [11,5,4],
      [12,2,1],
      [1,13,12],
      [13,1,0],
      [0,14,13],
      [10,15,14],
      [0,7,10],
      [10,14,0],
      [6,16,9],
      [9,3,6],
      [2,12,16],
      [16,6,2],
      [17,16,12],
      [16,17,18],
      [18,19,16],
      [19,18,15],
      [15,10,19],
      [9,16,19],
      [11,8,10],
      [9,19,10],
      [9,10,8],
      [13,14,18],
      [17,12,18],
      [15,18,14],
      [13,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.349,-7.185],[4.358,-5.631]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.42,3.36,0.72],[4.38,6.85,0.65],[7.86,10.32,0.65],[11.33,13.8,0.65],[14.81,17.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.19,
    sill: false,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-326-amsterdam",
  name: "Jacob van Lennepkade 326",
  description: "De gevel aan de waterzijde is circa 4,3 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00266/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
