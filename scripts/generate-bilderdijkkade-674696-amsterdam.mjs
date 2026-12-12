// Bilderdijkkade 674–696 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097220",
  origin: [119840.74,486556.78],
  groundHeight: 44.06,
  groundSamplePoints: [[7.75,3.337],[8.769,0.882],[6.732,5.791],[8.72,3.739]],
  groundNapM: 1.07,
  parts: [
  {
    vertices: [
      [4.467,7.741,-0.55],
      [8.451,-1.862,-0.55],
      [8.51,-2.091,-0.55],
      [-4.31,-7.895,-0.55],
      [-8.501,2.314,-0.55],
      [-6.648,3.154,-0.55],
      [8.451,-1.862,15.629],
      [4.467,7.741,15.548],
      [-6.648,3.154,15.514],
      [-8.501,2.314,15.509],
      [-4.31,-7.895,15.595],
      [8.51,-2.091,15.631],
    ],
    faces: [
      [3,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,1],
      [0,7,1],
      [6,1,7],
      [5,8,0],
      [7,0,8],
      [4,9,5],
      [8,5,9],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,8],
      [7,8,6],
      [11,6,10],
      [8,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.54,-2.09],[4.467,7.729]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.94,0.72],[4.13,6.06,0.65],[7.07,9.0,0.65],[10.01,11.94,0.65],[12.95,14.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.52,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-674696-amsterdam",
  name: "Bilderdijkkade 674–696",
  description: "De gevel aan de waterzijde is circa 10,63 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00026/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
