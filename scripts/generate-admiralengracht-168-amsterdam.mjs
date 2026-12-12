// Admiralengracht 168 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151244",
  origin: [118909.91,487086.96],
  groundHeight: 43.603,
  groundSamplePoints: [[-6.465,-1.144],[-6.74,0.406],[-6.189,-2.695],[-7.498,-1.328]],
  groundNapM: 0.613,
  parts: [
  {
    vertices: [
      [4.646,3.764,-0.55],
      [5.705,-2.183,-0.55],
      [-4.583,-4.015,-0.55],
      [-5.687,2.187,-0.55],
      [4.366,3.976,-0.55],
      [4.402,3.73,-0.55],
      [4.402,3.73,12.547],
      [4.366,3.976,12.546],
      [4.646,3.764,12.541],
      [-5.687,2.187,12.804],
      [-4.583,-4.015,12.819],
      [5.705,-2.183,12.555],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [4,7,5],
      [6,5,7],
      [5,6,8],
      [8,0,5],
      [9,3,2],
      [2,10,9],
      [3,9,7],
      [7,4,3],
      [11,2,1],
      [2,11,10],
      [0,8,1],
      [11,1,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.687,2.193],[-4.584,-4.009]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.29,0.72],[4.02,5.98,0.65],[7.46,9.42,0.65],[10.43,12.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.76,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-168-amsterdam",
  name: "Admiralengracht 168",
  description: "De gevel aan de waterzijde is circa 6,3 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-53-19_00048/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
