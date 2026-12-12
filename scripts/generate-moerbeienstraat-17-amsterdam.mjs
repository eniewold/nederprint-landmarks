// Moerbeienstraat 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012104957",
  origin: [121859.84,491418.66],
  groundHeight: 44.264,
  groundSamplePoints: [[4.821,-1.335],[5.154,-0.13],[4.488,-2.54],[5.833,-1.614]],
  groundNapM: 1.274,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.849,3.39,-0.55],
      [4.185,1.449,-0.55],
      [2.855,-3.37,-0.55],
      [-4.181,-1.429,-0.55],
      [4.185,1.449,7.215],
      [-2.849,3.39,7.175],
      [2.855,-3.37,7.207],
      [-4.181,-1.429,7.167],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.854,-3.385],[4.185,1.434]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.17,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-17-amsterdam",
  name: "Moerbeienstraat 17",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00116/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
