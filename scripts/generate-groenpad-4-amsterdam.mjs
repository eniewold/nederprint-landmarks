// Groenpad 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106404",
  origin: [115396.12,486075.77],
  groundHeight: 42.464,
  groundSamplePoints: [[2.417,-7.526],[2.738,-8.526],[-2.536,-9.116],[7.369,-5.936]],
  groundNapM: -0.526,
  courts: 0,
  parts: [
  {
    vertices: [
      [11.908,-3.055,-0.55],
      [-7.902,-9.413,-0.55],
      [-11.915,3.063,-0.55],
      [6.903,9.122,-0.55],
      [7.889,9.425,-0.55],
      [-7.902,-9.413,5.893],
      [11.908,-3.055,5.886],
      [-11.915,3.063,5.835],
      [6.903,9.122,5.828],
      [7.889,9.425,5.828],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,1,0],
      [1,6,5],
      [7,2,1],
      [1,5,7],
      [2,7,8],
      [8,3,2],
      [4,9,0],
      [6,0,9],
      [3,8,9],
      [9,4,3],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.901,-9.42],[11.909,-3.061]],
    margin: 0.24,
    bays: 10,
    entrance: 5,
    storeys: [[0.53,2.65,0.72],[3.84,5.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.85,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-4-amsterdam",
  name: "Groenpad 4",
  description: "De gevel aan de waterzijde is circa 20,81 m breed met een uitstekende daklijst. Het model heeft 10 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_08-44-18_00405/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
