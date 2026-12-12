// Pand bij Zwanenburgwal (254462) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254462",
  origin: [121878.38,486860.69],
  groundHeight: 44.007,
  groundSamplePoints: [[-3.566,2.426],[-3.179,2.994],[-3.954,1.858],[-4.434,3.018]],
  groundNapM: 1.017,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [3.229,-0.539,-0.55],
      [1.684,-2.816,-0.55],
      [-3.226,0.516,-0.55],
      [-1.676,2.788,-0.55],
      [1.684,-2.816,3.075],
      [3.229,-0.539,3.141],
      [-1.676,2.788,3.137],
      [-3.226,0.516,3.072],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.676,2.801],[-3.226,0.529]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.41,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254462-amsterdam",
  name: "Pand bij Zwanenburgwal (254462)",
  description: "De gevel aan de waterzijde is circa 2,75 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
