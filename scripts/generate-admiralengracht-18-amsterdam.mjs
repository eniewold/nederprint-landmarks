// Admiralengracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148612",
  origin: [118989.9,486520.66],
  groundHeight: 43.77,
  groundSamplePoints: [[-6.42,-0.639],[-6.273,-2.132],[-6.568,0.854],[-7.465,-0.742]],
  groundNapM: 0.78,
  parts: [
  {
    vertices: [
      [-5.372,2.47,-0.55],
      [4.779,3.474,-0.55],
      [5.37,-2.496,-0.55],
      [-4.781,-3.5,-0.55],
      [4.779,3.474,12.165],
      [-5.372,2.47,12.255],
      [5.37,-2.496,12.224],
      [-4.781,-3.5,12.314],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.372,2.479],[-4.782,-3.492]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.9,0.65],[6.91,8.74,0.65],[9.75,11.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.22,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-18-amsterdam",
  name: "Admiralengracht 18",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01136/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
