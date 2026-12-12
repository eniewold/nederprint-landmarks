// Admiralengracht 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012149537",
  origin: [118991.08,486508.71],
  groundHeight: 43.965,
  groundSamplePoints: [[-6.42,-0.631],[-6.272,-2.124],[-6.567,0.861],[-7.464,-0.735]],
  groundNapM: 0.975,
  parts: [
  {
    vertices: [
      [5.371,-2.489,-0.55],
      [-4.78,-3.493,-0.55],
      [-5.371,2.479,-0.55],
      [4.78,3.482,-0.55],
      [-4.78,-3.493,13.084],
      [5.371,-2.489,12.865],
      [4.78,3.482,12.846],
      [-5.371,2.479,13.065],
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
    line: [[-5.371,2.487],[-4.781,-3.484]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.35,0.72],[4.15,6.19,0.65],[7.37,9.41,0.65],[10.2,12.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.02,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-14-amsterdam",
  name: "Admiralengracht 14",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01134/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
