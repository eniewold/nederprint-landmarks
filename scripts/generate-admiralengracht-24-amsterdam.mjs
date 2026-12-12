// Admiralengracht 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123237",
  origin: [118988.13,486538.57],
  groundHeight: 43.667,
  groundSamplePoints: [[-6.423,-0.637],[-6.275,-2.13],[-6.57,0.856],[-7.467,-0.741]],
  groundNapM: 0.677,
  parts: [
  {
    vertices: [
      [-5.373,2.473,-0.55],
      [4.777,3.478,-0.55],
      [5.368,-2.493,-0.55],
      [-4.783,-3.498,-0.55],
      [4.777,3.478,12.26],
      [-5.373,2.473,12.46],
      [5.368,-2.493,12.201],
      [-4.783,-3.498,12.403],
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
    line: [[-5.374,2.481],[-4.784,-3.49]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.91,0.72],[4.1,5.97,0.65],[6.98,8.85,0.65],[9.86,11.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.37,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-24-amsterdam",
  name: "Admiralengracht 24",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01140/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
