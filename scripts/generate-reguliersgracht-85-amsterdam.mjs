// Reguliersgracht 85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177812",
  origin: [121569.65,486017.51],
  groundHeight: 43.532,
  groundSamplePoints: [[-5.147,-0.841],[-5.191,0.378],[-5.102,-2.061],[-6.196,-0.879]],
  groundNapM: 0.542,
  parts: [
  {
    vertices: [
      [-3.887,1.66,-0.55],
      [3.842,2.602,-0.55],
      [4.677,-0.646,-0.55],
      [-3.71,-3.218,-0.55],
      [-1.779,1.917,-0.55],
      [4.139,1.448,-0.55],
      [-3.809,-0.474,-0.55],
      [-3.839,0.36,-0.55],
      [3.842,2.602,10.372],
      [-1.779,1.917,9.147],
      [4.139,1.448,12.812],
      [-3.809,-0.474,13.692],
      [-3.809,-0.474,12.987],
      [-3.71,-3.218,9.663],
      [4.677,-0.646,9.523],
      [-2.037,-0.205,13.265],
      [-3.839,0.36,11.306],
      [-3.887,1.66,11.142],
      [-1.779,1.917,10.929],
      [-1.579,1.043,11.024],
      [-1.579,1.043,10.985],
      [-1.699,0.987,11.041],
    ],
    faces: [
      [4,1,5],
      [4,2,3],
      [4,6,7],
      [7,0,4],
      [2,4,5],
      [6,4,3],
      [4,9,1],
      [8,1,9],
      [1,8,5],
      [10,5,8],
      [13,6,3],
      [12,13,11],
      [6,13,12],
      [14,3,2],
      [3,14,13],
      [11,15,12],
      [16,7,6],
      [6,12,16],
      [17,0,7],
      [7,16,17],
      [0,17,9],
      [9,4,0],
      [18,9,17],
      [9,18,20],
      [19,20,18],
      [20,19,21],
      [5,10,14],
      [14,2,5],
      [17,16,21],
      [19,18,21],
      [17,21,18],
      [15,11,13],
      [15,14,10],
      [14,15,13],
      [16,12,15],
      [8,9,20],
      [21,15,20],
      [21,16,15],
      [8,20,10],
      [10,20,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.886,1.647],[-3.709,-3.231]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.17,0.72],[4.18,5.7,0.58],[6.67,8.18,0.58],[9.08,10.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.96,
    sill: true,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-85-amsterdam",
  name: "Reguliersgracht 85",
  description: "De gevel aan de waterzijde is circa 4,88 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00722/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
