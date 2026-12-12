// Mezquitalaan 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140219",
  origin: [117193.49,487002.12],
  groundHeight: 42.335,
  groundSamplePoints: [[-6.584,1.747],[-6.91,0.516],[-6.259,2.979],[-7.599,2.016]],
  groundNapM: -0.655,
  parts: [
  {
    vertices: [
      [4.658,-3.857,-0.55],
      [-5.929,-1.049,-0.55],
      [-5.782,-0.494,-0.55],
      [-5.88,-0.468,-0.55],
      [-5.447,1.166,-0.55],
      [-5.351,1.14,-0.55],
      [-4.627,3.877,-0.55],
      [5.959,1.067,-0.55],
      [-5.88,-0.468,8.298],
      [-5.782,-0.494,8.299],
      [-4.627,3.877,8.274],
      [-5.351,1.14,8.289],
      [5.959,1.067,8.36],
      [-5.929,-1.049,8.302],
      [4.658,-3.857,8.389],
      [-5.447,1.166,8.288],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [5,0,2],
      [3,5,2],
      [0,5,7],
      [8,3,2],
      [2,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,7],
      [12,7,10],
      [13,1,0],
      [0,14,13],
      [9,2,1],
      [1,13,9],
      [4,15,5],
      [11,5,15],
      [15,4,3],
      [3,8,15],
      [7,12,0],
      [14,0,12],
      [9,13,14],
      [15,8,11],
      [12,10,11],
      [9,14,11],
      [9,11,8],
      [12,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.628,3.865],[-5.93,-1.06]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.13,0.72],[5.32,7.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.24,
    sill: false,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-27-amsterdam",
  name: "Mezquitalaan 27",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00910/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
