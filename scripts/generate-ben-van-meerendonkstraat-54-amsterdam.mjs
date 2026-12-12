// Ben van Meerendonkstraat 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254928",
  origin: [129114.28,484892.7],
  groundHeight: 45.842,
  groundSamplePoints: [[-4.205,-4.796],[-5.099,-4.009],[-3.312,-5.582],[-4.899,-5.584]],
  groundNapM: 2.852,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.525,-5.358,-0.55],
      [-5.101,-2.213,-0.55],
      [1.641,5.517,-0.55],
      [1.842,5.342,-0.55],
      [1.678,5.154,-0.55],
      [4.867,2.355,-0.55],
      [5.024,2.535,-0.55],
      [5.247,2.339,-0.55],
      [-5.101,-2.213,9.26],
      [-1.525,-5.358,9.274],
      [5.024,2.535,9.448],
      [4.867,2.355,9.444],
      [5.247,2.339,9.449],
      [1.678,5.154,9.431],
      [1.842,5.342,9.435],
      [1.641,5.517,9.434],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [8,1,0],
      [0,9,8],
      [11,6,5],
      [6,11,10],
      [6,10,7],
      [12,7,10],
      [7,12,9],
      [9,0,7],
      [4,13,5],
      [11,5,13],
      [3,14,13],
      [13,4,3],
      [2,15,3],
      [14,3,15],
      [8,2,1],
      [2,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.101,-2.209],[-1.526,-5.355]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.82,0.65],[6.83,8.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.23,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-54-amsterdam",
  name: "Ben van Meerendonkstraat 54",
  description: "De gevel aan de waterzijde is circa 4,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00142/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
