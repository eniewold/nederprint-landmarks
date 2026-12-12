// Houtmankade 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161916",
  origin: [120861.5,489209.73],
  groundHeight: 44.426,
  groundSamplePoints: [[-5.83,1.419],[-6.419,-0.624],[-5.241,3.461],[-6.839,1.709]],
  groundNapM: 1.436,
  parts: [
  {
    vertices: [
      [-5.71,-3.038,-0.55],
      [-3.355,5.134,-0.55],
      [5.62,2.982,-0.55],
      [5.484,2.41,-0.55],
      [3.696,-4.473,-0.55],
      [3.581,-5.011,-0.55],
      [-0.935,-4.051,-0.55],
      [1.246,4.03,-0.55],
      [1.246,4.03,19.557],
      [-3.355,5.134,15.404],
      [5.62,2.982,15.597],
      [5.484,2.41,15.591],
      [3.696,-4.473,15.647],
      [-5.71,-3.038,15.414],
      [3.581,-5.011,15.629],
      [-0.935,-4.051,19.692],
    ],
    faces: [
      [6,0,1],
      [7,2,3],
      [4,5,6],
      [6,1,7],
      [7,3,4],
      [4,6,7],
      [1,9,7],
      [8,7,9],
      [7,8,10],
      [10,2,7],
      [2,10,11],
      [11,3,2],
      [3,11,4],
      [12,4,11],
      [9,1,0],
      [0,13,9],
      [4,12,14],
      [14,5,4],
      [14,6,5],
      [6,14,15],
      [13,0,6],
      [6,15,13],
      [10,8,11],
      [12,11,8],
      [15,14,12],
      [15,12,8],
      [8,9,15],
      [13,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.355,5.13],[-5.711,-3.041]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.71,3.63,0.72],[4.25,6.24,0.58],[7.39,9.39,0.58],[10.28,12.28,0.58],[13.28,15.28,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.83,
    sill: true,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-29-amsterdam",
  name: "Houtmankade 29",
  description: "De gevel aan de waterzijde is circa 8,5 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00138/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
