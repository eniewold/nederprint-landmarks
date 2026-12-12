// Seranggracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120935",
  origin: [124073.67,487863.85],
  groundHeight: 43.551,
  groundSamplePoints: [[-6.695,1.949],[-7.009,0.869],[-6.38,3.029],[-7.703,2.243]],
  groundNapM: 0.561,
  parts: [
  {
    vertices: [
      [-4.769,3.732,-0.55],
      [6.023,0.598,-0.55],
      [4.766,-3.724,-0.55],
      [-6.027,-0.588,-0.55],
      [6.023,0.598,14.158],
      [-4.769,3.732,12.383],
      [4.766,-3.724,14.169],
      [-6.027,-0.588,12.394],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.77,3.732],[-6.027,-0.588]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.92,0.72],[4.11,6.0,0.65],[7.01,8.89,0.65],[9.9,11.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.43,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-11-amsterdam",
  name: "Seranggracht 11",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02981/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
