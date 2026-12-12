// Ruysdaelkade 163 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164729",
  origin: [120936.51,485147.06],
  groundHeight: 43.522,
  groundSamplePoints: [[-7.148,-1.374],[-7.194,-2.553],[-7.103,-0.195],[-8.198,-1.334]],
  groundNapM: 0.532,
  parts: [
  {
    vertices: [
      [-5.709,0.916,-0.55],
      [5.097,3.883,-0.55],
      [6.12,-0.981,-0.55],
      [-5.891,-3.799,-0.55],
      [5.097,3.883,14.547],
      [-5.709,0.916,14.95],
      [6.12,-0.981,14.44],
      [-5.891,-3.799,14.895],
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
    line: [[-5.708,0.932],[-5.891,-3.785]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.1,0.72],[5.18,7.59,0.58],[8.49,10.9,0.58],[11.8,14.22,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.86,
    sill: true,
    ledge: 4.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-163-amsterdam",
  name: "Ruysdaelkade 163",
  description: "De gevel aan de waterzijde is circa 4,72 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00837/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
