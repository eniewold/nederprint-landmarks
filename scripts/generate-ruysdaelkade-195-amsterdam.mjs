// Ruysdaelkade 195 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164736",
  origin: [120917.25,484997.3],
  groundHeight: 43.871,
  groundSamplePoints: [[-7.694,-1.029],[-7.691,-2.516],[-7.697,0.459],[-8.744,-1.031]],
  groundNapM: 0.881,
  parts: [
  {
    vertices: [
      [-6.35,1.935,-0.55],
      [5.869,4.004,-0.55],
      [6.754,-1.853,-0.55],
      [-6.338,-4.014,-0.55],
      [5.869,4.004,15.746],
      [-6.35,1.935,15.376],
      [6.754,-1.853,15.69],
      [-6.338,-4.014,15.295],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-6.35,1.949],[-6.338,-4.001]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.3,3.4,0.72],[4.55,7.15,0.65],[8.16,10.76,0.65],[11.77,14.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.29,
    sill: false,
    ledge: 4.16,
    top: {"center":2.98,"width":4.87,"peak":17.68,"eave":15.14,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-195-amsterdam",
  name: "Ruysdaelkade 195",
  description: "De gevel aan de waterzijde is circa 5,95 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_12-19-22_01480/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
