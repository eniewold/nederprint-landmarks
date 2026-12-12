// Nieuwe Prinsengracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183088",
  origin: [122192.48,486238.09],
  groundHeight: 44.235,
  groundSamplePoints: [[-2.054,6.937],[-4.126,6.327],[0.018,7.546],[-2.351,7.944]],
  groundNapM: 1.245,
  parts: [
  {
    vertices: [
      [5.85,-4.382,-0.55],
      [-2.528,-6.851,-0.55],
      [-5.82,4.425,-0.55],
      [2.469,6.863,-0.55],
      [-5.391,2.956,-0.55],
      [-2.255,5.474,-0.55],
      [2.469,6.863,15.903],
      [-2.255,5.474,13.617],
      [-2.255,5.474,15.924],
      [-0.599,5.419,13.561],
      [-0.599,5.419,15.912],
      [-2.528,-6.851,15.83],
      [5.85,-4.382,15.793],
      [-5.82,4.425,13.562],
      [-5.391,2.956,13.328],
      [-5.391,2.956,15.925],
    ],
    faces: [
      [5,1,4],
      [4,2,5],
      [5,3,0],
      [1,5,0],
      [7,8,6],
      [3,5,7],
      [7,6,3],
      [10,7,9],
      [7,10,8],
      [12,1,0],
      [1,12,11],
      [3,6,12],
      [12,0,3],
      [2,13,5],
      [7,5,13],
      [14,15,9],
      [10,9,15],
      [14,4,1],
      [14,11,15],
      [11,14,1],
      [14,2,4],
      [2,14,13],
      [6,8,10],
      [11,12,10],
      [10,15,11],
      [6,10,12],
      [9,7,14],
      [13,14,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.471,6.86],[-5.818,4.423]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.69,0.72],[4.77,6.87,0.58],[7.77,9.87,0.58],[10.77,12.87,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 13.51,
    sill: false,
    ledge: 4.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-18-amsterdam",
  name: "Nieuwe Prinsengracht 18",
  description: "De gevel aan de waterzijde is circa 8,64 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00432/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
