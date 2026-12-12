// Seranggracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098093",
  origin: [124052.08,487894.09],
  groundHeight: 43.8,
  groundSamplePoints: [[6.632,-1.903],[6.341,-3.005],[6.923,-0.8],[7.647,-2.171]],
  groundNapM: 0.81,
  parts: [
  {
    vertices: [
      [-6.013,-0.636,-0.55],
      [-4.734,3.741,-0.55],
      [6.023,0.6,-0.55],
      [4.746,-3.777,-0.55],
      [-4.734,3.741,12.654],
      [-6.013,-0.636,12.558],
      [6.023,0.6,12.658],
      [4.746,-3.777,12.563],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.745,-3.763],[5.909,0.647]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,6.06,0.65],[7.07,8.98,0.65],[9.99,11.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.54,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-4-amsterdam",
  name: "Seranggracht 4",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02810/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
