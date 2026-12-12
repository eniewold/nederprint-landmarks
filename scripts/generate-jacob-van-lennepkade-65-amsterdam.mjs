// Jacob van Lennepkade 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157253",
  origin: [120056.64,486523.39],
  groundHeight: 43.773,
  groundSamplePoints: [[-3.318,7.069],[-4.591,6.475],[-2.044,7.662],[-3.761,8.02]],
  groundNapM: 0.783,
  parts: [
  {
    vertices: [
      [5.233,-4.758,-0.55],
      [0.314,-7.057,-0.55],
      [-5.294,4.669,-0.55],
      [-0.199,7.043,-0.55],
      [4.258,-2.638,-0.55],
      [-0.885,-4.551,-0.55],
      [-4.258,2.503,-0.55],
      [1.078,4.268,-0.55],
      [5.233,-4.758,15.735],
      [4.258,-2.638,15.899],
      [-0.885,-4.551,15.877],
      [0.314,-7.057,15.682],
      [-0.199,7.043,16.551],
      [-5.294,4.669,16.399],
      [-4.258,2.503,16.291],
      [1.078,4.268,16.774],
      [1.078,4.268,16.412],
      [-4.258,2.503,16.619],
      [-0.885,-4.551,16.377],
      [2.911,-3.614,15.861],
      [2.911,-3.614,16.474],
      [4.258,-2.638,16.536],
    ],
    faces: [
      [4,0,1],
      [7,6,3],
      [6,2,3],
      [5,4,1],
      [6,7,5],
      [4,5,7],
      [4,9,8],
      [8,0,4],
      [11,5,1],
      [5,11,10],
      [2,13,3],
      [12,3,13],
      [14,2,6],
      [2,14,13],
      [14,17,16],
      [15,16,17],
      [3,12,16],
      [16,7,3],
      [18,10,19],
      [19,20,18],
      [10,6,5],
      [14,18,17],
      [6,10,14],
      [18,14,10],
      [11,1,0],
      [0,8,11],
      [20,19,9],
      [9,21,20],
      [16,15,21],
      [4,7,9],
      [16,21,9],
      [16,9,7],
      [13,14,12],
      [16,12,14],
      [11,8,19],
      [19,10,11],
      [9,19,8],
      [18,20,15],
      [15,17,18],
      [21,15,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.2,7.032],[-5.295,4.658]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.58,0.72],[4.66,6.76,0.58],[7.66,9.75,0.58],[10.65,12.74,0.58],[13.64,15.74,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.38,
    sill: true,
    ledge: 4.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-65-amsterdam",
  name: "Jacob van Lennepkade 65",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
