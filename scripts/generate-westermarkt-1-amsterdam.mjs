// Westermarkt 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169515",
  origin: [120774.49,487449.37],
  groundHeight: 44.124,
  groundSamplePoints: [[3.848,-0.194],[3.744,-2.058],[3.953,1.67],[4.897,-0.253]],
  groundNapM: 1.134,
  parts: [
  {
    vertices: [
      [2.706,3.544,-0.55],
      [2.341,-2.991,-0.55],
      [2.073,-3.016,-0.55],
      [2.297,-3.776,-0.55],
      [2.294,-3.838,-0.55],
      [-2.728,-3.536,-0.55],
      [-2.288,3.794,-0.55],
      [2.602,3.621,-0.55],
      [2.595,3.533,-0.55],
      [-0.851,-3.649,-0.55],
      [-0.16,3.719,-0.55],
      [-0.851,-3.649,14.206],
      [2.294,-3.838,10.407],
      [-2.728,-3.536,11.512],
      [-0.16,3.719,14.322],
      [-2.288,3.794,11.275],
      [2.602,3.621,10.994],
      [2.595,3.533,10.992],
      [2.297,-3.776,10.411],
      [2.073,-3.016,10.777],
      [2.341,-2.991,10.459],
      [2.706,3.544,10.859],
    ],
    faces: [
      [8,0,1],
      [2,3,4],
      [6,9,5],
      [9,6,10],
      [10,7,8],
      [8,1,2],
      [9,2,4],
      [2,10,8],
      [9,10,2],
      [12,9,4],
      [9,12,11],
      [13,5,9],
      [9,11,13],
      [6,15,10],
      [14,10,15],
      [15,6,5],
      [5,13,15],
      [10,14,16],
      [16,7,10],
      [7,16,17],
      [17,8,7],
      [3,18,12],
      [12,4,3],
      [2,19,18],
      [18,3,2],
      [20,2,1],
      [2,20,19],
      [0,21,20],
      [20,1,0],
      [8,17,21],
      [21,0,8],
      [14,13,11],
      [13,14,15],
      [19,20,17],
      [12,18,19],
      [14,11,19],
      [17,16,14],
      [21,17,20],
      [12,19,11],
      [19,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.292,-3.846],[2.709,3.609]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.05,0.72],[5.13,7.33,0.58],[8.23,10.44,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.08,
    sill: true,
    ledge: 4.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-1-amsterdam",
  name: "Westermarkt 1",
  description: "De gevel aan de waterzijde is circa 7,47 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00674/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
