// Spinozastraat 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180999",
  origin: [122515.7,486017.09],
  groundHeight: 43.875,
  groundSamplePoints: [[2.312,-6.951],[3.77,-6.465],[0.854,-7.436],[2.644,-7.947]],
  groundNapM: 0.885,
  parts: [
  {
    vertices: [
      [-4.799,4.709,-0.55],
      [1.031,6.645,-0.55],
      [4.798,-4.695,-0.55],
      [-1.034,-6.637,-0.55],
      [1.513,5.197,-0.55],
      [2.944,0.885,-0.55],
      [-2.878,-1.082,-0.55],
      [-4.295,3.188,-0.55],
      [1.513,5.197,14.877],
      [1.031,6.645,11.996],
      [2.944,0.885,15.92],
      [4.798,-4.695,14.535],
      [-4.799,4.709,11.888],
      [-4.295,3.188,14.912],
      [-2.878,-1.082,15.945],
      [-1.034,-6.637,14.567],
    ],
    faces: [
      [0,1,4],
      [6,2,3],
      [5,7,4],
      [7,0,4],
      [2,6,5],
      [7,5,6],
      [1,9,4],
      [8,4,9],
      [4,8,5],
      [10,5,8],
      [5,10,11],
      [11,2,5],
      [12,0,7],
      [7,13,12],
      [15,6,3],
      [6,15,14],
      [0,12,1],
      [9,1,12],
      [11,3,2],
      [3,11,15],
      [13,7,6],
      [6,14,13],
      [13,8,9],
      [9,12,13],
      [10,14,11],
      [15,11,14],
      [10,8,13],
      [13,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.03,-6.641],[4.801,-4.699]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.04,0.72],[5.12,7.48,0.58],[8.38,10.73,0.58],[11.63,13.98,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.62,
    sill: true,
    ledge: 4.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "spinozastraat-29-amsterdam",
  name: "Spinozastraat 29",
  description: "De gevel aan de waterzijde is circa 6,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03477/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
