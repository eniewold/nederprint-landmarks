// Admiralengracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147711",
  origin: [118992.26,486496.77],
  groundHeight: 44.321,
  groundSamplePoints: [[-6.418,-0.633],[-6.27,-2.126],[-6.566,0.859],[-7.463,-0.737]],
  groundNapM: 1.331,
  parts: [
  {
    vertices: [
      [5.372,-2.491,-0.55],
      [-4.779,-3.494,-0.55],
      [-5.37,2.476,-0.55],
      [4.781,3.48,-0.55],
      [-4.779,-3.494,12.704],
      [5.372,-2.491,12.51],
      [4.781,3.48,12.498],
      [-5.37,2.476,12.692],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.37,2.485],[-4.779,-3.486]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.11,0.65],[7.12,9.06,0.65],[10.07,12.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.65,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-10-amsterdam",
  name: "Admiralengracht 10",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01131/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
