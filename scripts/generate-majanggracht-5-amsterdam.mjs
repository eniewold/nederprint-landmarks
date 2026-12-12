// Majanggracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146925",
  origin: [123880.37,487939.3],
  groundHeight: 43.572,
  groundSamplePoints: [[-6.677,1.949],[-6.993,0.866],[-6.36,3.032],[-7.685,2.244]],
  groundNapM: 0.582,
  parts: [
  {
    vertices: [
      [4.754,-3.759,-0.55],
      [-6.013,-0.611,-0.55],
      [-4.746,3.723,-0.55],
      [6.022,0.574,-0.55],
      [-6.013,-0.611,15.743],
      [4.754,-3.759,15.747],
      [6.022,0.574,15.744],
      [-4.746,3.723,15.74],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.748,3.737],[-6.014,-0.596]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.13,0.65],[7.14,9.11,0.65],[10.12,12.08,0.65],[13.09,15.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.7,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-5-amsterdam",
  name: "Majanggracht 5",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02877/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
