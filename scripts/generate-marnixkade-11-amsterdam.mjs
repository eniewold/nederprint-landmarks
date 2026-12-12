// Marnixkade 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173740",
  origin: [120575.2,488485.34],
  groundHeight: 43.364,
  groundSamplePoints: [[-7.458,2.928],[-6.929,4.275],[-7.988,1.58],[-8.436,3.312]],
  groundNapM: 0.374,
  parts: [
  {
    vertices: [
      [-7.262,-0.261,-0.55],
      [-5.144,5.129,-0.55],
      [6.861,0.413,-0.55],
      [4.85,-4.747,-0.55],
      [5.22,-4.914,-0.55],
      [5.136,-5.13,-0.55],
      [1.652,-3.762,-0.55],
      [-3.897,-1.582,-0.55],
      [-1.83,3.827,-0.55],
      [3.74,1.64,-0.55],
      [-7.262,-0.261,13.537],
      [-3.897,-1.582,17.564],
      [-5.144,5.129,13.565],
      [-1.83,3.827,17.531],
      [1.652,-3.762,17.602],
      [3.74,1.64,17.57],
      [5.136,-5.13,12.19],
      [5.22,-4.914,12.187],
      [4.85,-4.747,12.774],
      [6.861,0.413,12.72],
    ],
    faces: [
      [3,5,6],
      [8,0,1],
      [3,9,2],
      [5,3,4],
      [0,8,7],
      [6,9,3],
      [9,7,8],
      [7,9,6],
      [10,0,7],
      [7,11,10],
      [10,1,0],
      [1,10,12],
      [1,12,8],
      [13,8,12],
      [11,7,6],
      [6,14,11],
      [8,13,9],
      [15,9,13],
      [4,17,5],
      [16,5,17],
      [16,6,5],
      [6,16,14],
      [2,19,3],
      [18,3,19],
      [3,18,17],
      [17,4,3],
      [9,15,19],
      [19,2,9],
      [13,12,10],
      [10,11,13],
      [13,11,15],
      [14,15,11],
      [16,17,18],
      [19,15,14],
      [14,16,18],
      [18,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.143,5.129],[-7.261,-0.261]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.27,3.61,0.72],[4.67,6.91,0.58],[7.81,10.04,0.58],[10.94,13.17,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.09,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-11-amsterdam",
  name: "Marnixkade 11",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02218/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
