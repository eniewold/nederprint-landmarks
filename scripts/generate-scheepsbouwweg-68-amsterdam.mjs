// Scheepsbouwweg 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254514",
  origin: [121879.87,491204.6],
  groundHeight: 42.927,
  groundSamplePoints: [[-5.05,3.209],[-6.062,3.491]],
  groundNapM: -0.063,
  parts: [
  {
    vertices: [
      [3.289,-4.514,-0.55],
      [-5.155,-2.185,-0.55],
      [-3.28,4.545,-0.55],
      [5.142,2.228,-0.55],
      [3.289,-4.514,10.799],
      [5.142,2.228,10.764],
      [-3.28,4.545,10.786],
      [-5.155,-2.185,10.821],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.142,2.212],[-3.281,4.529]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.36,0.72],[4.55,6.82,0.65],[7.83,10.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.73,
    sill: false,
    ledge: 3.88,
  },
  {
    line: [[-5.156,-2.2],[3.289,-4.53]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.37,0.65],[4.56,6.84,0.65],[7.85,10.12,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-68-amsterdam",
  name: "Scheepsbouwweg 68",
  description: "De gevel aan de waterzijde is circa 8,74 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01445/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
