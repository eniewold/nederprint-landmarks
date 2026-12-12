// Prinsengracht 1129 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182457",
  origin: [121922.66,486217.19],
  groundHeight: 44.151,
  groundSamplePoints: [[1.773,-6.031],[2.863,-5.726],[0.683,-6.335],[2.056,-7.042]],
  groundNapM: 1.161,
  parts: [
  {
    vertices: [
      [3.588,-4.12,-0.55],
      [-0.77,-5.34,-0.55],
      [-3.584,4.082,-0.55],
      [0.756,5.373,-0.55],
      [-0.77,-5.34,13.608],
      [3.588,-4.12,13.658],
      [0.756,5.373,13.283],
      [-3.584,4.082,13.236],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.77,-5.34],[3.589,-4.121]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.57,0.65],[7.58,9.75,0.65],[10.76,12.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.57,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1129-amsterdam",
  name: "Prinsengracht 1129",
  description: "De gevel aan de waterzijde is circa 4,53 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01437/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
