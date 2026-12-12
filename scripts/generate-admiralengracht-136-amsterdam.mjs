// Admiralengracht 136 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081676",
  origin: [118931.66,486964.79],
  groundHeight: 43.581,
  groundSamplePoints: [[-6.324,-1.138],[-6.039,-2.737],[-6.61,0.462],[-7.358,-1.322]],
  groundNapM: 0.591,
  parts: [
  {
    vertices: [
      [-5.566,2.291,-0.55],
      [4.421,4.099,-0.55],
      [5.577,-2.297,-0.55],
      [-4.424,-4.106,-0.55],
      [-0.119,3.278,-0.55],
      [1.302,-3.071,-0.55],
      [4.421,4.099,12.301],
      [-0.119,3.278,12.391],
      [1.302,-3.071,14.583],
      [1.302,-3.071,12.445],
      [-0.119,3.278,14.59],
      [-4.424,-4.106,14.671],
      [5.577,-2.297,12.36],
      [-5.566,2.291,14.674],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [7,10,9],
      [8,9,10],
      [9,3,5],
      [9,8,11],
      [3,9,11],
      [1,6,2],
      [12,2,6],
      [11,0,3],
      [0,11,13],
      [12,5,2],
      [5,12,9],
      [0,13,7],
      [7,4,0],
      [10,7,13],
      [6,7,9],
      [9,12,6],
      [11,8,10],
      [10,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.566,2.299],[-4.424,-4.1]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.7,0.65],[6.71,8.46,0.65],[9.47,11.23,0.65],[12.24,13.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.63,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-136-amsterdam",
  name: "Admiralengracht 136",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01226/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
