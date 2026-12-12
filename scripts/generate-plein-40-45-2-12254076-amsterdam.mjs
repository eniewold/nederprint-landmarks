// Plein '40-'45 2 · pand 254076 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254076",
  origin: [116470.59,488093.86],
  groundHeight: 43.339,
  groundSamplePoints: [[7.312,-1.927],[6.884,-3.544],[7.741,-0.309],[8.328,-2.195]],
  groundNapM: 0.349,
  sourceNote: "De oudere AHN-opname toont de nieuwbouw nog niet. De dakhoogte volgt de 3DBAG-dakvlakken, getoetst aan PDOK. De gevelindeling is geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-6.868,-1.653,3.405],
      [5.147,-4.817,3.405],
      [6.861,1.653,3.405],
      [-5.155,4.816,3.405],
      [-5.155,4.816,-0.55],
      [-6.868,-1.653,-0.55],
      [5.147,-4.817,-0.55],
      [6.861,1.653,-0.55],
    ],
    faces: [
      [2,3,1],
      [0,1,3],
      [4,5,0],
      [0,3,4],
      [5,6,1],
      [1,0,5],
      [1,6,2],
      [7,2,6],
      [3,2,7],
      [7,4,3],
      [4,7,6],
      [6,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.151,-4.816],[6.864,1.654]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.36,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plein-40-45-2-12254076-amsterdam",
  name: "Plein '40-'45 2 · pand 254076",
  description: "De gevel aan de waterzijde is circa 6,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_12-00-03_01167/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
