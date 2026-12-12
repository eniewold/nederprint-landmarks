// Lijnbaansgracht 162 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169712",
  origin: [120314.07,487041.69],
  groundHeight: 43.458,
  groundSamplePoints: [[-16.644,-6.876],[-16.106,-8.177],[-17.181,-5.575],[-17.614,-7.277]],
  groundNapM: 0.468,
  parts: [
  {
    vertices: [
      [-14.28,-8.759,-0.55],
      [-16.343,-3.954,-0.55],
      [-16.469,-3.771,-0.55],
      [14.331,8.959,-0.55],
      [16.48,3.755,-0.55],
      [-14.32,-8.974,-0.55],
      [-14.39,-8.805,-0.55],
      [14.331,8.959,12.607],
      [-16.469,-3.771,12.628],
      [-16.343,-3.954,12.627],
      [-14.32,-8.974,12.601],
      [16.48,3.755,12.581],
      [-14.39,-8.805,12.602],
      [-14.28,-8.759,12.602],
    ],
    faces: [
      [1,2,3],
      [0,4,5],
      [5,6,0],
      [0,1,3],
      [4,0,3],
      [2,8,7],
      [7,3,2],
      [9,2,1],
      [2,9,8],
      [11,5,4],
      [5,11,10],
      [3,7,11],
      [11,4,3],
      [10,6,5],
      [6,10,12],
      [12,13,6],
      [0,6,13],
      [13,1,0],
      [1,13,9],
      [7,8,9],
      [10,11,13],
      [13,12,10],
      [7,9,13],
      [7,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-16.471,-3.759],[-14.321,-8.962]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.72],[4.47,6.36,0.58],[7.26,9.14,0.58],[10.04,11.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.57,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-162-amsterdam",
  name: "Lijnbaansgracht 162",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01755/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
