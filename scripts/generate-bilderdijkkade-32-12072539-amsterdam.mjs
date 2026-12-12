// Bilderdijkkade 32 · pand 072539 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072539",
  origin: [119664.75,486979.01],
  groundHeight: 44.046,
  groundSamplePoints: [[8.256,3.377],[7.644,4.843],[8.868,1.91],[9.225,3.781]],
  groundNapM: 1.056,
  parts: [
  {
    vertices: [
      [8.236,-0.077,-0.55],
      [-5.95,-5.732,-0.55],
      [-8.216,-0.01,-0.55],
      [5.787,5.786,-0.55],
      [-5.95,-5.732,15.755],
      [8.236,-0.077,15.954],
      [5.787,5.786,15.987],
      [-8.216,-0.01,15.787],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[8.235,-0.076],[5.786,5.789]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.31,3.57,0.72],[4.71,7.46,0.65],[8.47,11.23,0.65],[12.24,15.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.92,
    sill: false,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-32-12072539-amsterdam",
  name: "Bilderdijkkade 32 · pand 072539",
  description: "De gevel aan de waterzijde is circa 6,36 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00913/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
