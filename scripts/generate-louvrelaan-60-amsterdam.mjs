// Louvrelaan 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132353",
  origin: [117083.54,486855.67],
  groundHeight: 42.346,
  groundSamplePoints: [[-0.085,6.285],[1.282,6.301],[-1.452,6.269],[-0.097,7.335]],
  groundNapM: -0.644,
  parts: [
  {
    vertices: [
      [2.665,4.952,-0.55],
      [2.799,-4.913,-0.55],
      [-2.668,-4.976,-0.55],
      [-2.802,4.889,-0.55],
      [2.799,-4.913,8.267],
      [2.665,4.952,8.291],
      [-2.668,-4.976,8.276],
      [-2.802,4.889,8.3],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.665,4.967],[-2.803,4.903]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.54,0.72],[3.73,5.16,0.65],[6.17,7.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.25,
    sill: false,
    ledge: 3.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-60-amsterdam",
  name: "Louvrelaan 60",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00798/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
