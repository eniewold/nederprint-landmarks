// Ben van Meerendonkstraat 144 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252096",
  origin: [129371.34,484665.25],
  groundHeight: 44.715,
  groundSamplePoints: [[-5.182,-5.908],[-6.196,-5.018],[-4.169,-6.798],[-5.875,-6.697]],
  groundNapM: 1.725,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.265,-6.672,-0.55],
      [-6.317,-3.112,-0.55],
      [2.27,6.668,-0.55],
      [5.777,3.585,-0.55],
      [6.334,3.122,-0.55],
      [-2.69,1.019,-0.55],
      [1.352,-2.552,-0.55],
      [1.352,-2.552,9.624],
      [1.352,-2.552,6.763],
      [6.334,3.122,9.74],
      [-2.265,-6.672,6.66],
      [5.777,3.585,9.737],
      [2.27,6.668,9.72],
      [-2.69,1.019,6.744],
      [-2.69,1.019,9.604],
      [-6.317,-3.112,6.64],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [3,4,6],
      [1,6,0],
      [5,3,6],
      [4,9,8],
      [8,6,4],
      [7,8,9],
      [6,8,10],
      [10,0,6],
      [3,11,4],
      [9,4,11],
      [2,12,3],
      [11,3,12],
      [13,2,5],
      [13,14,12],
      [2,13,12],
      [14,13,8],
      [8,7,14],
      [15,5,1],
      [5,15,13],
      [15,1,0],
      [0,10,15],
      [11,12,14],
      [7,9,11],
      [11,14,7],
      [8,13,15],
      [15,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.318,-3.114],[-2.265,-6.673]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,5.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.61,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-144-amsterdam",
  name: "Ben van Meerendonkstraat 144",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04537/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
