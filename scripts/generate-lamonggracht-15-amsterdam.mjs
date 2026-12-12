// Lamonggracht 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098917",
  origin: [123699.47,487962.31],
  groundHeight: 43.52,
  groundSamplePoints: [[-6.095,1.773],[-5.777,2.863],[-6.412,0.684],[-7.103,2.067]],
  groundNapM: 0.53,
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.095,3.251,-0.55],
      [5.426,0.777,-0.55],
      [4.162,-3.584,-0.55],
      [-5.162,-0.877,-0.55],
      [-5.162,-0.877,12.384],
      [4.162,-3.584,12.282],
      [5.426,0.777,12.228],
      [-3.095,3.251,12.322],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,3,2],
      [3,5,4],
      [0,7,6],
      [6,1,0],
      [1,6,2],
      [5,2,6],
      [7,0,3],
      [3,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.095,3.251],[-5.162,-0.877]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.89,0.72],[4.08,5.93,0.65],[6.94,8.79,0.65],[9.8,11.65,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-15-amsterdam",
  name: "Lamonggracht 15",
  description: "De gevel aan de waterzijde is circa 4,62 m breed. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02713/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
