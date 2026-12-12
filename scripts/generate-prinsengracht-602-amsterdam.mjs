// Prinsengracht 602 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176063",
  origin: [121082.97,486158.52],
  groundHeight: 43.905,
  groundSamplePoints: [[1.125,4.884],[2.099,4.649],[0.151,5.119],[1.371,5.905]],
  groundNapM: 0.915,
  parts: [
  {
    vertices: [
      [1.177,-4.02,-0.55],
      [-2.775,-3.117,-0.55],
      [-1.139,4.035,-0.55],
      [2.756,3.096,-0.55],
      [-2.775,-3.117,13.263],
      [1.177,-4.02,13.538],
      [2.756,3.096,13.116],
      [-1.139,4.035,12.841],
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
    line: [[2.757,3.102],[-1.139,4.041]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.93,0.72],[5.45,8.26,0.58],[9.16,11.97,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.89,
    sill: true,
    ledge: 5.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-602-amsterdam",
  name: "Prinsengracht 602",
  description: "De gevel aan de waterzijde is circa 4,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02530/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
