// Jacob van Lennepkade 179 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163628",
  origin: [119370.53,486234.04],
  groundHeight: 44.404,
  groundSamplePoints: [[-3.05,8.824],[-2.046,9.168],[-4.053,8.481],[-3.39,9.818]],
  groundNapM: 1.414,
  parts: [
  {
    vertices: [
      [4.519,-1.122,-0.55],
      [6.134,-5.285,-0.55],
      [-0.132,-7.717,-0.55],
      [-5.231,5.419,-0.55],
      [-4.621,6.849,-0.55],
      [-0.622,8.267,-0.55],
      [3.186,-1.635,-0.55],
      [5.555,-3.793,-0.55],
      [3.228,-6.412,-0.55],
      [6.134,-5.285,16.297],
      [5.555,-3.793,13.36],
      [5.555,-3.793,16.957],
      [-4.621,6.849,13.51],
      [-5.231,5.419,13.47],
      [-0.622,8.267,13.582],
      [3.186,-1.635,13.387],
      [-0.132,-7.717,13.212],
      [3.228,-6.412,16.26],
      [3.228,-6.412,13.276],
      [4.519,-1.122,13.412],
    ],
    faces: [
      [6,0,7],
      [7,1,8],
      [6,2,3],
      [3,4,5],
      [6,7,8],
      [6,3,5],
      [2,6,8],
      [10,11,9],
      [1,7,10],
      [10,9,1],
      [13,4,3],
      [4,13,12],
      [4,12,5],
      [14,5,12],
      [5,14,15],
      [15,6,5],
      [16,3,2],
      [3,16,13],
      [18,8,1],
      [18,9,17],
      [9,18,1],
      [16,2,8],
      [8,18,16],
      [0,19,10],
      [10,7,0],
      [6,15,0],
      [19,0,15],
      [17,10,18],
      [10,17,11],
      [13,16,15],
      [14,12,13],
      [10,19,15],
      [18,15,16],
      [15,14,13],
      [10,15,18],
      [17,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.605,8.234],[-4.62,6.86]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.53,0.65],[7.54,9.68,0.65],[10.69,12.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.48,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-179-amsterdam",
  name: "Jacob van Lennepkade 179",
  description: "De gevel aan de waterzijde is circa 4,24 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00409/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
