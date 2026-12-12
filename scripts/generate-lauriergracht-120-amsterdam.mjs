// Lauriergracht 120 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168984",
  origin: [120376.02,487143.51],
  groundHeight: 43.371,
  groundSamplePoints: [[2.943,-7.127],[3.987,-6.694],[1.898,-7.559],[3.345,-8.097]],
  groundNapM: 0.381,
  parts: [
  {
    vertices: [
      [-4.517,5.002,-0.55],
      [-0.34,6.731,-0.55],
      [4.516,-5.025,-0.55],
      [0.337,-6.756,-0.55],
      [0.187,5.458,-0.55],
      [-4.09,3.965,-0.55],
      [-0.34,6.731,14.395],
      [-4.517,5.002,14.403],
      [-4.09,3.965,14.4],
      [0.187,5.458,16.912],
      [0.187,5.458,14.391],
      [-4.09,3.965,16.915],
      [0.337,-6.756,16.929],
      [4.516,-5.025,16.926],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [8,11,9],
      [9,10,8],
      [1,6,10],
      [10,4,1],
      [8,5,3],
      [8,12,11],
      [12,8,3],
      [13,3,2],
      [3,13,12],
      [10,9,13],
      [2,4,10],
      [10,13,2],
      [7,8,6],
      [10,6,8],
      [11,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.337,-6.745],[4.515,-5.014]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.94,0.72],[4.13,5.8,0.65],[6.81,8.48,0.65],[9.49,11.16,0.65],[12.17,13.85,0.65],[14.86,16.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.89,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-120-amsterdam",
  name: "Lauriergracht 120",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01346/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
