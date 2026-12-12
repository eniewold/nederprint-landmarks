// Jacob van Lennepkade 221 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167174",
  origin: [119201.35,486171.29],
  groundHeight: 43.499,
  groundSamplePoints: [[-2.482,6.381],[-1.289,6.845],[-3.675,5.917],[-2.863,7.36]],
  groundNapM: 0.509,
  parts: [
  {
    vertices: [
      [4.385,-4.206,-0.55],
      [-0.386,-6.065,-0.55],
      [-4.378,4.184,-0.55],
      [0.394,6.039,-0.55],
      [-2.026,5.098,-0.55],
      [-1.273,5.391,-0.55],
      [0.783,5.04,-0.55],
      [-4.03,3.288,-0.55],
      [-2.026,5.098,16.925],
      [-2.026,5.098,14.115],
      [-2.93,3.688,16.875],
      [-4.378,4.184,14.242],
      [-4.03,3.288,16.864],
      [-0.386,-6.065,16.489],
      [0.394,6.039,13.984],
      [-1.273,5.391,14.074],
      [4.385,-4.206,16.54],
      [0.783,5.04,16.911],
      [-1.273,5.391,16.933],
      [-0.439,4.595,16.899],
    ],
    faces: [
      [6,5,3],
      [6,0,1],
      [4,7,2],
      [5,6,4],
      [7,6,1],
      [7,4,6],
      [8,9,10],
      [11,2,7],
      [7,12,11],
      [13,7,1],
      [7,13,12],
      [5,15,14],
      [14,3,5],
      [13,1,0],
      [0,16,13],
      [3,14,6],
      [17,6,14],
      [6,17,16],
      [16,0,6],
      [18,19,15],
      [2,11,9],
      [9,4,2],
      [9,8,18],
      [5,4,15],
      [9,18,15],
      [9,15,4],
      [17,14,19],
      [15,19,14],
      [12,10,11],
      [9,11,10],
      [16,17,19],
      [12,13,10],
      [18,8,19],
      [16,19,13],
      [10,13,19],
      [10,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.393,6.051],[-4.379,4.195]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.7,3.08,0.72],[3.83,5.74,0.65],[6.75,8.65,0.65],[9.66,11.57,0.65],[12.58,14.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.41,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-221-amsterdam",
  name: "Jacob van Lennepkade 221",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00493/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
