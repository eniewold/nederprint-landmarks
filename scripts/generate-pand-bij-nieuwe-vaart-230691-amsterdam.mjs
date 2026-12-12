// Pand bij Nieuwe Vaart (230691) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012230691",
  origin: [124068.48,486749.24],
  groundHeight: 43.946,
  groundSamplePoints: [[-1.292,-9.94],[-0.117,-10.089],[-2.467,-9.79],[-1.424,-10.981]],
  groundNapM: 0.956,
  parts: [
  {
    vertices: [
      [-3.471,-8.291,-0.55],
      [-1.229,8.92,-0.55],
      [3.469,8.318,-0.55],
      [1.229,-8.89,-0.55],
      [3.469,8.318,3.515],
      [-1.229,8.92,3.481],
      [1.229,-8.89,3.506],
      [-3.471,-8.291,3.472],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [2,4,6],
      [6,3,2],
      [7,0,3],
      [3,6,7],
      [7,1,0],
      [1,7,5],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.471,-8.301],[1.229,-8.9]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.8,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.44,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-230691-amsterdam",
  name: "Pand bij Nieuwe Vaart (230691)",
  description: "De gevel aan de waterzijde is circa 4,74 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-17_13-06-25_00755/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
