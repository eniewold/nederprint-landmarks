// Pand bij Zuidelijke Singel (240792) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240792",
  origin: [121892.11,491185.86],
  groundHeight: 44.66,
  groundSamplePoints: [[2.543,-0.706],[2.643,-0.343]],
  groundNapM: 1.67,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.042,-1.058,-0.55],
      [-1.445,-0.369,-0.55],
      [-1.042,1.088,-0.55],
      [1.443,0.395,-0.55],
      [-1.445,-0.369,2.441],
      [1.042,-1.058,2.394],
      [1.443,0.395,2.386],
      [-1.042,1.088,2.433],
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
    line: [[-1.043,1.072],[-1.446,-0.385]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240792-amsterdam",
  name: "Pand bij Zuidelijke Singel (240792)",
  description: "De gevel aan de waterzijde is circa 1,51 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01428/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
