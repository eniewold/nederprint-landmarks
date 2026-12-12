// Van Brakelstraat 38–40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012078097",
  origin: [118986.15,486602.72],
  groundHeight: 43.544,
  groundSamplePoints: [[-7.062,-4.996],[-7.601,-4.566],[-6.522,-5.426],[-7.716,-5.817]],
  groundNapM: 0.554,
  parts: [
  {
    vertices: [
      [5.185,-3.694,-0.55],
      [-5.14,-4.809,-0.55],
      [-7.299,-3.089,-0.55],
      [-0.002,5.772,-0.55],
      [4.171,6.199,-0.55],
      [-0.868,4.721,-0.55],
      [4.326,4.683,-0.55],
      [-5.14,-4.809,15.186],
      [5.185,-3.694,15.177],
      [-0.002,5.772,12.359],
      [-0.868,4.721,12.43],
      [0.197,3.433,14.925],
      [0.197,3.433,12.534],
      [-0.868,4.721,14.88],
      [-7.299,-3.089,15.123],
      [4.171,6.199,12.359],
      [0.923,3.544,14.924],
      [0.923,3.544,12.532],
      [4.326,4.683,12.473],
      [4.326,4.683,14.895],
    ],
    faces: [
      [6,3,4],
      [5,0,1],
      [1,2,5],
      [3,6,5],
      [0,5,6],
      [8,1,0],
      [1,8,7],
      [9,3,5],
      [5,10,9],
      [10,13,12],
      [11,12,13],
      [10,5,2],
      [10,14,13],
      [14,10,2],
      [3,9,15],
      [15,4,3],
      [14,2,1],
      [1,7,14],
      [12,11,16],
      [16,17,12],
      [4,15,6],
      [18,6,15],
      [17,16,19],
      [19,18,17],
      [18,19,8],
      [0,6,18],
      [18,8,0],
      [10,12,9],
      [15,9,17],
      [17,18,15],
      [17,9,12],
      [14,7,11],
      [11,13,14],
      [8,19,16],
      [8,11,7],
      [8,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.3,-3.08],[-5.141,-4.8]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.85,0.72],[4.04,5.89,0.65],[6.9,8.74,0.65],[9.75,11.6,0.65],[12.61,14.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.09,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "van-brakelstraat-3840-amsterdam",
  name: "Van Brakelstraat 38–40",
  description: "De gevel aan de waterzijde is circa 2,76 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01150/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
