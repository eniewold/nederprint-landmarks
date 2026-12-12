// Jacob van Lennepkade 360 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166158",
  origin: [119140.26,486213.15],
  groundHeight: 43.762,
  groundSamplePoints: [[2.823,-7.361],[4.053,-6.889],[1.593,-7.833],[3.199,-8.341]],
  groundNapM: 0.772,
  parts: [
  {
    vertices: [
      [-4.805,5.149,-0.55],
      [0.113,7.042,-0.55],
      [4.8,-5.168,-0.55],
      [-0.12,-7.055,-0.55],
      [-4.523,4.414,-0.55],
      [0.393,6.313,-0.55],
      [-4.805,5.149,12.022],
      [-4.523,4.414,14.101],
      [-0.12,-7.055,14.581],
      [0.113,7.042,12.001],
      [4.8,-5.168,14.541],
      [0.393,6.313,14.061],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [7,4,3],
      [3,8,7],
      [0,6,9],
      [9,1,0],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,2],
      [10,2,11],
      [6,7,9],
      [11,9,7],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.12,-7.044],[4.8,-5.157]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.74,0.72],[3.93,5.65,0.65],[6.66,8.39,0.65],[9.4,11.12,0.65],[12.13,13.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.5,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-360-amsterdam",
  name: "Jacob van Lennepkade 360",
  description: "De gevel aan de waterzijde is circa 5,27 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00418/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
