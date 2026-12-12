// Prinsengracht 482 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172439",
  origin: [120802.83,486374.16],
  groundHeight: 43.78,
  groundSamplePoints: [[6.276,5.531],[7.092,4.634],[5.461,6.428],[7.053,6.238]],
  groundNapM: 0.79,
  parts: [
  {
    vertices: [
      [3.647,6.41,-0.55],
      [6.909,2.823,-0.55],
      [-3.601,-6.412,-0.55],
      [-6.933,-2.84,-0.55],
      [6.909,2.823,13.488],
      [3.647,6.41,13.541],
      [-3.601,-6.412,13.893],
      [-6.933,-2.84,13.948],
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
    line: [[6.909,2.829],[3.646,6.417]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.52,0.65],[7.53,9.68,0.65],[10.69,12.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.47,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-482-amsterdam",
  name: "Prinsengracht 482",
  description: "De gevel aan de waterzijde is circa 4,85 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02458/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
