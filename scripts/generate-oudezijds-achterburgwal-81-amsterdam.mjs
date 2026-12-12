// Oudezijds Achterburgwal 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178992",
  origin: [121729.4,487316.61],
  groundHeight: 43.448,
  groundSamplePoints: [[-13.488,7.629],[-12.667,8.867],[-14.31,6.39],[-14.364,8.209]],
  groundNapM: 0.458,
  parts: [
  {
    vertices: [
      [13.689,-4.012,-0.55],
      [10.577,-9.476,-0.55],
      [-14.006,4.406,-0.55],
      [-10.72,9.359,-0.55],
      [10.577,-9.476,13.973],
      [13.689,-4.012,13.934],
      [-10.72,9.359,13.981],
      [-14.006,4.406,14.018],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.721,9.359],[-14.006,4.406]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.83,0.72],[4.91,7.11,0.58],[8.01,10.21,0.58],[11.11,13.31,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.95,
    sill: true,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-81-amsterdam",
  name: "Oudezijds Achterburgwal 81",
  description: "De gevel aan de waterzijde is circa 5,94 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01502/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
