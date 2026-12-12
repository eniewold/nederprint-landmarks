// Jacob van Lennepkade 113 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158686",
  origin: [119514.81,486291.86],
  groundHeight: 43.585,
  groundSamplePoints: [[-2.738,7.059],[-3.963,6.585],[-1.513,7.534],[-3.118,8.038]],
  groundNapM: 0.595,
  parts: [
  {
    vertices: [
      [-4.701,4.839,-0.55],
      [0.2,6.739,-0.55],
      [4.231,-3.668,-0.55],
      [4.708,-4.866,-0.55],
      [-0.204,-6.771,-0.55],
      [4.381,-4.043,-0.55],
      [-0.31,-6.496,-0.55],
      [0.2,6.739,14.518],
      [-4.701,4.839,14.575],
      [4.231,-3.668,14.264],
      [-0.31,-6.496,12.106],
      [-0.204,-6.771,11.946],
      [-0.31,-6.496,14.299],
      [4.708,-4.866,11.939],
      [4.381,-4.043,12.422],
      [4.381,-4.043,14.255],
    ],
    faces: [
      [0,1,2],
      [6,5,3],
      [3,4,6],
      [6,0,2],
      [5,6,2],
      [0,8,7],
      [7,1,0],
      [1,7,9],
      [9,2,1],
      [11,6,4],
      [6,11,10],
      [10,0,6],
      [10,12,8],
      [0,10,8],
      [13,4,3],
      [4,13,11],
      [12,10,14],
      [14,15,12],
      [5,14,13],
      [13,3,5],
      [2,9,14],
      [14,5,2],
      [15,14,9],
      [10,11,13],
      [13,14,10],
      [8,12,9],
      [9,7,8],
      [15,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.2,6.75],[-4.701,4.851]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.0,0.72],[5.08,7.4,0.58],[8.3,10.62,0.58],[11.52,13.84,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.48,
    sill: true,
    ledge: 4.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-113-amsterdam",
  name: "Jacob van Lennepkade 113",
  description: "De gevel aan de waterzijde is circa 5,26 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00441/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
