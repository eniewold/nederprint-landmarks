// Jacob van Lennepkade 225 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164190",
  origin: [119191.81,486167.57],
  groundHeight: 43.509,
  groundSamplePoints: [[-2.488,6.387],[-3.682,5.922],[-1.294,6.853],[-2.869,7.366]],
  groundNapM: 0.519,
  parts: [
  {
    vertices: [
      [-4.385,4.188,-0.55],
      [0.391,6.049,-0.55],
      [4.382,-4.203,-0.55],
      [-0.393,-6.063,-0.55],
      [0.748,5.131,-0.55],
      [-4.045,3.313,-0.55],
      [-2.257,4.975,14.433],
      [-2.257,4.975,16.875],
      [-0.483,4.664,16.851],
      [-3.768,3.418,16.841],
      [-4.045,3.313,16.841],
      [-0.393,-6.063,16.528],
      [-4.385,4.188,14.379],
      [0.391,6.049,14.273],
      [4.382,-4.203,16.543],
      [0.748,5.131,16.854],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,4],
      [5,4,3],
      [7,8,6],
      [7,6,9],
      [11,5,3],
      [5,11,10],
      [12,0,5],
      [5,10,12],
      [0,12,13],
      [13,1,0],
      [11,3,2],
      [2,14,11],
      [4,15,14],
      [14,2,4],
      [1,13,4],
      [15,4,13],
      [8,15,13],
      [10,9,12],
      [6,8,13],
      [6,12,9],
      [6,13,12],
      [8,7,9],
      [14,15,8],
      [10,11,9],
      [14,8,11],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.39,6.06],[-4.386,4.199]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.96,0.72],[4.15,6.1,0.65],[7.11,9.06,0.65],[10.07,12.02,0.65],[13.03,14.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.62,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-225-amsterdam",
  name: "Jacob van Lennepkade 225",
  description: "De gevel aan de waterzijde is circa 5,13 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00491/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
