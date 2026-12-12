// Jacob van Lennepkade 205 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158329",
  origin: [119287.51,486204.27],
  groundHeight: 43.639,
  groundSamplePoints: [[-2.596,6.673],[-1.438,7.117],[-3.753,6.228],[-2.972,7.653]],
  groundNapM: 0.649,
  parts: [
  {
    vertices: [
      [4.391,-4.573,-0.55],
      [-0.158,-6.325,-0.55],
      [-4.426,4.511,-0.55],
      [0.204,6.29,-0.55],
      [-2.423,5.281,-0.55],
      [-0.98,5.835,-0.55],
      [0.558,5.374,-0.55],
      [-4.021,3.483,-0.55],
      [0.204,6.29,14.247],
      [-0.98,5.835,14.24],
      [-4.426,4.511,14.218],
      [-4.021,3.483,16.152],
      [-0.158,-6.325,16.411],
      [4.391,-4.573,16.413],
      [0.558,5.374,15.966],
      [-2.423,5.281,14.23],
      [0.558,5.374,16.151],
      [-0.98,5.835,16.126],
      [-2.423,5.281,16.126],
      [-2.32,4.864,14.976],
      [-2.32,4.864,16.136],
      [-3.16,3.817,16.152],
    ],
    faces: [
      [5,3,6],
      [7,0,1],
      [7,2,4],
      [4,5,6],
      [0,7,6],
      [7,4,6],
      [5,9,3],
      [8,3,9],
      [10,2,7],
      [7,11,10],
      [12,1,0],
      [0,13,12],
      [3,8,6],
      [14,6,8],
      [2,10,4],
      [15,4,10],
      [14,16,13],
      [0,6,14],
      [14,13,0],
      [9,17,14],
      [16,14,17],
      [11,7,1],
      [1,12,11],
      [15,18,9],
      [5,4,15],
      [17,9,18],
      [9,5,15],
      [18,15,19],
      [19,20,18],
      [20,19,21],
      [14,8,9],
      [10,11,21],
      [19,15,10],
      [10,21,19],
      [17,18,20],
      [13,16,21],
      [11,12,21],
      [17,20,16],
      [13,21,12],
      [21,16,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.204,6.302],[-4.427,4.523]],
    margin: 0.24,
    bays: 2,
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
  slug: "jacob-van-lennepkade-205-amsterdam",
  name: "Jacob van Lennepkade 205",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00512/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
