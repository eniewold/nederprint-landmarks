// Jacob van Lennepkade 318 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153171",
  origin: [119273.59,486265.12],
  groundHeight: 43.596,
  groundSamplePoints: [[2.871,-7.65],[1.905,-8.031],[3.838,-7.27],[3.256,-8.627]],
  groundNapM: 0.606,
  parts: [
  {
    vertices: [
      [4.309,-5.645,-0.55],
      [0.444,-7.167,-0.55],
      [-3.879,3.982,-0.55],
      [-2.014,4.706,-0.55],
      [-3.121,7.564,-0.55],
      [-1.18,8.303,-0.55],
      [-0.105,5.572,-0.55],
      [-2.329,4.584,-0.55],
      [4.309,-5.645,18.308],
      [-0.105,5.572,15.205],
      [-0.105,5.572,18.007],
      [-2.28,4.281,15.208],
      [-2.28,4.281,17.95],
      [-3.121,7.564,15.178],
      [-2.014,4.706,15.205],
      [-1.18,8.303,15.179],
      [-2.329,4.584,17.945],
      [-2.329,4.584,15.205],
      [-3.879,3.982,17.9],
      [0.444,-7.167,18.197],
    ],
    faces: [
      [3,0,1],
      [1,2,7],
      [6,4,5],
      [0,3,6],
      [1,7,3],
      [4,6,3],
      [9,10,8],
      [0,6,9],
      [9,8,0],
      [11,12,9],
      [10,9,12],
      [13,4,3],
      [3,14,13],
      [4,13,5],
      [15,5,13],
      [2,18,17],
      [17,7,2],
      [16,17,18],
      [7,17,14],
      [14,3,7],
      [17,16,11],
      [12,11,16],
      [18,2,1],
      [1,19,18],
      [5,15,6],
      [9,6,15],
      [19,1,0],
      [0,8,19],
      [14,17,11],
      [15,13,9],
      [14,11,9],
      [14,9,13],
      [12,16,18],
      [8,10,12],
      [18,19,12],
      [8,12,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.444,-7.156],[4.309,-5.633]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.64,3.58,0.72],[4.38,6.84,0.65],[7.85,10.31,0.65],[11.32,13.78,0.65],[14.79,17.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.17,
    sill: false,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-318-amsterdam",
  name: "Jacob van Lennepkade 318",
  description: "De gevel aan de waterzijde is circa 4,15 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00263/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
