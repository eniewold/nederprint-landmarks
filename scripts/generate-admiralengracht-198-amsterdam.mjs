// Admiralengracht 198 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062097",
  origin: [118875.52,487278.08],
  groundHeight: 43.492,
  groundSamplePoints: [[-6.264,-1.117],[-6.563,0.549],[-5.965,-2.783],[-7.297,-1.302]],
  groundNapM: 0.502,
  parts: [
  {
    vertices: [
      [-4.336,-4.218,-0.55],
      [-5.533,2.446,-0.55],
      [4.311,4.215,-0.55],
      [5.469,-2.233,-0.55],
      [5.959,-2.145,-0.55],
      [5.999,-2.362,-0.55],
      [5.959,-2.145,14.867],
      [5.469,-2.233,14.87],
      [5.999,-2.362,14.867],
      [-5.533,2.446,14.927],
      [-4.336,-4.218,14.925],
      [4.311,4.215,14.872],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,6],
      [6,4,3],
      [4,6,8],
      [8,5,4],
      [10,1,0],
      [1,10,9],
      [1,9,11],
      [11,2,1],
      [2,11,7],
      [7,3,2],
      [8,0,5],
      [0,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.533,2.454],[-4.337,-4.21]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.82,0.72],[5.01,7.51,0.65],[8.52,11.02,0.65],[12.03,14.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.88,
    sill: false,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-198-amsterdam",
  name: "Admiralengracht 198",
  description: "De gevel aan de waterzijde is circa 6,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00096/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
