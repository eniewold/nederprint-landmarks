// Zwanebloemlaan 200 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073267",
  origin: [128274.13,485182.3],
  groundHeight: 43.804,
  groundSamplePoints: [[4.866,5.527],[5.712,4.785],[4.02,6.269],[5.559,6.316]],
  groundNapM: 0.814,
  parts: [
  {
    vertices: [
      [2.285,5.994,-0.55],
      [5.667,3.024,-0.55],
      [-2.277,-5.997,-0.55],
      [-5.659,-3.029,-0.55],
      [5.667,3.024,11.911],
      [2.285,5.994,11.946],
      [-2.277,-5.997,11.815],
      [-5.659,-3.029,11.85],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.667,3.028],[2.284,5.997]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.72,0.65],[6.73,8.48,0.65],[9.49,11.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.88,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-200-amsterdam",
  name: "Zwanebloemlaan 200",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00918/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
