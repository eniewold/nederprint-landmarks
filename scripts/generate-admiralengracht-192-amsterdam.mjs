// Admiralengracht 192 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068377",
  origin: [118878.87,487259.42],
  groundHeight: 43.482,
  groundSamplePoints: [[-6.262,-1.127],[-6.561,0.539],[-5.963,-2.793],[-7.295,-1.312]],
  groundNapM: 0.492,
  parts: [
  {
    vertices: [
      [-5.531,2.435,-0.55],
      [4.805,4.291,-0.55],
      [4.844,4.076,-0.55],
      [4.35,3.987,-0.55],
      [5.508,-2.46,-0.55],
      [-4.335,-4.228,-0.55],
      [4.805,4.291,14.922],
      [-5.531,2.435,14.988],
      [-4.335,-4.228,14.986],
      [5.508,-2.46,14.923],
      [4.35,3.987,14.925],
      [4.844,4.076,14.922],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,9],
      [9,4,3],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.531,2.443],[-4.335,-4.22]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.83,0.65],[6.84,8.65,0.65],[9.66,11.48,0.65],[12.49,14.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.94,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-192-amsterdam",
  name: "Admiralengracht 192",
  description: "De gevel aan de waterzijde is circa 6,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00093/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
