// Nico Jessekade 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166090",
  origin: [128579.14,484856.03],
  groundHeight: 44.885,
  groundSamplePoints: [[-3.442,3.033],[-2.106,4.547],[-4.778,1.518],[-4.229,3.727]],
  groundNapM: 1.895,
  parts: [
  {
    vertices: [
      [-0.226,-5.169,-0.55],
      [-5.101,-0.888,-0.55],
      [0.243,5.17,-0.55],
      [5.091,0.889,-0.55],
      [-5.101,-0.888,8.971],
      [-0.226,-5.169,9.021],
      [5.091,0.889,9.02],
      [0.243,5.17,8.969],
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
    line: [[0.243,5.168],[-5.102,-0.889]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.62,0.65],[6.63,8.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.93,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "nico-jessekade-9-amsterdam",
  name: "Nico Jessekade 9",
  description: "De gevel aan de waterzijde is circa 8,08 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
