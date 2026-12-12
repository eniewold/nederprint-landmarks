// Nieuwe Herengracht 143–151 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181105",
  origin: [122413.35,486887.14],
  groundHeight: 43.808,
  groundSamplePoints: [[7.883,-7.381],[5.303,-10.123],[10.463,-4.638],[8.648,-8.1]],
  groundNapM: 0.818,
  parts: [
  {
    vertices: [
      [1.74,-11.928,-0.55],
      [-12.077,1.137,-0.55],
      [-2.613,11.18,-0.55],
      [-1.597,10.219,-0.55],
      [-0.749,11.115,-0.55],
      [12.061,-0.957,-0.55],
      [-10.841,-0.031,-0.55],
      [-0.92,10.935,-0.55],
      [10.983,0.059,-0.55],
      [0.755,-10.996,-0.55],
      [-2.613,11.18,3.837],
      [-12.077,1.137,3.828],
      [12.061,-0.957,16.575],
      [10.983,0.059,18.6],
      [0.755,-10.996,18.479],
      [1.74,-11.928,16.624],
      [-1.597,10.219,3.761],
      [-0.92,10.935,18.632],
      [-1.597,10.219,18.624],
      [-0.749,11.115,18.634],
      [-10.841,-0.031,3.735],
      [-10.841,-0.031,18.512],
    ],
    faces: [
      [9,8,5],
      [5,0,9],
      [3,1,2],
      [8,7,4],
      [3,8,9],
      [1,3,6],
      [8,3,7],
      [6,3,9],
      [11,2,1],
      [2,11,10],
      [8,13,12],
      [12,5,8],
      [15,9,0],
      [9,15,14],
      [5,12,0],
      [15,0,12],
      [2,10,16],
      [16,3,2],
      [16,7,3],
      [16,18,17],
      [7,16,17],
      [17,4,7],
      [4,17,19],
      [20,1,6],
      [1,20,11],
      [21,16,20],
      [16,21,18],
      [20,6,9],
      [20,14,21],
      [14,20,9],
      [4,19,13],
      [13,8,4],
      [13,14,12],
      [15,12,14],
      [10,11,16],
      [20,16,11],
      [21,14,18],
      [17,18,13],
      [13,19,17],
      [13,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.74,-11.941],[12.06,-0.97]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.72,0.72],[3.91,5.65,0.65],[6.66,8.39,0.65],[9.4,11.13,0.65],[12.14,13.87,0.65],[14.88,16.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.26,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-143151-amsterdam",
  name: "Nieuwe Herengracht 143–151",
  description: "De gevel aan de waterzijde is circa 15,06 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02009/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
