// Prinsengracht 750 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178562",
  origin: [121566.97,486058.22],
  groundHeight: 44.645,
  groundSamplePoints: [[-0.745,6.057],[-1.542,5.856],[0.053,6.259],[-1.002,7.076]],
  groundNapM: 1.655,
  parts: [
  {
    vertices: [
      [-2.531,-4.138,-0.55],
      [-2.941,3.041,-0.55],
      [-2.009,4.359,-0.55],
      [1.18,5.164,-0.55],
      [3.818,-3.865,-0.55],
      [-2.941,3.041,16.453],
      [-2.531,-4.138,16.512],
      [3.818,-3.865,16.528],
      [-2.009,4.359,16.445],
      [1.18,5.164,16.448],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.18,5.151],[-2.941,3.028]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.72],[4.31,6.42,0.65],[7.43,9.54,0.65],[10.55,12.65,0.65],[13.66,15.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.41,
    sill: false,
    ledge: 3.64,
  },
  {
    line: [[-2.941,3.028],[-2.531,-4.151]],
    margin: 0.58,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.12,0.65],[4.31,6.42,0.65],[7.43,9.54,0.65],[10.55,12.66,0.65],[13.67,15.78,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-750-amsterdam",
  name: "Prinsengracht 750",
  description: "De gevel aan de waterzijde is circa 4,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01345/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
