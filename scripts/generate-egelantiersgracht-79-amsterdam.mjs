// Egelantiersgracht 79 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172886",
  origin: [120562.05,487662.08],
  groundHeight: 43.259,
  groundSamplePoints: [[-4.483,12.4],[-5.393,12.07],[-3.572,12.731],[-4.841,13.387]],
  groundNapM: 0.269,
  parts: [
  {
    vertices: [
      [-2.198,11.782,-0.55],
      [5.84,-10.474,-0.55],
      [2.189,-11.773,-0.55],
      [-5.84,10.459,-0.55],
      [-2.259,11.736,-0.55],
      [0.99,2.955,-0.55],
      [-1.503,-1.548,-0.55],
      [-2.259,11.736,11.134],
      [-5.84,10.459,11.16],
      [-1.175,2.109,11.001],
      [-1.175,2.109,2.888],
      [0.614,2.276,3.369],
      [0.614,2.276,10.982],
      [-0.489,0.283,10.97],
      [-0.489,0.283,2.942],
      [2.189,-11.773,2.818],
      [5.84,-10.474,3.865],
      [-1.503,-1.548,2.551],
      [-1.503,-1.548,10.959],
      [0.99,2.955,10.986],
      [0.99,2.955,3.514],
      [-2.198,11.782,11.134],
    ],
    faces: [
      [6,1,2],
      [5,3,4],
      [4,0,5],
      [1,6,5],
      [3,5,6],
      [3,8,7],
      [7,4,3],
      [9,10,11],
      [11,12,9],
      [10,9,14],
      [13,14,9],
      [15,2,1],
      [1,16,15],
      [17,6,2],
      [2,15,17],
      [17,3,6],
      [17,18,8],
      [3,17,8],
      [14,13,18],
      [18,17,14],
      [0,21,20],
      [20,5,0],
      [19,20,21],
      [4,7,21],
      [21,0,4],
      [5,20,1],
      [16,1,20],
      [20,19,12],
      [12,11,20],
      [15,16,17],
      [14,17,16],
      [11,10,14],
      [20,11,16],
      [11,14,16],
      [18,13,9],
      [7,8,9],
      [19,21,7],
      [9,12,19],
      [18,9,8],
      [9,19,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.201,11.793],[-5.843,10.47]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.05,0.72],[5.13,7.35,0.58],[8.25,10.46,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.1,
    sill: true,
    ledge: 4.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-79-amsterdam",
  name: "Egelantiersgracht 79",
  description: "De gevel aan de waterzijde is circa 3,87 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00789/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
