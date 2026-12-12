// Nieuwe Prinsengracht 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181189",
  origin: [122500.42,486327.76],
  groundHeight: 44.078,
  groundSamplePoints: [[-2.401,8.181],[-3.598,7.829],[-1.204,8.534],[-2.697,9.188]],
  groundNapM: 1.088,
  parts: [
  {
    vertices: [
      [-4.418,6.184,-0.55],
      [0.371,7.593,-0.55],
      [4.412,-6.174,-0.55],
      [-0.379,-7.579,-0.55],
      [0.371,7.593,18.843],
      [-4.418,6.184,18.884],
      [4.412,-6.174,17.755],
      [-0.379,-7.579,17.796],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[0.375,7.591],[-4.414,6.181]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.98,0.72],[4.17,6.16,0.65],[7.17,9.16,0.65],[10.17,12.16,0.65],[13.17,15.15,0.65],[16.16,18.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.79,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-110-amsterdam",
  name: "Nieuwe Prinsengracht 110",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02529/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
