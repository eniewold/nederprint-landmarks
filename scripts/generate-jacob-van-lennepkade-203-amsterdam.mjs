// Jacob van Lennepkade 203 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166536",
  origin: [119292.12,486206.03],
  groundHeight: 43.646,
  groundSamplePoints: [[-2.575,6.692],[-1.417,7.136],[-3.732,6.247],[-2.951,7.672]],
  groundNapM: 0.656,
  parts: [
  {
    vertices: [
      [4.409,-4.547,-0.55],
      [-0.219,-6.333,-0.55],
      [-4.406,4.53,-0.55],
      [0.225,6.309,-0.55],
      [-1.561,5.623,-0.55],
      [0.591,5.36,-0.55],
      [0.225,6.309,14.138],
      [-1.561,5.623,14.156],
      [0.591,5.36,16.126],
      [0.591,5.36,16.075],
      [-1.561,5.623,16.106],
      [-0.219,-6.333,16.357],
      [4.409,-4.547,16.352],
      [-4.406,4.53,16.109],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [4,7,6],
      [6,3,4],
      [7,10,9],
      [8,9,10],
      [3,6,5],
      [9,5,6],
      [12,1,0],
      [1,12,11],
      [9,8,12],
      [0,5,9],
      [9,12,0],
      [13,2,1],
      [1,11,13],
      [2,13,7],
      [7,4,2],
      [10,7,13],
      [6,7,9],
      [12,8,11],
      [13,11,8],
      [10,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.225,6.321],[-4.406,4.542]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.11,0.72],[5.04,7.84,0.65],[8.55,11.34,0.65],[12.35,15.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.07,
    sill: false,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-203-amsterdam",
  name: "Jacob van Lennepkade 203",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00513/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
