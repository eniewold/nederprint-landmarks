// Majanggracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012094605",
  origin: [123876.59,487926.35],
  groundHeight: 43.401,
  groundSamplePoints: [[-6.68,1.951],[-6.365,3.028],[-6.995,0.873],[-7.688,2.245]],
  groundNapM: 0.411,
  parts: [
  {
    vertices: [
      [-4.752,3.712,-0.55],
      [6.013,0.565,-0.55],
      [4.752,-3.746,-0.55],
      [-6.013,-0.597,-0.55],
      [0.635,2.138,-0.55],
      [-0.304,-2.267,-0.55],
      [0.635,2.138,13.3],
      [-4.752,3.712,13.278],
      [6.013,0.565,16.048],
      [0.635,2.138,16.052],
      [-6.013,-0.597,13.419],
      [-0.304,-2.267,13.443],
      [-0.304,-2.267,16.043],
      [4.752,-3.746,16.039],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [6,9,8],
      [1,4,6],
      [6,8,1],
      [10,3,5],
      [5,11,10],
      [9,6,11],
      [11,12,9],
      [1,8,13],
      [13,2,1],
      [7,0,3],
      [3,10,7],
      [11,5,2],
      [11,13,12],
      [13,11,2],
      [11,6,10],
      [7,10,6],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.754,3.727],[-6.014,-0.583]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.13,0.72],[4.32,6.42,0.65],[7.43,9.52,0.65],[10.53,12.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.27,
    sill: false,
    ledge: 3.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-11-amsterdam",
  name: "Majanggracht 11",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02874/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
