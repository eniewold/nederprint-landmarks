// Admiralengracht 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132297",
  origin: [118989.31,486526.63],
  groundHeight: 43.688,
  groundSamplePoints: [[-6.421,-0.639],[-6.273,-2.131],[-6.569,0.854],[-7.466,-0.742]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [-5.372,2.472,-0.55],
      [4.779,3.475,-0.55],
      [5.369,-2.496,-0.55],
      [-4.782,-3.5,-0.55],
      [4.779,3.475,12.263],
      [-5.372,2.472,12.388],
      [5.369,-2.496,12.246],
      [-4.782,-3.5,12.371],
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
    line: [[-5.373,2.48],[-4.782,-3.491]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.5,2.88,0.72],[3.81,5.67,0.65],[6.74,8.6,0.65],[10.01,11.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.33,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-20-amsterdam",
  name: "Admiralengracht 20",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01137/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
