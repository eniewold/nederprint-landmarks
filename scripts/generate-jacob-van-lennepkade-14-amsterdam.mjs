// Jacob van Lennepkade 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012154317",
  origin: [120183.24,486649.44],
  groundHeight: 43.88,
  groundSamplePoints: [[2.73,-5.703],[4.097,-5.045],[1.362,-6.36],[3.185,-6.649]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [0.35,5.834,-0.55],
      [4.88,-3.175,-0.55],
      [2.981,-4.086,-0.55],
      [3.021,-4.196,-0.55],
      [1.42,-4.965,-0.55],
      [1.4,-4.845,-0.55],
      [-0.589,-5.806,-0.55],
      [-4.751,3.44,-0.55],
      [-1.87,4.774,-0.55],
      [-1.87,4.774,16.361],
      [-4.751,3.44,16.799],
      [0.35,5.834,16.021],
      [-0.589,-5.806,16.686],
      [1.4,-4.845,16.381],
      [1.42,-4.965,16.384],
      [3.021,-4.196,16.139],
      [2.981,-4.086,16.139],
      [4.88,-3.175,15.849],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [8,0,2],
      [3,5,2],
      [5,7,8],
      [8,2,5],
      [7,10,9],
      [9,8,7],
      [8,9,11],
      [11,0,8],
      [12,7,6],
      [7,12,10],
      [13,6,5],
      [6,13,12],
      [13,5,4],
      [4,14,13],
      [15,4,3],
      [4,15,14],
      [2,16,15],
      [15,3,2],
      [17,2,1],
      [2,17,16],
      [0,11,17],
      [17,1,0],
      [14,15,13],
      [10,12,13],
      [17,11,16],
      [16,13,15],
      [9,10,13],
      [9,16,11],
      [9,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.59,-5.801],[4.879,-3.171]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.48,0.72],[4.56,6.58,0.58],[7.48,9.5,0.58],[10.4,12.42,0.58],[13.32,15.33,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.97,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-14-amsterdam",
  name: "Jacob van Lennepkade 14",
  description: "De gevel aan de waterzijde is circa 6,07 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01506/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
