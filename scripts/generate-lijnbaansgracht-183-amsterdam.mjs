// Lijnbaansgracht 183 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168920",
  origin: [120349.37,486919.37],
  groundHeight: 44.219,
  groundSamplePoints: [[-3.462,-1.558],[-2.67,-3.473],[-4.254,0.356],[-4.432,-1.96]],
  groundNapM: 1.229,
  parts: [
  {
    vertices: [
      [-3.797,2.774,-0.55],
      [0.19,4.878,-0.55],
      [4.042,-2.419,-0.55],
      [-0.629,-4.883,-0.55],
      [0.19,4.878,11.125],
      [-3.797,2.774,11.073],
      [4.042,-2.419,11.124],
      [-0.629,-4.883,11.063],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.798,2.786],[-0.631,-4.871]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.58,0.72],[3.77,5.3,0.65],[6.31,7.85,0.65],[8.86,10.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.03,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-183-amsterdam",
  name: "Lijnbaansgracht 183",
  description: "De gevel aan de waterzijde is circa 8,29 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01780/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
