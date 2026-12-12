// Jacob van Lennepkade 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152833",
  origin: [120231.4,486604.73],
  groundHeight: 43.755,
  groundSamplePoints: [[-3.618,7.59],[-2.26,8.233],[-4.976,6.947],[-4.067,8.539]],
  groundNapM: 0.765,
  parts: [
  {
    vertices: [
      [0.402,-7.693,-0.55],
      [-0.117,-6.583,-0.55],
      [-5.755,5.081,-0.55],
      [-0.322,7.654,-0.55],
      [5.719,-5.163,-0.55],
      [-5.102,5.391,-0.55],
      [-2.883,6.442,-0.55],
      [3.182,-6.37,-0.55],
      [0.153,-7.161,-0.55],
      [0.153,-7.161,11.98],
      [0.153,-7.161,14.829],
      [0.764,-6.106,15.108],
      [0.402,-7.693,14.842],
      [-5.755,5.081,12.486],
      [-0.117,-6.583,12.027],
      [5.719,-5.163,14.873],
      [-0.322,7.654,14.553],
      [3.182,-6.37,15.744],
      [-5.102,5.391,14.711],
      [-2.883,6.442,15.431],
    ],
    faces: [
      [1,2,5],
      [4,6,3],
      [6,4,7],
      [7,0,8],
      [6,1,5],
      [1,6,7],
      [1,7,8],
      [9,10,11],
      [9,8,0],
      [9,12,10],
      [12,9,0],
      [14,2,1],
      [2,14,13],
      [3,16,4],
      [15,4,16],
      [12,0,7],
      [7,17,12],
      [15,7,4],
      [7,15,17],
      [2,13,5],
      [18,5,13],
      [5,18,6],
      [19,6,18],
      [9,1,8],
      [1,9,14],
      [6,19,16],
      [16,3,6],
      [14,9,11],
      [11,18,13],
      [13,14,11],
      [10,12,11],
      [19,18,11],
      [17,11,12],
      [17,19,11],
      [15,16,19],
      [19,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.324,7.656],[-5.757,5.084]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.06,0.72],[5.14,7.5,0.58],[8.4,10.77,0.58],[11.67,14.04,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.68,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-5-amsterdam",
  name: "Jacob van Lennepkade 5",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01476/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
