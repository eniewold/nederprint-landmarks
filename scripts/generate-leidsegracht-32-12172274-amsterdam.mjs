// Leidsegracht 32 · pand 172274 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172274",
  origin: [120806.21,486709.24],
  groundHeight: 44.267,
  groundSamplePoints: [[1.771,-3.104],[0.893,-3.604],[2.649,-2.603],[2.291,-4.016]],
  groundNapM: 1.277,
  parts: [
  {
    vertices: [
      [2.859,-0.946,-0.55],
      [-0.653,-2.948,-0.55],
      [-2.86,0.923,-0.55],
      [0.666,2.908,-0.55],
      [-0.653,-2.948,12.07],
      [2.859,-0.946,12.084],
      [0.666,2.908,12.036],
      [-2.86,0.923,12.022],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.654,-2.932],[2.858,-0.93]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.37,0.72],[5.45,7.97,0.58],[8.87,11.39,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.03,
    sill: true,
    ledge: 4.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-32-12172274-amsterdam",
  name: "Leidsegracht 32 · pand 172274",
  description: "De gevel aan de waterzijde is circa 4,04 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01779/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
