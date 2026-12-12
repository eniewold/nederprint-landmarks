// Admiralengracht 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012117750",
  origin: [118990.49,486514.68],
  groundHeight: 43.862,
  groundSamplePoints: [[-6.42,-0.63],[-6.272,-2.123],[-6.568,0.862],[-7.465,-0.734]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [-5.371,2.48,-0.55],
      [4.78,3.484,-0.55],
      [5.37,-2.487,-0.55],
      [-4.781,-3.491,-0.55],
      [4.78,3.484,12.954],
      [-5.371,2.48,13.162],
      [5.37,-2.487,12.956],
      [-4.781,-3.491,13.163],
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
    line: [[-5.372,2.488],[-4.781,-3.483]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.38,0.72],[4.57,6.62,0.65],[7.63,9.69,0.65],[10.7,12.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.12,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-16-amsterdam",
  name: "Admiralengracht 16",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01135/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
