// Jacob Catskade 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160900",
  origin: [120284.51,488334.75],
  groundHeight: 43.601,
  groundSamplePoints: [[2.986,-8.121],[1.933,-8.525],[4.038,-7.717],[3.362,-9.102]],
  groundNapM: 0.611,
  parts: [
  {
    vertices: [
      [4.607,-6.052,-0.55],
      [0.397,-7.667,-0.55],
      [-4.252,4.441,-0.55],
      [-3.176,8.088,-0.55],
      [-1.124,8.876,-0.55],
      [-2.098,5.279,-0.55],
      [-0.095,6.196,-0.55],
      [-3.176,8.088,13.775],
      [-2.098,5.279,13.772],
      [-0.095,6.196,16.193],
      [-0.095,6.196,13.787],
      [-2.098,5.279,16.201],
      [-4.252,4.441,16.203],
      [0.397,-7.667,16.779],
      [-1.124,8.876,13.79],
      [4.607,-6.052,16.776],
    ],
    faces: [
      [6,3,4],
      [5,6,0],
      [5,1,2],
      [3,6,5],
      [1,5,0],
      [8,3,5],
      [3,8,7],
      [8,11,10],
      [9,10,11],
      [2,12,8],
      [8,5,2],
      [11,8,12],
      [12,2,1],
      [1,13,12],
      [4,14,10],
      [10,6,4],
      [3,7,4],
      [14,4,7],
      [10,9,15],
      [0,6,10],
      [10,15,0],
      [15,1,0],
      [1,15,13],
      [8,10,7],
      [14,7,10],
      [11,12,13],
      [15,9,11],
      [11,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.397,-7.669],[4.607,-6.053]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.85,0.72],[5.67,8.55,0.58],[9.15,12.03,0.58],[12.93,15.81,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.73,
    sill: true,
    ledge: 5.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-36-amsterdam",
  name: "Jacob Catskade 36",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02087/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
