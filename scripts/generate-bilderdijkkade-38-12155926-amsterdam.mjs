// Bilderdijkkade 38 · pand 155926 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012155926",
  origin: [119682.03,486940.95],
  groundHeight: 43.992,
  groundSamplePoints: [[7.086,2.834],[7.655,1.438],[6.518,4.231],[8.059,3.23]],
  groundNapM: 1.002,
  parts: [
  {
    vertices: [
      [-7.31,0.188,-0.55],
      [4.7,5.117,-0.55],
      [6.975,-0.47,-0.55],
      [-4.367,-5.013,-0.55],
      [-5.579,-2.172,-0.55],
      [-6.24,-2.433,-0.55],
      [4.7,5.117,15.905],
      [-7.31,0.188,15.727],
      [-6.24,-2.433,15.727],
      [-5.579,-2.172,15.736],
      [-4.367,-5.013,15.737],
      [6.975,-0.47,15.905],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.973,-0.468],[4.699,5.119]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.29,0.72],[3.92,5.92,0.65],[6.93,8.92,0.65],[10.0,12.0,0.65],[13.17,15.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.86,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-38-12155926-amsterdam",
  name: "Bilderdijkkade 38 · pand 155926",
  description: "De gevel aan de waterzijde is circa 6,03 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00922/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
