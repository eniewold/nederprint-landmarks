// Bilderdijkstraat 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158387",
  origin: [119882.42,487281.6],
  groundHeight: 44.824,
  groundSamplePoints: [[-7.547,3.094],[-6.98,4.49],[-8.114,1.698],[-8.52,3.489]],
  groundNapM: 1.834,
  parts: [
  {
    vertices: [
      [5.145,-5.385,-0.55],
      [-7.43,-0.209,-0.55],
      [-5.162,5.375,-0.55],
      [7.438,0.188,-0.55],
      [5.367,1.041,-0.55],
      [3.176,-4.574,-0.55],
      [5.367,1.041,16.769],
      [-5.162,5.375,16.894],
      [7.438,0.188,13.264],
      [-7.43,-0.209,16.867],
      [3.176,-4.574,16.74],
      [5.145,-5.385,13.409],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,6],
      [6,4,2],
      [4,6,8],
      [8,3,4],
      [10,1,5],
      [1,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.162,5.377],[-7.431,-0.206]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.58,0.65],[7.59,9.79,0.65],[10.8,12.99,0.65],[14.0,16.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.83,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkstraat-3-amsterdam",
  name: "Bilderdijkstraat 3",
  description: "De gevel aan de waterzijde is circa 6,03 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00984/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
