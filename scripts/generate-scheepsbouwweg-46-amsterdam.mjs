// Scheepsbouwweg 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254503",
  origin: [121825.85,491010.73],
  groundHeight: 43.359,
  groundSamplePoints: [[-5.053,3.198],[-6.065,3.478]],
  groundNapM: 0.369,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.29,4.523,-0.55],
      [5.124,2.191,-0.55],
      [3.313,-4.476,-0.55],
      [-5.135,-2.152,-0.55],
      [3.313,-4.476,10.331],
      [5.124,2.191,10.278],
      [-5.135,-2.152,10.357],
      [-3.29,4.523,10.303],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.123,2.175],[-3.291,4.507]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.49,0.65],[7.5,9.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.25,
    sill: false,
    ledge: 3.72,
  },
  {
    line: [[-5.135,-2.167],[3.312,-4.492]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.22,0.65],[4.41,6.53,0.65],[7.54,9.65,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-46-amsterdam",
  name: "Scheepsbouwweg 46",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01394/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
