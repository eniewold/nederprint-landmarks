// Morellenstraat 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100110",
  origin: [121911.08,491603.7],
  groundHeight: 44.212,
  groundSamplePoints: [[4.832,-1.319],[4.496,-2.535],[5.167,-0.104],[5.844,-1.599]],
  groundNapM: 1.222,
  parts: [
  {
    vertices: [
      [-2.837,3.427,-0.55],
      [4.202,1.486,-0.55],
      [2.859,-3.376,-0.55],
      [-4.19,-1.477,-0.55],
      [4.202,1.486,7.241],
      [-2.837,3.427,7.2],
      [2.859,-3.376,7.252],
      [-4.19,-1.477,7.21],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.859,-3.391],[4.202,1.471]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.52,6.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.2,
    sill: false,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-13-amsterdam",
  name: "Morellenstraat 13",
  description: "De gevel aan de waterzijde is circa 5,04 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_12-33-25_00971/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
