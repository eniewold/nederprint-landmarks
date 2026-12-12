// Jacob van Lennepkade 358 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157966",
  origin: [119145.18,486215.03],
  groundHeight: 43.708,
  groundSamplePoints: [[2.821,-7.381],[4.055,-6.92],[1.586,-7.841],[3.188,-8.365]],
  groundNapM: 0.718,
  parts: [
  {
    vertices: [
      [4.818,-5.207,-0.55],
      [-0.12,-7.048,-0.55],
      [-4.807,5.162,-0.55],
      [0.111,7.054,-0.55],
      [0.347,6.441,-0.55],
      [-4.557,4.511,-0.55],
      [-0.737,6.225,13.986],
      [-0.737,6.225,13.142],
      [-1.329,5.695,13.999],
      [-4.557,4.511,14.005],
      [-0.12,-7.048,14.499],
      [-4.807,5.162,11.974],
      [0.111,7.054,11.725],
      [4.818,-5.207,14.488],
      [0.347,6.441,13.636],
      [0.347,6.441,13.99],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [4,2,3],
      [2,4,5],
      [7,8,6],
      [9,5,1],
      [1,10,9],
      [11,2,5],
      [5,9,11],
      [2,11,12],
      [12,3,2],
      [13,1,0],
      [1,13,10],
      [14,15,13],
      [0,4,14],
      [14,13,0],
      [7,6,14],
      [15,14,6],
      [3,12,4],
      [14,4,12],
      [10,13,8],
      [8,9,10],
      [15,6,8],
      [15,8,13],
      [9,8,11],
      [12,11,7],
      [7,14,12],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.12,-7.037],[4.818,-5.195]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.63,0.65],[6.64,8.35,0.65],[9.36,11.08,0.65],[12.09,13.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.44,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-358-amsterdam",
  name: "Jacob van Lennepkade 358",
  description: "De gevel aan de waterzijde is circa 5,27 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00417/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
