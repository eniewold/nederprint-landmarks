// Oudezijds Achterburgwal 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177985",
  origin: [121828.94,487484.17],
  groundHeight: 43.678,
  groundSamplePoints: [[-3.966,2.445],[-3.517,3.104],[-4.415,1.786],[-4.834,3.037]],
  groundNapM: 0.688,
  parts: [
  {
    vertices: [
      [-3.749,0.371,-0.55],
      [-2.029,3.057,-0.55],
      [3.555,-0.204,-0.55],
      [2.248,-3.127,-0.55],
      [-2.029,3.057,9.662],
      [-3.749,0.371,9.662],
      [3.555,-0.204,9.751],
      [2.248,-3.127,9.758],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.952,3.003],[-3.749,0.367]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.3,0.58],[7.2,8.99,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.63,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-15-amsterdam",
  name: "Oudezijds Achterburgwal 15",
  description: "De gevel aan de waterzijde is circa 3,19 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
