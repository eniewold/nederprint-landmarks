// Stoutenburggracht 35–42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071392",
  origin: [127564.74,478575.03],
  groundHeight: 41.936,
  groundSamplePoints: [[-0.002,7.213],[4.052,7.212],[-4.056,7.215],[-0.001,8.264]],
  groundNapM: -1.054,
  parts: [
  {
    vertices: [
      [-8.115,-5.859,-0.55],
      [-8.109,5.868,-0.55],
      [8.106,5.861,-0.55],
      [8.101,-5.865,-0.55],
      [-8.109,5.868,11.233],
      [-8.115,-5.859,11.231],
      [8.106,5.861,11.235],
      [8.101,-5.865,11.233],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.105,5.86],[-8.11,5.867]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.62,0.72],[3.81,5.38,0.65],[6.39,7.97,0.65],[8.98,10.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.19,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoutenburggracht-3542-amsterdam",
  name: "Stoutenburggracht 35–42",
  description: "De gevel aan de waterzijde is circa 16,22 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00507/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
