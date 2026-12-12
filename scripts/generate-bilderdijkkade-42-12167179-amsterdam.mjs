// Bilderdijkkade 42 · pand 167179 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167179",
  origin: [119690.32,486918.55],
  groundHeight: 44.174,
  groundSamplePoints: [[7.913,3.171],[8.495,1.764],[7.331,4.579],[8.883,3.572]],
  groundNapM: 1.184,
  parts: [
  {
    vertices: [
      [7.831,-0.162,-0.55],
      [-5.694,-5.371,-0.55],
      [-7.865,-0.03,-0.55],
      [5.503,5.468,-0.55],
      [6.927,2.026,-0.55],
      [6.885,-0.526,-0.55],
      [4.332,4.987,-0.55],
      [6.915,1.329,14.381],
      [6.915,1.329,13.81],
      [6.927,2.026,13.275],
      [6.927,2.026,13.662],
      [6.915,1.329,15.846],
      [5.126,3.415,15.823],
      [-5.694,-5.371,15.574],
      [6.885,-0.526,15.232],
      [6.885,-0.526,15.836],
      [4.332,4.987,15.816],
      [-7.865,-0.03,15.56],
      [5.503,5.468,13.024],
      [7.831,-0.162,13.225],
    ],
    faces: [
      [4,0,5],
      [6,1,2],
      [4,6,3],
      [6,4,5],
      [1,6,5],
      [9,10,8],
      [7,8,10],
      [7,12,11],
      [14,1,5],
      [14,15,13],
      [1,14,13],
      [2,17,6],
      [16,6,17],
      [6,16,18],
      [18,3,6],
      [17,2,1],
      [1,13,17],
      [19,5,0],
      [5,19,14],
      [4,9,19],
      [19,0,4],
      [3,18,4],
      [9,4,18],
      [10,9,18],
      [7,11,14],
      [14,8,7],
      [15,14,11],
      [19,9,8],
      [8,14,19],
      [12,7,10],
      [18,16,12],
      [12,10,18],
      [17,13,12],
      [12,16,17],
      [15,11,12],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.83,-0.16],[5.501,5.47]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.29,3.13,0.72],[4.29,6.63,0.65],[7.64,9.98,0.65],[10.99,13.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.25,
    sill: false,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-42-12167179-amsterdam",
  name: "Bilderdijkkade 42 · pand 167179",
  description: "De gevel aan de waterzijde is circa 6,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00927/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
