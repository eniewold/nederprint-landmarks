// Moerbeienstraat 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101901",
  origin: [121866.51,491442.79],
  groundHeight: 44.253,
  groundSamplePoints: [[4.817,-1.32],[5.156,-0.092],[4.478,-2.548],[5.829,-1.599]],
  groundNapM: 1.263,
  parts: [
  {
    vertices: [
      [-2.845,3.432,-0.55],
      [4.194,1.51,-0.55],
      [2.837,-3.403,-0.55],
      [-4.196,-1.461,-0.55],
      [4.194,1.51,7.227],
      [-2.845,3.432,7.182],
      [2.837,-3.403,7.216],
      [-4.196,-1.461,7.171],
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
    line: [[2.837,-3.417],[4.194,1.496]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.59,0.72],[4.78,6.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.18,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-22-amsterdam",
  name: "Moerbeienstraat 22",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00127/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
