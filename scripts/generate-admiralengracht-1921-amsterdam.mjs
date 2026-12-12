// Admiralengracht 19–21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064248",
  origin: [118919.32,486528.22],
  groundHeight: 43.558,
  groundSamplePoints: [[5.811,0.561],[6.204,-3.341],[5.417,4.463],[6.855,0.666]],
  groundNapM: 0.568,
  parts: [
  {
    vertices: [
      [5.255,-7.388,-0.55],
      [-2.717,-8.068,-0.55],
      [-3.148,-3.797,-0.55],
      [-5.159,-4.001,-0.55],
      [-5.838,2.694,-0.55],
      [-3.823,2.897,-0.55],
      [-4.284,7.453,-0.55],
      [3.681,8.221,-0.55],
      [-3.823,2.897,14.391],
      [-5.838,2.694,14.366],
      [-4.284,7.453,14.393],
      [3.681,8.221,14.492],
      [-2.717,-8.068,14.384],
      [5.255,-7.388,14.482],
      [-3.148,-3.797,14.387],
      [-5.159,-4.001,14.362],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [5,0,2],
      [3,5,2],
      [0,5,7],
      [4,9,5],
      [8,5,9],
      [8,6,5],
      [6,8,10],
      [6,10,7],
      [11,7,10],
      [12,1,0],
      [0,13,12],
      [12,2,1],
      [2,12,14],
      [15,3,2],
      [2,14,15],
      [15,4,3],
      [4,15,9],
      [7,11,13],
      [13,0,7],
      [14,12,13],
      [9,15,8],
      [11,10,8],
      [14,13,8],
      [14,8,15],
      [11,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.255,-7.379],[3.68,8.23]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.72,0.72],[3.91,5.63,0.65],[6.64,8.35,0.65],[9.36,11.08,0.65],[12.09,13.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.44,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-1921-amsterdam",
  name: "Admiralengracht 19–21",
  description: "De gevel aan de waterzijde is circa 15,69 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00739/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
