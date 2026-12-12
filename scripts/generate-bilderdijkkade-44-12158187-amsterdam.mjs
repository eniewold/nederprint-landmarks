// Bilderdijkkade 44 · pand 158187 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158187",
  origin: [119694.83,486907.44],
  groundHeight: 44.299,
  groundSamplePoints: [[7.963,3.275],[8.558,1.865],[7.368,4.684],[8.931,3.683]],
  groundNapM: 1.309,
  parts: [
  {
    vertices: [
      [7.912,-0.072,-0.55],
      [-5.613,-5.563,-0.55],
      [-7.888,0.034,-0.55],
      [5.53,5.567,-0.55],
      [6.696,-0.566,-0.55],
      [4.361,5.084,-0.55],
      [7.108,1.829,-0.55],
      [6.992,1.442,14.123],
      [6.992,1.442,13.966],
      [7.108,1.829,13.457],
      [7.108,1.829,13.571],
      [5.53,5.567,13.391],
      [4.361,5.084,16.025],
      [7.912,-0.072,13.319],
      [-5.613,-5.563,15.734],
      [6.696,-0.566,16.006],
      [-7.888,0.034,15.754],
      [6.992,1.442,16.033],
      [4.767,4.182,16.022],
      [6.522,-0.117,16.008],
    ],
    faces: [
      [5,1,2],
      [6,5,3],
      [6,0,4],
      [1,5,4],
      [5,6,4],
      [9,10,8],
      [7,8,10],
      [5,12,11],
      [11,3,5],
      [3,11,6],
      [9,6,11],
      [10,9,11],
      [6,9,13],
      [13,0,6],
      [14,1,4],
      [4,15,14],
      [13,4,0],
      [4,13,15],
      [2,16,5],
      [12,5,16],
      [14,2,1],
      [2,14,16],
      [7,18,17],
      [7,17,19],
      [19,8,7],
      [14,15,19],
      [12,16,18],
      [19,17,18],
      [16,14,18],
      [19,18,14],
      [11,12,18],
      [7,10,18],
      [11,18,10],
      [13,9,8],
      [19,15,13],
      [13,8,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.91,-0.07],[5.529,5.569]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.63,0.65],[6.64,8.35,0.65],[9.36,11.08,0.65],[12.09,13.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.44,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-44-12158187-amsterdam",
  name: "Bilderdijkkade 44 · pand 158187",
  description: "De gevel aan de waterzijde is circa 6,12 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00929/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
