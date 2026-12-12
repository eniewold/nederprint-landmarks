// Admiralengracht 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099607",
  origin: [118993.44,486484.83],
  groundHeight: 44.599,
  groundSamplePoints: [[-6.417,-0.635],[-6.565,0.857],[-6.269,-2.128],[-7.462,-0.738]],
  groundNapM: 1.609,
  parts: [
  {
    vertices: [
      [5.373,-2.492,-0.55],
      [-4.778,-3.496,-0.55],
      [-5.369,2.475,-0.55],
      [4.782,3.48,-0.55],
      [-4.778,-3.496,13.199],
      [5.373,-2.492,13.014],
      [4.782,3.48,12.997],
      [-5.369,2.475,13.182],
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
    line: [[-5.369,2.483],[-4.778,-3.487]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.38,0.72],[4.25,6.31,0.65],[7.25,9.31,0.65],[10.53,12.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.14,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-6-amsterdam",
  name: "Admiralengracht 6",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01129/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
