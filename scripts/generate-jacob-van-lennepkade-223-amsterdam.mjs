// Jacob van Lennepkade 223 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161297",
  origin: [119196.58,486169.43],
  groundHeight: 43.504,
  groundSamplePoints: [[-2.484,6.386],[-1.291,6.85],[-3.677,5.922],[-2.864,7.364]],
  groundNapM: 0.514,
  parts: [
  {
    vertices: [
      [4.384,-4.205,-0.55],
      [-0.388,-6.063,-0.55],
      [-4.379,4.189,-0.55],
      [0.392,6.044,-0.55],
      [0.763,5.091,-0.55],
      [-4.025,3.278,-0.55],
      [-0.388,-6.063,16.526],
      [4.384,-4.205,16.514],
      [-4.379,4.189,14.279],
      [-4.025,3.278,16.876],
      [0.763,5.091,16.862],
      [0.392,6.044,14.146],
      [-1.84,5.126,16.902],
      [-1.84,5.126,14.333],
      [-2.737,3.765,16.872],
      [-1.637,5.112,14.558],
      [-1.637,5.112,16.898],
      [-0.443,4.634,16.865],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [7,1,0],
      [1,7,6],
      [8,2,5],
      [5,9,8],
      [4,10,7],
      [7,0,4],
      [3,11,4],
      [10,4,11],
      [12,13,14],
      [6,5,1],
      [5,6,9],
      [16,17,15],
      [13,12,15],
      [16,15,12],
      [2,8,11],
      [11,3,2],
      [7,10,17],
      [9,6,14],
      [16,12,14],
      [7,17,6],
      [14,6,17],
      [16,14,17],
      [17,10,11],
      [9,14,8],
      [15,17,11],
      [13,8,14],
      [13,15,11],
      [11,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.391,6.055],[-4.38,4.2]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.94,0.72],[4.13,6.06,0.65],[7.07,8.99,0.65],[10.0,11.93,0.65],[12.94,14.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.51,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-223-amsterdam",
  name: "Jacob van Lennepkade 223",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00492/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
