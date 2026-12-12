// Admiralengracht 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012091775",
  origin: [118987.54,486544.54],
  groundHeight: 43.657,
  groundSamplePoints: [[-6.423,-0.636],[-6.275,-2.129],[-6.571,0.856],[-7.468,-0.74]],
  groundNapM: 0.667,
  parts: [
  {
    vertices: [
      [-5.374,2.473,-0.55],
      [4.777,3.478,-0.55],
      [5.367,-2.492,-0.55],
      [-4.783,-3.497,-0.55],
      [4.777,3.478,12.256],
      [-5.374,2.473,12.436],
      [5.367,-2.492,12.281],
      [-4.783,-3.497,12.461],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-5.375,2.482],[-4.784,-3.489]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.92,0.72],[4.11,5.98,0.65],[6.99,8.87,0.65],[9.88,11.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.4,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-26-amsterdam",
  name: "Admiralengracht 26",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01141/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
