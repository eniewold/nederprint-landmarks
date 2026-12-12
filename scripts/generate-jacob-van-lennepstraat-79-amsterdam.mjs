// Jacob van Lennepstraat 79 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153432",
  origin: [119909.83,486560.84],
  groundHeight: 44.25,
  groundSamplePoints: [[-3.962,-2.448],[-3.29,-4.063],[-4.634,-0.834],[-4.931,-2.852]],
  groundNapM: 1.26,
  parts: [
  {
    vertices: [
      [-1.37,-5.148,-0.55],
      [-4.06,1.311,-0.55],
      [-3.26,3.412,-0.55],
      [1.074,5.353,-0.55],
      [4.545,-2.677,-0.55],
      [1.69,-3.87,-0.55],
      [-3.494,2.796,-0.55],
      [1.221,5.012,-0.55],
      [-3.494,2.796,13.772],
      [-4.06,1.311,12.83],
      [-3.26,3.412,13.036],
      [1.074,5.353,13.065],
      [-1.37,-5.148,12.906],
      [1.221,5.012,13.281],
      [1.221,5.012,13.655],
      [0.868,4.892,13.596],
      [1.69,-3.87,15.802],
      [4.545,-2.677,13.177],
      [-0.94,2.57,15.768],
    ],
    faces: [
      [5,0,1],
      [7,2,3],
      [7,4,5],
      [5,1,6],
      [2,7,6],
      [7,5,6],
      [9,6,1],
      [6,9,8],
      [10,2,6],
      [6,8,10],
      [2,10,3],
      [11,3,10],
      [9,1,0],
      [0,12,9],
      [13,14,15],
      [3,11,7],
      [13,7,11],
      [14,13,11],
      [17,5,4],
      [5,17,16],
      [7,13,17],
      [17,4,7],
      [12,0,5],
      [5,16,12],
      [10,8,18],
      [15,14,11],
      [10,18,15],
      [15,11,10],
      [18,16,17],
      [13,15,18],
      [18,17,13],
      [8,9,18],
      [16,18,12],
      [9,12,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.06,1.3],[-1.371,-5.159]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.61,0.72],[4.69,6.73,0.58],[7.63,9.68,0.58],[10.58,12.62,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.26,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepstraat-79-amsterdam",
  name: "Jacob van Lennepstraat 79",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01675/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
